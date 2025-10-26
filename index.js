const express = require("express");
const multer = require("multer");
const fs = require("fs");
const pdf = require("pdf-parse");
const expressSession = require('express-session');
const path = require("path");
const admin = require("./firebase/firebaseAdminConfig");
const cors = require("cors");
const askGemini = require("./public/js/roadmapGenerator");
const doubtSolver = require("./public/js/doubtSolver");
const { title } = require("process");
const { GoogleGenerativeAI } = require('@google/generative-ai');

const resumeAnalyzer = require('./public/js/resumeAnalyzer');
const {
   generateFlashcards, 
    generateFlashcardsFromFile, 
    generateFlashcardsFromMultipleFiles, 
    explainFlashcardBrief, 
    explainFlashcardDetail,
} = require("./public/js/flashcards");
const app = express();
const port = process.env.PORT || 3000;
const FileStore = require('session-file-store')(expressSession);
const questions = require("./public/js/questions");

const GEMINI_API_KEY = 'AIzaSyDy1CggybJYkpNQ_U_HqBe5lyFUTsVjCGo';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

app.set("view engine", "ejs");
var videos = [
  { id: 'kUMe1FH4CHE', title: 'HTML Tutorial', stream: 'Computer Science' },
  { id: 'eWRfhZUzrAc', title: 'Python Tutorial', stream: 'Computer Science' },
  { id: 'A74TOX803D0', title: 'Java Tutorial', stream: 'Computer Science' },
  { id: 'PaPN51Mm5qQ', title: 'C Tutorial', stream: 'Computer Science' },
  { id: 'yK1uBHPdp30', title: 'Operating Systems', stream: 'Computer Science' },
  { id: 'jS4aFq5-91M', title: 'JavaScript Tutorial', stream: 'Computer Science' },
  { id: 'IPvYjXCsTg8', title: 'Networking', stream: 'cyber security' },
  { id: 'Ijkvx1u0w6o', title: 'Cloud Security', stream: 'cyber security' },
  { id: 'qA0YcYMRWyI', title: 'Malware Analysis', stream: 'cyber security' },
  { id: 'HcLYoCmWOjI', title: 'Control Systems', stream: 'cyber security' },
  { id: 'cKEf8H9cQGM', title: 'Ethical Hacking and Penetration Testing', stream: 'cyber security' },
  { id: 'mlIUKyZIUUU', title: 'oops', stream: 'cyber security' },
  { id: '6Iu45VZGQDk', title: 'Database management_introduction', stream: 'cyber security' },
  { id: 'wClEbCyWryI', title: 'Database management_characteristics', stream: 'cyber security' },
  { id: 'YcYF-kxE0Sw', title: 'Database management_adv and disadv', stream: 'cyber security' },
  { id: '-bMiKvZRzwk', title: 'Database management_history', stream: 'cyber security' },
  { id: 'qMAxQh6Xilo', title: 'Database management_fundamentals', stream: 'cyber security' },
  { id: 'vuXnRRG-m5M', title: 'Database management_three-scheme', stream: 'cyber security' },
  { id: 'DkEMtOFMNQE', title: 'Database management_DBMS languages', stream: 'cyber security' },
  { id: 'rqcTHitakDM', title: 'Database management_environment', stream: 'cyber security' },
  { id: 'dftMGbbULhE', title: 'Database management_architecture', stream: 'cyber security' },
  { id: 'wOD02sezmX8', title: 'Database management_basic concept', stream: 'cyber security' },
  { id: 'wOD02sezmX8', title: 'Database management_design process', stream: 'cyber security' },
  { id: 'n3mHfQft5P8', title: 'Database management_relationship', stream: 'cyber security' },
  { id: 'Q45sr5p_NmQ', title: 'Database management_relational data model', stream: 'cyber security' },
  { id: 'J4hZbuTLyhI', title: 'Database management_characteristics of relational', stream: 'cyber security' },
  { id: 'uPOGPL2C0_8', title: 'Database management_ relational model constraints', stream: 'cyber security' },
  { id: 'lMthy1iwR3s', title: 'Database management_update operations', stream: 'cyber security' },
  { id: '8PJGw123zeE', title: 'Database management_relational algebra operations', stream: 'cyber security' },  

  { id: 'KuV8YJNOUl4',title: 'Linear Algebra and Matrices', stream: 'aiml'},
  { id: '20DALIRwvDg',title: 'applied physics ', stream: 'aiml'},
  { id: 'uwtti8B-BmM',title: 'Programming for Problem Solving ', stream: 'aiml'},
  { id: 'HfACrKJ_Y2w',title: 'ODE', stream: 'aiml'}, 
  { id: 'CBYHwZcbD-s',title: 'Data Structures', stream: 'aiml'},
  { id: 'g2m8EkxS47U',title: 'Computer Aided Engineering Drawing', stream: 'aiml'},
  { id: 'xxpc-HPKN28',title: 'Mathematical and Statistical Foundations', stream: 'aiml'},
  { id: 'n-CYKFZKxX8',title: 'Electronic Devices and Circuits', stream: 'aiml'},
  { id: '1rUevQ3bSEY',title: 'Computer Organization and Architecture', stream: 'aiml'},
  { id: 'Wnk_pArBylM',title: 'Software Engineering', stream: 'aiml'},
  { id: 'yK1uBHPdp30',title: 'Operating Systems', stream: 'aiml'},
  { id: 'h1WdbfoHeac',title: 'Python Programming Laboratory', stream: 'aiml'},
  { id: 'papVRQqtrgc',title: 'Discrete Mathematics', stream: 'aiml'},
  { id: 'OQCjakjCJu4',title: 'Compiler Design', stream: 'aiml'},
  { id: '4cWkVbC2bNE',title: 'Database Management Systems', stream: 'aiml'},
  { id: '5NgNicANyqM',title: 'Artificial Intelligence', stream: 'aiml'},
  { id: 'xk4_1vDrzzo',title: 'Object Oriented Programming through Java', stream: 'aiml'},
  { id: 'h1mAUcDXCG0',title: 'Design and Analysis of Algorithms', stream: 'aiml'},
  { id: 'GwIo3gDZCVQ',title: 'machine learning full course', stream: 'aiml'},
  { id: 'qiQR5rTSshw',title: 'Computer Networks', stream: 'aiml'},
  { id: 'IA3WxTTPXqQ',title: 'Deep Learning', stream: 'aiml'},
  { id: 'Zf9NGO7qQhQ',title: 'Intellectual Property Rights_1', stream: 'aiml'},
  { id: 'qEFHM_uBwo8',title: 'Intellectual Property Rights_2', stream: 'aiml'},
  { id: 'LBGninIdu1k',title: 'Nature Inspired Computing_Techniques', stream: 'aiml'},
  { id: 'IjakAU72km8',title: 'Nature Inspired Computing_HIll Climbing Algorithm ', stream: 'aiml'},
  { id: 'Bf6f-QVcnZY',title: 'Nature Inspired Computing_Biological Background ', stream: 'aiml'},
  { id: 'svzIUmTcW6w',title: 'Nature Inspired Computing_Genetic Algorithm Part 1 ', stream: 'aiml'},
  { id: 'ccbBB-irv70',title: 'Immunocomputing Part 1', stream: 'aiml'},
  { id: '4uJUFTeol3Q',title: 'Immunocomputing Part 2', stream: 'aiml'},
  
  { id: '1PAy6d16ADQ',title: 'Principles Data Analytics', stream: 'aiml'},
  { id: 'YBBnzN-iZZg',title: 'Natural Language Processing', stream: 'aiml'},
  
  
 
  { id: 'ea0Z9KgkR3k',title: 'structural analysis_part1', stream: 'civil engineering'},
  { id: 'zL-94oDcHAE',title: 'structural analysis_part2', stream: 'civil engineering'},
  { id: '9KHcaLAVAn0',title: 'structural analysis_part3', stream: 'civil engineering'},
  { id: 'KtbYeJ_1m74',title: 'structural analysis_part4', stream: 'civil engineering'},
  { id: 'HqgTdrO2MSw',title: 'structural analysis_part5', stream: 'civil engineering'},
  { id: 'sTNWQiH3vY0',title: 'structural analysis_part6', stream: 'civil engineering'},
  { id: 'ESdRkGT0mU8',title: 'concrete technology_introduction', stream: 'civil engineering'},
  { id: 'cx-8WKA5KwQ',title: 'concrete technology_cement,types of cement', stream: 'civil engineering'},
  { id: '8TJIJ3mMwXE',title: 'concrete technology_properties of cement', stream: 'civil engineering'},
  { id: 'T92wN2PRfSU',title: 'concrete technology_labaratory test', stream: 'civil engineering'},
  { id: '3HX62a8cL7w',title: 'concrete technology_admixtire1', stream: 'civil engineering'},
  { id: 'T1AjR3v9vVw',title: 'concrete technology_admixtire2', stream: 'civil engineering'},
  { id: 'CG59v0wvQMw',title: 'concrete technology_concrete production and test1', stream: 'civil engineering'},
  { id: 'CG59v0wvQMw',title: 'concrete technology_concrete production and test2', stream: 'civil engineering'},
  { id: 'G7jGhnhAgIw',title: 'concrete technology_numerical solution', stream: 'civil engineering'},
  { id: '04GwkNIVMiI',title: 'concrete technology_special concrete1', stream: 'civil engineering'},
  { id: 'NFWsNiQwrek',title: 'concrete technology_special concrete2', stream: 'civil engineering'},
  { id: 'qJrawYrDCuU',title: 'geotechnical_syallabus overview', stream: 'civil engineering'},
  { id: 'MdqsYGe14ms',title: 'geotechnical_history of soil', stream: 'civil engineering'},
  { id: 'G8HEIMgGtXs',title: 'geotechnical_residual soil and transported soil ', stream: 'civil engineering'},
  { id: '8gyBN2qAZ70',title: 'geotechnical_three phases of soil', stream: 'civil engineering'},
  { id: 'UO5EfIbzaNQ',title: 'geotechnical_basic formula of soil', stream: 'civil engineering'},
  { id: 'XNTVVUMtnkY',title: 'geotechnical_basic mineralogy of soil', stream: 'civil engineering'},
  { id: '1mP_KXbpdTQ',title: 'geotechnical_soil structure', stream: 'civil engineering'},
  { id: 'TPdG7KgxHXg',title: 'geotechnical_grain size range of soil', stream: 'civil engineering'},
  { id: 'UevDygYZLv8',title: 'geotechnical_stress condition in soil', stream: 'civil engineering'},
  { id: 'prNIHl-8pDA',title: 'geotechnical_permeability of soil', stream: 'civil engineering'},
  { id: 'oGuDZm5OwYs',title: 'geotechnical_falling head method', stream: 'civil engineering'},
  { id: '3JqH5yjwdRw',title: 'geotechnical_seepage in soil', stream: 'civil engineering'},
  { id: 'RwHyWnV3GGQ',title: 'geotechnical_quick sand condition in soil', stream: 'civil engineering'},
  { id: 'TA-OnExq4qo',title: 'geotechnical_compaction', stream: 'civil engineering'},
  { id: 'THqGB3zyGz0',title: 'geotechnical_factors affecting compaction of soil', stream: 'civil engineering'},
  { id: '2JN8D4Xx9L4',title: 'geotechnical_compaction of soil', stream: 'civil engineering'},
  { id: 'sJYk3W5oR20',title: 'geotechnical_feild compaction control', stream: 'civil engineering'},
  { id: 'hdvi4XyJ5hI',title: 'geotechnical_consolidation', stream: 'civil engineering'},
  { id: 'SRb6R2HVEAE',title: 'geotechnical_normal and over consolidation soil', stream: 'civil engineering'},
  { id: '0T8BbczPlQk',title: 'geotechnical_stress distribution1', stream: 'civil engineering'},
  { id: 'RdnR50A_Y4c',title: 'geotechnical_stress distribution2', stream: 'civil engineering'},
  { id: 'QhaBt307Juc',title: 'geotechnical_stress distribution3', stream: 'civil engineering'},
  { id: 'oIP8AHml1l4',title: 'geotechnical_stress distribution4', stream: 'civil engineering'},
  { id: 'J9yT2deRqKU',title: 'geotechnical_stress distribution5', stream: 'civil engineering'},
  { id: '7uyIEpwPfC4',title: 'geotechnical_coulombs and rankine theory1', stream: 'civil engineering'},
  { id: 'TztObA6j6FM',title: 'geotechnical_coulombs and rankine theory2', stream: 'civil engineering'},
  { id: 'KhDWYA7bWco',title: 'geotechnical_coulombs and rankine theory3', stream: 'civil engineering'},
  { id: 'fcYD7DtWNJc',title: 'geotechnical_coulombs and rankine theory3', stream: 'civil engineering'},
  { id: 'gLJutFmRC0s',title: 'transportation engineering1_part1', stream: 'civil engineering'},
  { id: 'WRgNyDLNd5A',title: 'transportation engineering1_part2', stream: 'civil engineering'},
  { id: 'uk-hSK_njJQ',title: 'transportation engineering1_part3', stream: 'civil engineering'},
  
  
  { id: 'RHQESQqrZEY',title: 'estimation and costing_introduction', stream: 'civil engineering'},
  { id: 'prat-fNS_o8',title: 'estimation and costing_specification and unit of measurement', stream: 'civil engineering'},
  { id: 'ICDZMBPPE0k',title: 'estimation and costing_rate analysis', stream: 'civil engineering'},
  { id: 'uZNo0aavZPE',title: 'estimation and costing_building estimation', stream: 'civil engineering'},
  { id: 'nUI0KY33Kbk',title: 'estimation and costing_road estimate', stream: 'civil engineering'},
  { id: 'OauL9owsckQ',title: 'estimation and costing_tenders and contracts', stream: 'civil engineering'},
  { id: 'smYUbwwGmD4',title: 'estimation and costing_valuation 1', stream: 'civil engineering'},
  { id: 'O1a4YQOXCiQ',title: 'estimation and costing_valuation 2', stream: 'civil engineering'},
  
  { id: 'crSGS1uBSNQ',title: 'STLD_introduction', stream: 'Electrical Engineering'},
  { id: 'w7ZLvYAi6pY',title: 'STLD_binary number system', stream: 'Electrical Engineering'},
  { id: '2U9b76JRz7s',title: 'STLD_binary to decimal conversion', stream: 'Electrical Engineering'},
  { id: '1J89-aWI-5Y',title: 'STLD_decimal to octal', stream: 'Electrical Engineering'},
  { id: 'uVpQ9pPskNI',title: 'STLD_decimal to hexadecimal', stream: 'Electrical Engineering'},
  { id: '6Tt-RA6KD30',title: 'STLD_binary to decimal', stream: 'Electrical Engineering'},
  { id: '6WGTf0fg4zA',title: 'STLD_octal to decimal', stream: 'Electrical Engineering'},
  { id: '1tHgs0mrZ5I',title: 'STLD_hexadecimal to decimal', stream: 'Electrical Engineering'},
  { id: 'Ri0VhKhw7dY',title: 'STLD_binary addition', stream: 'Electrical Engineering'},
  { id: '31N9tjaWZbs',title: 'STLD_binary subtraction', stream: 'Electrical Engineering'},
  { id: '_kwXcIV7dyo',title: 'STLD_binary multiplication', stream: 'Electrical Engineering'},
  { id: 'VKemv9u40gc',title: 'STLD_binary division', stream: 'Electrical Engineering'},
  { id: 'ldFofOqKcPs',title: 'STLD_rs compliment', stream: 'Electrical Engineering'},
  { id: 'S_fPMrrIA30',title: 'STLD_1s and 2s compliment', stream: 'Electrical Engineering'},
  { id: 'hCmbZ0bWPfE',title: 'STLD_classification of codes', stream: 'Electrical Engineering'},
  { id: '0rLiYpy2CqQ',title: 'STLD_binary coded decimal', stream: 'Electrical Engineering'},
  { id: 'yPu57aSj9kA',title: 'STLD_bcd addition', stream: 'Electrical Engineering'},
  { id: 'IBgiB7KXfEY',title: 'STLD_shift add 3 method', stream: 'Electrical Engineering'},
  { id: 'X0YZY2yqQJA',title: 'STLD_2421 code', stream: 'Electrical Engineering'},
  { id: 'LHw8TVk9iOY',title: 'STLD_excess 3 code', stream: 'Electrical Engineering'},
  { id: 'CXn4lxBlO2U',title: 'STLD_excess 3 code addition', stream: 'Electrical Engineering'},
  { id: '0dPN4gh0CKI',title: 'STLD_introduction to gray code', stream: 'Electrical Engineering'},
  { id: 'cF-Q5j7RUEw',title: 'STLD_binary to gray code', stream: 'Electrical Engineering'},
  { id: '-qMm9hhvp9Y',title: 'STLD_gray code to binary', stream: 'Electrical Engineering'},
  { id: 'DdMcAUlxh1M',title: 'STLD_what is parity', stream: 'Electrical Engineering'},
  { id: '1A_NcXxdoCc',title: 'STLD_hamming code error detection1', stream: 'Electrical Engineering'},
  { id: 'wbH2VxzmoZk',title: 'STLD_hamming code error detection2', stream: 'Electrical Engineering'},
  { id: 'A9g6rTMblz4',title: 'STLD_cyclic redundancy check1', stream: 'Electrical Engineering'},
  { id: 'wQGwfBS3gpk',title: 'STLD_cyclic redundancy check2', stream: 'Electrical Engineering'},
  { id: 'tEkePtlujSA',title: 'STLD_cyclic redundancy check3', stream: 'Electrical Engineering'},
  { id: 'WW-NPtIzHwk',title: 'STLD_introduction to Boolean algebra1', stream: 'Electrical Engineering'},
  { id: 'OjWmVCG8PLA',title: 'STLD_introduction to Boolean algebra2', stream: 'Electrical Engineering'},
  { id: 'k04ksfLBuak',title: 'STLD_boolean algebra example1', stream: 'Electrical Engineering'},
  { id: 'uPBYaCarXDM',title: 'STLD_boolean algebra example2', stream: 'Electrical Engineering'},
  { id: '3pbH9IhxwOg',title: 'STLD_redundancy theorem', stream: 'Electrical Engineering'},
  { id: 'xnLBbOYYnHM',title: 'STLD_sum of products1', stream: 'Electrical Engineering'},
  { id: 'NGgNoa0_zns',title: 'STLD_sum of products2', stream: 'Electrical Engineering'},
  { id: 'nXsiLPJfDZ4',title: 'STLD_product of sums1', stream: 'Electrical Engineering'},
  { id: 'ihTH1C6qCYI',title: 'STLD_product of sums2', stream: 'Electrical Engineering'},
  { id: 'Km5pTz67uGc',title: 'STLD_minimal to cononcial conversion1', stream: 'Electrical Engineering'},
  { id: 'f0trF1LtYZ4',title: 'STLD_minimal to cononcial conversion2', stream: 'Electrical Engineering'},
  { id: 'FPrcIhqNPVo',title: 'STLD_karngaugh map1', stream: 'Electrical Engineering'},
  { id: 'uWjKzsWXAF4',title: 'STLD_karngaugh map2', stream: 'Electrical Engineering'},
  { id: 'p7ittaZrZ1g',title: 'STLD_karngaugh map3', stream: 'Electrical Engineering'},
  { id: 'p7ittaZrZ1g',title: 'STLD_4 variable karnaurgh map1', stream: 'Electrical Engineering'},
  { id: 'a89jQWIGrY4',title: 'STLD_4 variable karnaurgh map2', stream: 'Electrical Engineering'},
  { id: 'nIxpTuR0E0s',title: 'STLD_4 variable karnaurgh map3', stream: 'Electrical Engineering'},
  { id: '1_cxX2pxf10',title: 'STLD_5 variable karnaurgh map4', stream: 'Electrical Engineering'},
  { id: 'dqaJmTCj-Sc',title: 'signals and systems_signals and its types1', stream: 'Electrical Engineering'},
  { id: 'JH39WBAwhms',title: 'signals and systems_signals and its types2', stream: 'Electrical Engineering'},
  { id: 'kPzNe4D8rTU',title: 'signals and systems_lti systems its properties', stream: 'Electrical Engineering'},
  { id: 'DxCPvnXt9xM',title: 'signals and systems_continuous time fourier series1', stream: 'Electrical Engineering'},
  { id: 'qMMP5GlQjwg',title: 'signals and systems_continuous time fourier series2', stream: 'Electrical Engineering'},
  { id: 'NYC1y5BkdiM',title: 'signals and systems_laplace transform and its properties', stream: 'Electrical Engineering'},
  { id: '-jyvlVnnhfk',title: 'signals and systems_system analysis using laplace transform', stream: 'Electrical Engineering'},
  { id: '2j9IfCfg2UA',title: 'signals and systems_complete continuous time fourier series', stream: 'Electrical Engineering'},
  { id: 'GJxFjdOSdkQ',title: 'signals and systems_system analysis using ctft', stream: 'Electrical Engineering'},
  { id: 'n9bXcbXaHT8',title: 'signals and systems_z transform and its properties ', stream: 'Electrical Engineering'},
  { id: 'ed7Ks0Oowhg',title: 'signals and systems_system analysis by z transform', stream: 'Electrical Engineering'},
  { id: 'HcLYoCmWOjI',title: 'control systems_introduction', stream: 'Electrical Engineering'},
  { id: 'Euly5rHtex4',title: 'control systems_system response characteristics', stream: 'Electrical Engineering'},
  { id: 'DE0hWLdkckg',title: 'control systems_open loop system', stream: 'Electrical Engineering'},
  { id: '8m0VP5_feOY',title: 'control systems_closed loop system', stream: 'Electrical Engineering'},
  { id: 'O87pL_uS4B0',title: 'control systems_laplace transformation1', stream: 'Electrical Engineering'},
  { id: 'oaKlziuYQek',title: 'control systems_laplace transformation2', stream: 'Electrical Engineering'},
  { id: 'ondVQd-mJ5k',title: 'control systems_laplace transformation3', stream: 'Electrical Engineering'},
  { id: 'OSQpFTEt8Iw',title: 'control systems_laplace transformation4', stream: 'Electrical Engineering'},
  { id: 'NshCRBvpeP8',title: 'control systems_laplace transformation5', stream: 'Electrical Engineering'},
  { id: 'X_p_ajwhVTM',title: 'control systems_laplace transformation6', stream: 'Electrical Engineering'},
  { id: 'buZASLTXrwo',title: 'control systems_laplace transformation7', stream: 'Electrical Engineering'},
  { id: 'AvaZ_E-nFTk',title: 'control systems_introduction to transfer function', stream: 'Electrical Engineering'},
  { id: 'O9VvhRPFsiY',title: 'control systems_linear time invariant', stream: 'Electrical Engineering'},
  { id: 'AZ7_MvANy_Q',title: 'control systems_zeros and poles of transfer function', stream: 'Electrical Engineering'},
  { id: 'WOeMqgyJK-A',title: 'control systems_transfer function of closed loop', stream: 'Electrical Engineering'},
  { id: 'IRdDcSO_fQw',title: 'control systems_types of systems', stream: 'Electrical Engineering'},
  { id: '5nQ03xrxkVw',title: 'control systems_initial value and final value theorem', stream: 'Electrical Engineering'},
  { id: 'xV1tCIGyTDk',title: 'control systems_dc gain of system', stream: 'Electrical Engineering'},
  { id: '_s1Z33VXjbU',title: 'control systems_dominant pole', stream: 'Electrical Engineering'},
  { id: 'yHzXOcCelts',title: 'control systems_sensitivity of control systems1', stream: 'Electrical Engineering'},
  { id: 'OHfMMwnDeoc',title: 'control systems_sensitivity of control systems2', stream: 'Electrical Engineering'},
  { id: 'K90ruEF31HA',title: 'control systems_sensitivity of control systems3', stream: 'Electrical Engineering'},
  { id: 'virn3Nnwb3A',title: 'control systems_step response of system', stream: 'Electrical Engineering'},
  { id: '140-u61J2NQ',title: 'control systems_ramp response of system', stream: 'Electrical Engineering'},
  { id: 'IqxJpaKuQGo',title: 'control systems_introduction to block diagram', stream: 'Electrical Engineering'},
  { id: '10WwDd2QopQ',title: 'control systems_signal flow graphs', stream: 'Electrical Engineering'},  
  { id: 'k0zeegbCa38',title: 'control systems_masons gain rule', stream: 'Electrical Engineering'},
  { id: 'x5BuhkauVsw',title: 'control systems_limitations of gain rule', stream: 'Electrical Engineering'},
  { id: 'r8vfbfjJAmU',title: 'control systems_modelling of physical systems', stream: 'Electrical Engineering'},
  { id: 'glUrzUxbepE',title: 'control systems_modelling of mechanical systems', stream: 'Electrical Engineering'},
  { id: 'RUwQkXroaig',title: 'control systems_analogous systems', stream: 'Electrical Engineering'},
  { id: 'ORt691uvBJo',title: 'control systems_force current analogy', stream: 'Electrical Engineering'},
 
  
  
  { id: 'n9ZytPvXi7w',title: 'EDC_part1', stream: 'Electrical Engineering'},
  { id: '5pNXDgVrNCM',title: 'EDC_part2', stream: 'Electrical Engineering'},
  { id: 'IKedlGBxcSI',title: 'EDC_part3', stream: 'Electrical Engineering'},
  { id: '9bAgPgjaeII',title: 'EDC_part4', stream: 'Electrical Engineering'},
  { id: 'JTR7bHEzYwI',title: 'EDC_part5', stream: 'Electrical Engineering'},
  { id: 'UhpU-qYLZqo',title: 'EDC_part6', stream: 'Electrical Engineering'},
  { id: '7HkqBhVCzyM',title: 'EDC_part7', stream: 'Electrical Engineering'},
  { id: 'MiWZbEJfw0I',title: 'EDC_part8', stream: 'Electrical Engineering'},
  { id: '7UoVjfBRtus',title: 'EDC_part9', stream: 'Electrical Engineering'},
  { id: 'MOuxNmBq-5I',title: 'EDC_part10', stream: 'Electrical Engineering'},
  { id: 'APE6MQBF3ns',title: 'EDC_part11', stream: 'Electrical Engineering'},
  { id: 'Twd4lwb1XyA',title: 'EDC_part12', stream: 'Electrical Engineering'},
  { id: 'zK4Kr44fIZ4',title: 'EDC_part13', stream: 'Electrical Engineering'},
  { id: 'eR8iZyZBzPI',title: 'EDC_part14', stream: 'Electrical Engineering'},
  { id: '9AxspLQRu24',title: 'EDC_part15', stream: 'Electrical Engineering'},
  { id: 'D5rHRAZvuyI',title: 'EDC_part16', stream: 'Electrical Engineering'},
  { id: 'F8cGzZM_cE0',title: 'EDC_part17', stream: 'Electrical Engineering'},
  
  
  { id: '1rUevQ3bSEY',title: 'Computer Organization & Architecture', stream: 'Information technology'},
  { id: 'bSrm9RXwBaI',title: 'java oops', stream: 'Information technology'},
  { id: '6Iu45VZGQDk',title: 'DBMS_introduction', stream: 'Information technology'},
  { id: 'wClEbCyWryI',title: 'DBMS_characteristics', stream: 'Information technology'},
  { id: 'qoAL4MA3P08',title: 'DBMS_users', stream: 'Information technology'},
  { id: 'YcYF-kxE0Sw',title: 'DBMS_advantages and disadvantages', stream: 'Information technology'},
  { id: '-bMiKvZRzwk',title: 'DBMS_history', stream: 'Information technology'},
  { id: 'qMAxQh6Xilo',title: 'DBMS_fundamentals', stream: 'Information technology'},
  { id: 'vuXnRRG-m5M',title: 'DBMS_three schema architecture', stream: 'Information technology'},
  { id: 'DkEMtOFMNQE',title: 'DBMS_fundamentals', stream: 'Information technology'},
  { id: 'rqcTHitakDM',title: 'DBMS_database system environment', stream: 'Information technology'},
  { id: 'dftMGbbULhE',title: 'DBMS_dbms architechture', stream: 'Information technology'},
  { id: 'wOD02sezmX8',title: 'DBMS_basic concepts', stream: 'Information technology'},
  { id: '7m6gXeMDaHc',title: 'DBMS_design process', stream: 'Information technology'},
  { id: 'n3mHfQft5P8',title: 'DBMS_ER concepts', stream: 'Information technology'},
  { id: 'l9BRmq7pgZ8',title: 'DBMS_ER model2', stream: 'Information technology'},
  { id: 'BexmtjyRp6I',title: 'DBMS_ER model2', stream: 'Information technology'},
  { id: 'Q45sr5p_NmQ',title: 'DBMS_relation data concepts', stream: 'Information technology'},
  { id: 'J4hZbuTLyhI',title: 'DBMS_characterisitics of relation', stream: 'Information technology'},
  { id: 'uPOGPL2C0_8',title: 'DBMS_relational model constrains', stream: 'Information technology'},
  { id: 'lMthy1iwR3s',title: 'DBMS_update operations', stream: 'Information technology'},
  { id: '8PJGw123zeE',title: 'DBMS_relational algebra operation ', stream: 'Information technology'},
  { id: 'r6OsT9Zi4Cg',title: 'DBMS_relational algebra operation set theory', stream: 'Information technology'},
  { id: 'sJtuZq-LEQM',title: 'DBMS_relational algebra operation binary', stream: 'Information technology'},
  { id: '4kqoN9-rqiQ',title: 'DBMS_relational algebra operation additional', stream: 'Information technology'},
  
];

const storage = multer.memoryStorage(); // Store files in memory as Buffer
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB limit per file
        files: 10 // Maximum 10 files
    },
    fileFilter: (req, file, cb) => {
        // Accept only specific file types
        const allowedTypes = [
            'application/pdf',
            'image/jpeg',
            'image/jpg', 
            'image/png',
            'image/webp',
            'text/plain'
        ];
        
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error(`Unsupported file type: ${file.mimetype}. Please use PDF, images (JPG, PNG, WebP), or text files.`), false);
        }
    }
});



const db = admin.firestore();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
// Session configuration commented out - authentication removed
// app.use(expressSession({
//   store: new FileStore({
//     // Optional configurations:
//     path: './sessions',  // Folder where sessions will be stored
//     ttl: 3600            // Session time-to-live in seconds (optional)
//   }),
//   secret: '53bda65d67ac848a6d5f938d3c8969996d69b0e61b14950ce0ee2aed35309aa7',
//   resave: false,
//   saveUninitialized: false,
//   cookie: {
//       secure: false, // Set to true if using HTTPS
//       httpOnly: true,
//       maxAge: 24 * 60 * 60 * 1000 // 24 hours
//   }
// }));

async function authenticateToken(req, res, next) {
  const idToken = req.headers.authorization?.split(" ")[1];

  if (!idToken) {
    return res.status(403).json({ message: "Authorization token required!" });
  }

  try {
    const decodedToken = await firebase.auth().verifyIdToken(idToken);
    req.user = decodedToken;
    next();
  } catch (error) {
    return res
      .status(403)
      .json({ message: "Unauthorized", error: error.message });
  }
}

const isAuth = (req, res, next) => {
  if (req.session.isAuth && req.session.user) {
    next();
  } else {
    res.redirect('/login');
  }
};

app.get("/", (req, res) => {
  res.redirect("/home");
});

app.get("/login", (req, res) => {
  res.render("login", { error: null, success: null });
});

app.get("/logout", (req, res) => {
  res.redirect("/login");
});

app.get("/register", (req, res) => {
  res.render("register", { error: null });
});
app.get("/courses", (req, res) => {
  res.render("courses", {
    videos: videos,
    username: req.session?.user?.username || 'Guest',
    email: req.session?.user?.email || ''
   });
});
app.get("/about", (req, res) => {
  res.render("about");
});
app.get("/code_editor", (req, res) => {
  res.render("code_editor");
});
app.get("/teachers", (req, res) => {
  res.render("teachers");
});
app.get("/contact", (req, res) => {
  res.render("contact",{
    username: req.session?.user?.username || 'Guest',
    email: req.session?.user?.email || ''
  });
});
// Use middleware for protected routes
// Replace your existing profile route with this single route
app.get('/profile', async (req, res) => {
  let quizHistory = [];
  
  try {
    console.log("User session data:", req.session.user);
    
    const userId = req.session.user?.uid || req.session.user_id;
    
    if (userId && userId !== 'anonymous') {
      // Fetch user's recent quiz history
      const quizResultsRef = db.collection('quizResults');
      const snapshot = await quizResultsRef
        .where('userId', '==', userId)
        .orderBy('timestamp', 'desc')
        .limit(5)
        .get();
      
      quizHistory = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          topic: data.topic,
          score: data.score,
          totalQuestions: data.totalQuestions,
          level: data.level,
          weakAreas: data.weakAreas || [],
          timestamp: data.timestamp,
          percentage: Math.round((data.score / data.totalQuestions) * 100)
        };
      });
    }
  } catch (error) {
    console.error('Error fetching quiz history:', error);
    // Continue with empty quiz history
  }
  
  res.render('profile', {
    username: req.session.user?.username || 'User',
    email: req.session.user?.email || '',
    quizHistory: quizHistory
  });
});
app.get("/teacher_profile", (req, res) => {
  res.render("teacher_profile");
});
app.get("/update", (req, res) => {
  res.render("update",{
    username: req.session?.user?.username || 'Guest',
    email: req.session?.user?.email || ''
  });
});
app.get('/watch-video', (req, res) => {
  const videoId = req.query.id;
  const video = videos.find(v => v.id === videoId);

  if (video) {
     // Render the template with the selected video details
     res.render('watch-video', {
      video ,
      username: req.session?.user?.username || 'Guest',
       email: req.session?.user?.email || ''
     });
  } else {
     res.status(404).send("Video not found");
  }
});
app.get("/roadmapPrompt", (req, res) => {
  res.render("roadmapSearch");
});

app.use('/', resumeAnalyzer);

app.post("/mapRender", async (req, res) => {
  const resp = await askGemini(req.body.prompt);
  res.render("roadmap", { resp: resp });
});

app.get("/doubtPrompt", (req, res) => {
  res.render("doubtPrompt");
});

app.post("/doubtPrompt", async (req, res) => {
  // console.log("Prompt is: " + req.body.prompt);

  try {
      const response = await doubtSolver(req.body.prompt);
      // console.log("AI Response: " + response);

      res.json({ response: response });
  } catch (error) {
      console.error("Error processing prompt:", error);
      res.status(500).json({ response: "Something went wrong. Please try again later." });
  }
});

app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // First create the user in Firebase Auth
    const userRecord = await admin.auth().createUser({
      email,
      password,
    });

    // Then store additional user data in Firestore
    const userRef = admin.firestore().collection('users').doc(userRecord.uid);
    await userRef.set({
      username,
      email,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      // Add any additional fields you want to store
    });

    res.render("login", {
      success: "Account created successfully!",
      error: null,
    });
  } catch (error) {
    console.error("Error creating user:", error);
    res.render("register", {
      error: error.message,
    });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    // Verify user exists
    const userRecord = await admin.auth().getUserByEmail(email);
    
    // Get user data from Firestore
    const userDoc = await admin.firestore()
      .collection('users')
      .doc(userRecord.uid)
      .get();
    
    const userData = userDoc.data();
    
    // Create user session with isAuth flag
    req.session.user = {
      uid: userRecord.uid,
      email: userRecord.email,
      username: userData.username,
    };
    req.session.isAuth = true;  // Add this authentication flag
    
    // Save session explicitly
    req.session.save((err) => {
      if (err) {
        console.error("Session save error:", err);
        return res.render("login", { 
          error: "Session error",
          success: null 
        });
      }
      // Redirect instead of render
      res.redirect("/home");
    });
    
  } catch (error) {
    console.error("Login error:", error);
    res.render("login", {
      error: "Invalid email or password",
      success: null,
    });
  }
});




app.get('/home', (req, res) => {
  res.render("home", {
    user: req.session?.user || { username: 'Guest', email: '' },
    videos: videos,
    username: req.session?.user?.username || 'Guest',
    email: req.session?.user?.email || ''
  });
});

// Logout endpoint
app.post("/logout", (req, res) => {
  req.session.destroy((err) => {
      if (err) {
          console.error("Logout error:", err);
      }
      res.redirect("/login");
  });
});

app.get("/check-session", (req, res) => {
  res.json({
    sessionExists: !!req.session,
    isAuth: req.session.isAuth,
    username: req.session.username,
    email: req.session.email
  });
});

app.post('/update-level', async (req, res) => {
   try {
      const { stream, level } = req.body;
      const userId = req.session.user_id;

      // Update the user's level in Firebase
      const userRef = db.collection('users').doc(userId);
      await userRef.update({
         selectedStream: stream,
         selectedLevel: level
      });

      res.json({ success: true });
   } catch (error) {
      console.error('Error updating level:', error);
      res.status(500).json({ success: false, error: 'Failed to update level' });
   }
});




// Quiz initial page with history
app.get('/quiz', async (req, res) => {
  let quizHistory = [];
  
  try {
    const userId = req.session.user?.uid || 'anonymous';
    
    if (userId !== 'anonymous') {
      // Fetch user's quiz history from Firestore
      const quizResultsRef = db.collection('quizResults');
      const snapshot = await quizResultsRef
        .where('userId', '==', userId)
        .orderBy('timestamp', 'desc')
        .limit(5) // Show last 5 quizzes
        .get();
      
      quizHistory = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          topic: data.topic,
          score: data.score,
          totalQuestions: data.totalQuestions,
          level: data.level,
          weakAreas: data.weakAreas || [],
          questionTypes: data.questionTypes || [],
          timestamp: data.timestamp,
          percentage: Math.round((data.score / data.totalQuestions) * 100)
        };
      });
    }
  } catch (error) {
    console.error('Error fetching quiz history:', error);
    // Continue with empty history if there's an error
  }
  
  res.render('quiz', { 
    stage: 'input', 
    questions: null, 
    score: null, 
    recommendations: null, 
    domain: null,
    userAnswers: null,
    correctAnswers: null,
    quizHistory: quizHistory,
    roadmap: null
  });
});

// Generate quiz
app.post('/quiz/generate-quiz', async (req, res) => {
  const domain = req.body.domain;
  try {
      const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });
      const prompt = `Generate a 5-question multiple-choice quiz about ${domain}.
      If the question involves code, make sure to properly format it.
      
      Format each question exactly as follows:
      
      Q: [Clear question text]
      [If there's code, add it here with proper indentation and formatting]
      A) [Clear option text]
      B) [Clear option text]
      C) [Clear option text]
      D) [Clear option text]
      Correct: [A/B/C/D]

      Example of a code-based question:
      Q: What will be the output of this Python code?
      x = 5
      y = 2
      print(x ** y)
      A) 25
      B) 7
      C) 10
      D) 52
      Correct: A

      Make sure each question and its options are clear and properly formatted.
      For code questions, use proper indentation and line breaks.
      Avoid markdown formatting in questions and answers.`;

      const result = await model.generateContent(prompt);
      const response = result.response.text();

      // More robust question parsing
      const questions = [];
      const questionBlocks = response.split('\n\n').filter(block => block.trim());

      for (const block of questionBlocks) {
          try {
              // Split into lines but preserve empty lines for code formatting
              const lines = block.split('\n');
              const questionLines = [];
              const optionLines = [];
              let correctAnswer = '';
              let isCollectingQuestion = true;

              for (const line of lines) {
                  if (line.trim().startsWith('A)') || line.trim().startsWith('A.')) {
                      isCollectingQuestion = false;
                  }

                  if (line.trim().startsWith('Correct:')) {
                      correctAnswer = line.substring(8).trim();
                      continue;
                  }

                  if (isCollectingQuestion) {
                      if (line.trim().startsWith('Q:')) {
                          questionLines.push(line.substring(2).trim());
                      } else if (line.trim()) {
                          questionLines.push(line);
                      }
                  } else if (!line.trim().startsWith('Correct:')) {
                      if (line.trim().startsWith('A)') || line.trim().startsWith('B)') || 
                          line.trim().startsWith('C)') || line.trim().startsWith('D)') ||
                          line.trim().startsWith('A.') || line.trim().startsWith('B.') || 
                          line.trim().startsWith('C.') || line.trim().startsWith('D.')) {
                          optionLines.push(line.substring(2).trim());
                      }
                  }
              }

              if (questionLines.length > 0 && optionLines.length === 4 && correctAnswer) {
                  questions.push({
                      question: questionLines.join('\n').trim(),
                      options: optionLines,
                      correct: correctAnswer
                  });
              }
          } catch (err) {
              console.error('Error parsing question block:', err);
          }
      }

      if (questions.length === 0) {
          throw new Error('No valid questions generated');
      }

      res.render('quiz', { 
          stage: 'quiz', 
          questions, 
          score: null, 
          recommendations: null, 
          domain,
          userAnswers: null,
          correctAnswers: null,
          quizHistory: [], // Empty for quiz stage
          roadmap: null
      });
  } catch (error) {
      console.error('Quiz generation error:', error);
      res.render('quiz', { 
          stage: 'error', 
          questions: null, 
          score: null, 
          recommendations: null, 
          domain: null,
          userAnswers: null,
          correctAnswers: null,
          quizHistory: [], // Empty for error stage
          roadmap: null
      });
  }
});

// Helper function to analyze question complexity
function analyzeQuestionComplexity(questions) {
  let complexityScore = 0;
  
  questions.forEach(question => {
      // Check for code snippets (indicates higher complexity)
      if (question.question.includes('\n')) {
          complexityScore += 0.2;
      }
      
      // Check for advanced concepts using keywords
      const advancedKeywords = [
          'implement', 'create', 'design', 'analyze', 'evaluate',
          'optimize', 'debug', 'architecture', 'pattern', 'advanced'
      ];
      
      const questionLower = question.question.toLowerCase();
      advancedKeywords.forEach(keyword => {
          if (questionLower.includes(keyword)) {
              complexityScore += 0.1;
          }
      });
  });
  
  // Normalize score to be between 0 and 1
  return Math.min(complexityScore, 1);
}

// Function to determine user level based on quiz performance

function determineUserLevel(score, questions) {
  const complexityScore = analyzeQuestionComplexity(questions);
  const totalScore = score / questions.length;
  
  // Prioritize score, but use complexity as a modifier
  if (totalScore >= 0.8) {
      // Perfect or near-perfect scores should be at least intermediate
      return complexityScore >= 0.5 ? 'advanced' : 'intermediate';
  } else if (totalScore >= 0.6) {
      // Good scores should be intermediate, unless questions are very simple
      return complexityScore >= 0.3 ? 'intermediate' : 'beginner';
  } else {
      // Poor scores are beginner regardless of complexity
      return 'beginner';
  }
}

function analyzeWeakAreas(questions, userAnswers, correctAnswers) {
  const weakAreas = [];
  
  questions.forEach((question, index) => {
      if (userAnswers[index] !== correctAnswers[index]) {
          // Extract the main concept being tested
          const questionText = question.question.split('\n')[0];
          const conceptMatch = questionText.match(/\b(what|how|why|when|which|explain|describe|define|compare|analyze|implement|create|use|apply)\b/i);
          
          const concept = {
              type: conceptMatch ? conceptMatch[0].toLowerCase() : 'concept',
              question: questionText,
              correctAnswer: question.options[correctAnswers[index].charCodeAt(0) - 65],
              userAnswer: question.options[userAnswers[index].charCodeAt(0) - 65]
          };
          
          weakAreas.push(concept);
      }
  });
  
  return weakAreas;
}

// Function to store quiz result in Firebase
async function storeQuizResult(userId, quizData) {
  try {
      // Store in Firestore
      const quizResultRef = db.collection('quizResults').doc();
      await quizResultRef.set({
          userId: userId,
          topic: quizData.domain,
          level: quizData.level,
          score: quizData.score,
          totalQuestions: quizData.totalQuestions,
          weakAreas: quizData.weakAreas,
          questionTypes: quizData.questionTypes,
          timestamp: admin.firestore.FieldValue.serverTimestamp()
      });

      // Update user's topics and levels in a separate collection
        const userProgressRef = db.collection('userProgress').doc(userId);
        await userProgressRef.set({
            [`topics.${quizData.domain}`]: {
                level: quizData.level,
                lastQuizDate: admin.firestore.FieldValue.serverTimestamp(),
                attempts: admin.firestore.FieldValue.increment(1)
            }
        }, { merge: true });

        return true;
    } catch (error) {
        console.error('Error storing quiz result:', error);
        return false;
    }
}

// Submit quiz and show results with roadmap generation
app.post('/quiz/submit-quiz', async (req, res) => {
  try {
      const answers = req.body;
      const domain = answers.domain;
      const questions = JSON.parse(answers.questions);
      
      if (!Array.isArray(questions) || questions.length === 0) {
          throw new Error('Invalid questions data');
      }

      const userAnswers = [];
      const correctAnswers = [];
      let score = 0;

      // Calculate score and collect answers
      for (let i = 0; i < questions.length; i++) {
          const userAnswer = answers[`answer_${i}`];
          const correctAnswer = questions[i].correct;
          
          userAnswers.push(userAnswer);
          correctAnswers.push(correctAnswer);
          
          if (userAnswer === correctAnswer) {
              score++;
          }
      }

      // Determine user level
      const userLevel = determineUserLevel(score, questions);

      // Analyze weak areas
      const weakAreas = analyzeWeakAreas(questions, userAnswers, correctAnswers);

         // Prepare quiz data for storage
         const quizData = {
          domain,
          level: userLevel,
          score,
          totalQuestions: questions.length,
          weakAreas: weakAreas.map(area => area.question),
          questionTypes: questions.map(q => q.question.includes('\n') ? 'code' : 'concept')
      };

        // Store quiz result
        const userId = req.session.user?.uid || 'anonymous';
        await storeQuizResult(userId, quizData);
      
      const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });

      
      // Enhanced prompt for generating personalized roadmap
      const roadmapPrompt = `
        Based on a ${domain} quiz where the user scored ${score}/5, create a personalized learning roadmap.
        The user showed weakness in the following areas:
        ${weakAreas.map(area => `- ${area.question}`).join('\n')}

        Generate a structured learning roadmap in HTML format that includes:
        1. Identified weak areas
        2. Step-by-step learning path with specific, clickable resource links
        3. Recommended resources with valid URLs
        4. Estimated timeline
        5. Practice exercises

        When including links, use proper HTML anchor tags and ensure they open in a new tab.
        Example format for links: <a href="URL" target="_blank" rel="noopener noreferrer" class="resource-link">Resource Name</a>

        Format the response as:
        <div class="roadmap">
            <div class="roadmap-section">
                <h3>Weak Areas Identified</h3>
                <ul class="weak-areas-list">
                    [Areas list with specific improvement points]
                </ul>
            </div>
            <div class="roadmap-section">
                <h3>Learning Path</h3>
                <div class="timeline">
                    <div class="timeline-item">
                        <h4>Step 1: [Topic]</h4>
                        <p>[Description]</p>
                        <div class="resources">
                            <h5>Resources:</h5>
                            <ul>
                                <li><a href="[URL]" target="_blank" rel="noopener noreferrer" class="resource-link">[Resource Name]</a> - [Brief description]</li>
                            </ul>
                        </div>
                    </div>
                    [Repeat for each step]
                </div>
            </div>
            <div class="roadmap-section">
                <h3>Practice Exercises</h3>
                <div class="practice-items">
                    [Practice items with links to interactive exercises where applicable]
                </div>
            </div>
        </div>`;

      const [recommendationsResult, roadmapResult] = await Promise.all([
          model.generateContent(
              `Based on a ${domain} quiz where the user scored ${score}/5, provide 3-4 specific learning recommendations.
              Format the response in proper HTML with this structure:
              <ul>
                  <li><strong>Topic:</strong> Recommendation text with <a href="relevant_url">resource link</a></li>
                  [repeat for each recommendation]
              </ul>`
          ),
          model.generateContent(roadmapPrompt)
      ]);

      let recommendations = recommendationsResult.response.text();
      const roadmap = roadmapResult.response.text();

      // Clean up recommendations HTML
      recommendations = recommendations
          .replace(/\*\*/g, '')
          .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>')
          .trim();

      if (!recommendations.startsWith('<ul>')) {
          recommendations = `<ul><li>${recommendations.split('\n').join('</li><li>')}</li></ul>`;
      }

      let sanitizedRoadmap = roadmapResult.response.text()
      // Ensure all links have target="_blank" and rel attributes
      .replace(/<a\s+href="([^"]+)"(?![^>]*target="_blank")/g, '<a href="$1" target="_blank" rel="noopener noreferrer"')
      // Add resource-link class to links if missing
      .replace(/<a\s+(?![^>]*class="[^"]*resource-link[^"]*")/g, '<a class="resource-link" ');

      res.render('quiz', { 
          stage: 'results', 
          questions, 
          score, 
          recommendations,
          roadmap: sanitizedRoadmap,
          domain,
          userAnswers,
          correctAnswers,
          quizHistory: [] // Empty for results stage
      });
  } catch (error) {
      console.error('Quiz submission error:', error);
      res.render('quiz', { 
          stage: 'error', 
          questions: null, 
          score: null, 
          recommendations: null,
          roadmap: null,
          domain: null,
          userAnswers: null,
          correctAnswers: null,
          quizHistory: [] // Empty for error stage
      });
  }
});




//------------------------------------------

// Main flashcards page route
app.get('/flashcards', (req, res) => {
    // Render the flashcards page
    res.render('flashcards');
});

// API route for generating flashcards from text
app.post('/api/flashcards/text', async (req, res) => {
    try {
        const { notes } = req.body;
        
        // Validate input
        if (!notes || notes.trim().length === 0) {
            return res.json({
                success: false,
                error: 'Please enter some notes to generate flashcards.'
            });
        }

        // Check minimum content length for meaningful flashcards
        if (notes.trim().length < 50) {
            return res.json({
                success: false,
                error: 'Please provide more detailed notes (at least 50 characters) for better flashcard generation.'
            });
        }

        // Generate flashcards using Gemini AI
        const flashcards = await generateFlashcards(notes);

        // Return success response
        res.json({
            success: true,
            flashcards: flashcards
        });

    } catch (error) {
        console.error('Flashcard generation error:', error);
        
        res.json({
            success: false,
            error: 'Something went wrong while generating flashcards. Please try again.'
        });
    }
});

// API route for generating flashcards from uploaded files
app.post('/api/flashcards/files', upload.array('files'), async (req, res) => {
    try {
        // Check if files were uploaded
        if (!req.files || req.files.length === 0) {
            return res.json({
                success: false,
                error: 'Please upload at least one file.'
            });
        }

        // Validate file count
        if (req.files.length > 10) {
            return res.json({
                success: false,
                error: 'Maximum 10 files allowed per request.'
            });
        }

        // Prepare file objects for processing
        const files = req.files.map(file => ({
            buffer: file.buffer,
            filename: file.originalname,
            mimetype: file.mimetype,
            size: file.size
        }));

        let flashcards;

        if (files.length === 1) {
            // Single file processing
            const file = files[0];
            flashcards = await generateFlashcardsFromFile(
                file.buffer, 
                file.filename, 
                file.mimetype
            );
        } else {
            // Multiple files processing
            flashcards = await generateFlashcardsFromMultipleFiles(files);
        }

        // Check if flashcards were generated successfully
        if (!flashcards || flashcards.length === 0) {
            return res.json({
                success: false,
                error: 'No flashcards could be generated from the uploaded files. Please check that your files contain readable educational content.'
            });
        }

        // Return success response
        res.json({
            success: true,
            flashcards: flashcards,
            filesProcessed: files.length
        });

    } catch (error) {
        console.error('File upload flashcard generation error:', error);
        
        // Handle specific multer errors
        if (error instanceof multer.MulterError) {
            let errorMessage = 'File upload error: ';
            
            switch (error.code) {
                case 'LIMIT_FILE_SIZE':
                    errorMessage += 'File size too large. Maximum size is 10MB per file.';
                    break;
                case 'LIMIT_FILE_COUNT':
                    errorMessage += 'Too many files. Maximum 10 files allowed.';
                    break;
                case 'LIMIT_UNEXPECTED_FILE':
                    errorMessage += 'Unexpected file field.';
                    break;
                default:
                    errorMessage += error.message;
            }
            
            return res.json({
                success: false,
                error: errorMessage
            });
        }

        // Handle custom file filter errors
        if (error.message && error.message.includes('Unsupported file type')) {
            return res.json({
                success: false,
                error: error.message
            });
        }

        // General error response
        res.json({
            success: false,
            error: 'Something went wrong while processing your files. Please try again.'
        });
    }
});

// API route for generating explanations
app.post('/api/flashcards/explain', async (req, res) => {
    try {
        const { answer, mode } = req.body;

        // Validate input
        if (!answer || !mode) {
            return res.json({
                success: false,
                error: 'Answer and mode are required'
            });
        }

        if (!['brief', 'detail'].includes(mode)) {
            return res.json({
                success: false,
                error: 'Mode must be either "brief" or "detail"'
            });
        }

        // Generate explanation based on mode
        let explanation;
        if (mode === 'brief') {
            explanation = await explainFlashcardBrief(answer);
        } else {
            explanation = await explainFlashcardDetail(answer);
        }

        // Return the explanation
        res.json({
            success: true,
            explanation: explanation,
            mode: mode
        });

    } catch (error) {
        console.error('Error generating flashcard explanation:', error);
        
        res.json({
            success: false,
            error: 'Unable to generate explanation at this time. Please try again.'
        });
    }
});

// Error handling middleware for multer and other upload errors
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        return res.json({
            success: false,
            error: `File upload error: ${error.message}`
        });
    }
    
    if (error.message && error.message.includes('Unsupported file type')) {
        return res.json({
            success: false,
            error: error.message
        });
    }
    
    next(error);
});

//-------------------------

app.get('/codingQuestions', (req, res) => {
  const user = req.session?.user || null;
   res.render('codingQuestions', {
    username: user ? user.username : null,
    email: user ? user.email : null
  });
});

app.get("/questions/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (!questions[id]) {
    return res.status(404).send("Question not found");
  }

  const user = req.session?.user || null;

  res.render("questionDetails", {
    question: questions[id],
    id,
    username: user ? user.username : null,
    email: user ? user.email : null
  });
});


app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${port}`);
});
const firebase = require('firebase-admin');
const firebaseAuth = require('firebase/auth');

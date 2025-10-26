// utils/flashcards.js
// AI Flashcard Generator using Google Gemini API with PDF and Image support

const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

// Initialize Gemini AI with API key from environment
const genAI = new GoogleGenerativeAI("AIzaSyDHnI5jLU2DTVb3SbM8qLHVjHgWvMcJUik");

/**
 * Convert file to base64 format for Gemini API
 * @param {Buffer} fileBuffer - File buffer
 * @param {string} mimeType - MIME type of the file
 * @returns {Object} File data object for Gemini
 */
function fileToGenerativePart(fileBuffer, mimeType) {
    return {
        inlineData: {
            data: fileBuffer.toString("base64"),
            mimeType
        }
    };
}

/**
 * Extract text from PDF buffer
 * @param {Buffer} pdfBuffer - PDF file buffer
 * @returns {Promise<string>} Extracted text content
 */
async function extractTextFromPDF(pdfBuffer) {
    try {
        // Ensure we have a proper Buffer
        if (!Buffer.isBuffer(pdfBuffer)) {
            console.error('PDF buffer validation failed:', typeof pdfBuffer, pdfBuffer?.constructor?.name);
            throw new Error('Invalid PDF buffer format');
        }

        // Check if buffer has content
        if (pdfBuffer.length === 0) {
            throw new Error('PDF buffer is empty');
        }

        // Log buffer info for debugging
        console.log('PDF buffer info:', {
            isBuffer: Buffer.isBuffer(pdfBuffer),
            length: pdfBuffer.length,
            firstBytes: pdfBuffer.subarray(0, 10).toString()
        });

        // Parse PDF with proper options
        const data = await pdfParse(pdfBuffer, {
            // Additional options for better parsing
            max: 0, // Parse all pages
            version: 'v1.10.100'
        });
        
        // Check if text was extracted
        if (!data.text || data.text.trim().length === 0) {
            throw new Error('No text content found in PDF');
        }

        console.log('PDF text extraction successful:', data.text.length, 'characters extracted');
        return data.text;
    } catch (error) {
        console.error('Error extracting text from PDF:', error);
        
        // More specific error messages
        if (error.message.includes('Invalid PDF buffer format')) {
            throw new Error('Invalid PDF file format');
        } else if (error.message.includes('PDF buffer is empty')) {
            throw new Error('PDF file appears to be empty');
        } else if (error.message.includes('No text content found')) {
            throw new Error('PDF contains no readable text (might be image-based or scanned document)');
        } else if (error.message.includes('Invalid parameter in getDocument')) {
            throw new Error('PDF file format is not supported or corrupted');
        } else {
            throw new Error(`Failed to extract text from PDF: ${error.message}`);
        }
    }
}

/**
 * Validates and determines file type
 * @param {string} filename - Original filename
 * @param {string} mimetype - File MIME type
 * @returns {Object} File type information
 */
function getFileType(filename, mimetype) {
    const fileTypes = {
        // Images supported by Gemini
        'image/jpeg': { type: 'image', supported: true },
        'image/jpg': { type: 'image', supported: true },
        'image/png': { type: 'image', supported: true },
        'image/webp': { type: 'image', supported: true },
        'image/heic': { type: 'image', supported: true },
        'image/heif': { type: 'image', supported: true },
        
        // PDF
        'application/pdf': { type: 'pdf', supported: true },
        
        // Text files
        'text/plain': { type: 'text', supported: true },
    };

    return fileTypes[mimetype] || { type: 'unsupported', supported: false };
}

/**
 * Generates flashcards from user notes using Gemini AI
 * @param {string} notes - User input text/notes to generate flashcards from
 * @returns {Promise<Array>} Array of {question, answer} objects
 */
async function generateFlashcards(notes) {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

        const prompt = `
        Create educational flashcards from the following notes. 
        Generate 5-8 flashcards that cover the key concepts, facts, and important details.
        
        Format your response as a JSON array of objects with "question" and "answer" fields.
        Make questions clear and concise. Make answers informative but not too lengthy.
        
        Notes: ${notes}
        
        Example format:
        [
            {"question": "What is...?", "answer": "The answer is..."},
            {"question": "How does...?", "answer": "It works by..."}
        ]
        
        Only return the JSON array, no other text.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        const cleanedText = text.replace(/```json\n?|\n?```/g, '').trim();
        const flashcards = JSON.parse(cleanedText);

        if (!Array.isArray(flashcards)) {
            throw new Error('Invalid response format from AI');
        }

        const validatedCards = flashcards.filter(card => 
            card.question && card.answer && 
            typeof card.question === 'string' && 
            typeof card.answer === 'string'
        );

        return validatedCards;

    } catch (error) {
        console.error('Error generating flashcards:', error);
        return [
            {
                question: "Unable to generate flashcards from AI",
                answer: "Please check your API key and try again. Make sure your notes contain educational content."
            }
        ];
    }
}

/**
 * Generates flashcards from uploaded file (PDF or Image)
 * @param {Buffer} fileBuffer - File buffer
 * @param {string} filename - Original filename
 * @param {string} mimetype - File MIME type
 * @returns {Promise<Array>} Array of {question, answer} objects
 */
async function generateFlashcardsFromFile(fileBuffer, filename, mimetype) {
    try {
        console.log('Processing file:', {
            filename,
            mimetype,
            bufferType: typeof fileBuffer,
            isBuffer: Buffer.isBuffer(fileBuffer),
            bufferLength: fileBuffer?.length
        });

        const fileType = getFileType(filename, mimetype);
        
        if (!fileType.supported) {
            throw new Error(`Unsupported file type: ${mimetype}. Please use PDF, images (JPG, PNG, WebP), or text files.`);
        }

        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

        let prompt = `
        Analyze the content in this file and create educational flashcards from it.
        Generate 5-10 flashcards that cover the key concepts, facts, and important details found in the content.
        
        Format your response as a JSON array of objects with "question" and "answer" fields.
        Make questions clear and concise. Make answers informative but not too lengthy.
        
        Example format:
        [
            {"question": "What is...?", "answer": "The answer is..."},
            {"question": "How does...?", "answer": "It works by..."}
        ]
        
        Only return the JSON array, no other text.
        `;

        let result;

        if (fileType.type === 'pdf') {
            try {
                // Extract text from PDF first
                console.log('Attempting to extract text from PDF...');
                const extractedText = await extractTextFromPDF(fileBuffer);
                
                if (!extractedText || extractedText.trim().length < 50) {
                    throw new Error('PDF appears to be empty or contains insufficient text content.');
                }

                // Use text-only model for PDF content
                prompt = `
                Create educational flashcards from the following PDF content.
                Generate 5-10 flashcards that cover the key concepts, facts, and important details.
                
                Format your response as a JSON array of objects with "question" and "answer" fields.
                Make questions clear and concise. Make answers informative but not too lengthy.
                
                PDF Content: ${extractedText}
                
                Example format:
                [
                    {"question": "What is...?", "answer": "The answer is..."},
                    {"question": "How does...?", "answer": "It works by..."}
                ]
                
                Only return the JSON array, no other text.
                `;

                console.log('Generating flashcards from extracted PDF text...');
                result = await model.generateContent(prompt);
                
            } catch (pdfError) {
                console.error('PDF processing failed:', pdfError.message);
                
                // If PDF text extraction fails, try using Gemini's multimodal capabilities
                console.log('Attempting PDF processing with Gemini multimodal...');
                try {
                    const imagePart = fileToGenerativePart(fileBuffer, mimetype);
                    result = await model.generateContent([
                        "This appears to be a PDF document. Please analyze the visible content and create educational flashcards from it. " + prompt, 
                        imagePart
                    ]);
                } catch (multimodalError) {
                    console.error('Multimodal PDF processing also failed:', multimodalError);
                    throw pdfError; // Throw original PDF error
                }
            }
            
        } else if (fileType.type === 'image') {
            // Use multimodal model for images
            console.log('Processing image with Gemini multimodal...');
            const imagePart = fileToGenerativePart(fileBuffer, mimetype);
            result = await model.generateContent([prompt, imagePart]);
            
        } else if (fileType.type === 'text') {
            // Handle text files
            console.log('Processing text file...');
            const textContent = fileBuffer.toString('utf-8');
            
            if (!textContent || textContent.trim().length < 50) {
                throw new Error('Text file appears to be empty or contains insufficient content.');
            }
            
            prompt = `
            Create educational flashcards from the following text content.
            Generate 5-10 flashcards that cover the key concepts, facts, and important details.
            
            Format your response as a JSON array of objects with "question" and "answer" fields.
            Make questions clear and concise. Make answers informative but not too lengthy.
            
            Text Content: ${textContent}
            
            Example format:
            [
                {"question": "What is...?", "answer": "The answer is..."},
                {"question": "How does...?", "answer": "It works by..."}
            ]
            
            Only return the JSON array, no other text.
            `;

            result = await model.generateContent(prompt);
        }

        const response = await result.response;
        const text = response.text();

        // Parse the JSON response
        const cleanedText = text.replace(/```json\n?|\n?```/g, '').trim();
        const flashcards = JSON.parse(cleanedText);

        if (!Array.isArray(flashcards)) {
            throw new Error('Invalid response format from AI');
        }

        const validatedCards = flashcards.filter(card => 
            card.question && card.answer && 
            typeof card.question === 'string' && 
            typeof card.answer === 'string'
        );

        if (validatedCards.length === 0) {
            throw new Error('No valid flashcards could be generated from this file content.');
        }

        console.log(`Successfully generated ${validatedCards.length} flashcards from ${filename}`);
        return validatedCards;

    } catch (error) {
        console.error('Error generating flashcards from file:', error);
        
        // Return more specific error messages
        if (error.message.includes('Unsupported file type')) {
            return [
                {
                    question: "Unsupported File Type",
                    answer: error.message
                }
            ];
        }
        
        return [
            {
                question: "Unable to generate flashcards from uploaded file",
                answer: `Error processing "${filename}": ${error.message}. Please try uploading a different file or check if the file contains readable educational content.`
            }
        ];
    }
}

/**
 * Generates flashcards from multiple files
 * @param {Array} files - Array of file objects with {buffer, filename, mimetype}
 * @returns {Promise<Array>} Combined array of flashcards from all files
 */
async function generateFlashcardsFromMultipleFiles(files) {
    try {
        const allFlashcards = [];
        const errors = [];
        const processedFiles = [];

        for (const file of files) {
            try {
                console.log(`Processing file: ${file.filename}`);
                const fileFlashcards = await generateFlashcardsFromFile(
                    file.buffer, 
                    file.filename, 
                    file.mimetype
                );
                
                // Only add flashcards that don't indicate errors
                const validFlashcards = fileFlashcards.filter(card => 
                    !card.question.includes("Unable to generate flashcards") &&
                    !card.question.includes("Unsupported File Type")
                );
                
                if (validFlashcards.length > 0) {
                    allFlashcards.push(...validFlashcards);
                    processedFiles.push(file.filename);
                } else {
                    errors.push(`${file.filename}: No valid flashcards generated`);
                }
            } catch (error) {
                errors.push(`${file.filename}: ${error.message}`);
            }
        }

        if (allFlashcards.length === 0) {
            throw new Error(`No flashcards could be generated from any files. Errors: ${errors.join('; ')}`);
        }

        // Remove duplicates based on question similarity
        const uniqueFlashcards = removeDuplicateFlashcards(allFlashcards);

        console.log(`Successfully processed ${processedFiles.length}/${files.length} files, generated ${uniqueFlashcards.length} unique flashcards`);
        return uniqueFlashcards;

    } catch (error) {
        console.error('Error generating flashcards from multiple files:', error);
        return [
            {
                question: "Unable to process uploaded files",
                answer: error.message
            }
        ];
    }
}

/**
 * Remove duplicate flashcards based on question similarity
 * @param {Array} flashcards - Array of flashcard objects
 * @returns {Array} Filtered array without duplicates
 */
function removeDuplicateFlashcards(flashcards) {
    const seen = new Set();
    return flashcards.filter(card => {
        const normalizedQuestion = card.question.toLowerCase().replace(/[^\w\s]/g, '').trim();
        if (seen.has(normalizedQuestion)) {
            return false;
        }
        seen.add(normalizedQuestion);
        return true;
    });
}

/**
 * Generates a brief explanation for a flashcard answer
 * @param {string} answer - The flashcard answer to explain
 * @returns {Promise<string>} Brief explanation (2-3 sentences)
 */
async function explainFlashcardBrief(answer) {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

        const prompt = `
        Provide a brief, simple explanation for the following answer from a flashcard.
        Keep it to 2-3 sentences maximum. Make it clear and easy to understand.
        Focus on the most important aspects or context.
        
        Answer to explain: ${answer}
        
        Please provide only the explanation, no additional formatting or introductory text.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const explanation = response.text().trim();

        return explanation;

    } catch (error) {
        console.error('Error generating brief explanation:', error);
        return "Unable to generate explanation at this time. Please try again later.";
    }
}

/**
 * Generates a detailed explanation for a flashcard answer
 * @param {string} answer - The flashcard answer to explain
 * @returns {Promise<string>} Detailed explanation with examples and context
 */
async function explainFlashcardDetail(answer) {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp"});

        const prompt = `
        Provide a comprehensive, detailed explanation for the following answer from a flashcard.
        Include:
        - Context and background information
        - Examples where relevant
        - Key concepts or principles involved
        - Why this answer is important or how it connects to broader topics
        
        Structure your response clearly with paragraphs or bullet points as appropriate.
        Make it educational and thorough while remaining accessible.
        
        Answer to explain: ${answer}
        
        Please provide only the explanation, no additional formatting headers or introductory text.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const explanation = response.text().trim();

        return explanation;

    } catch (error) {
        console.error('Error generating detailed explanation:', error);
        return "Unable to generate detailed explanation at this time. Please try again later.";
    }
}

module.exports = {
    generateFlashcards,
    generateFlashcardsFromFile,
    generateFlashcardsFromMultipleFiles,
    explainFlashcardBrief,
    explainFlashcardDetail,
    getFileType
};
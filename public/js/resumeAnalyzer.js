// resumeAnalyzer.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pdf = require('pdf-parse');
const { GoogleGenerativeAI } = require('@google/generative-ai'); // keep same SDK usage you already used

// === Gemini setup (replace key here) ===
const GEMINI_API_KEY = 'AIzaSyDy1CggybJYkpNQ_U_HqBe5lyFUTsVjCGo';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// ---- Multer PDF-only uploader (disk storage) ----
const pdfStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const uploadPDF = multer({
  storage: pdfStorage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') cb(null, true);
    else cb(new Error('Only PDF files are allowed for resume analysis'), false);
  }
});

// ---- Router setup ----
const router = express.Router();

router.get('/resume', (req, res) => {
  res.render('resume', { error: null });
});

// Helper: robust JSON extractor / parser
function parseModelJson(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error('No text returned from model');
  }

  let s = rawText.trim();

  // 1) If wrapped in triple backticks (``` or ```json) extract content
  const fencedMatch = s.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fencedMatch && fencedMatch[1]) {
    s = fencedMatch[1].trim();
  }

  // 2) Try JSON.parse directly
  try {
    return JSON.parse(s);
  } catch (e) {
    // continue to next strategies
  }

  // 3) Try to find any balanced { ... } JSON block(s) and parse them.
  // Scan the string to find balanced braces and attempt to parse each candidate.
  const candidates = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') {
      let depth = 0;
      for (let j = i; j < s.length; j++) {
        if (s[j] === '{') depth++;
        else if (s[j] === '}') depth--;
        if (depth === 0) {
          // candidate from i to j (inclusive)
          candidates.push(s.substring(i, j + 1));
          break;
        }
      }
    }
  }

  for (const cand of candidates) {
    try {
      return JSON.parse(cand);
    } catch (e) {
      // keep trying
    }
  }

  // 4) Last resort: take substring from first '{' to last '}' and try parse
  const first = s.indexOf('{');
  const last = s.lastIndexOf('}');
  if (first !== -1 && last !== -1 && last > first) {
    const substr = s.substring(first, last + 1);
    try {
      return JSON.parse(substr);
    } catch (e) {
      // fall through
    }
  }

  // If we reach here, we couldn't extract valid JSON
  throw new Error('Unable to parse JSON from model output');
}

router.post('/analyze', uploadPDF.single('resume'), async (req, res) => {
  try {
    if (!req.file) throw new Error('No file uploaded');

    // Read PDF content
    const dataBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdf(dataBuffer);
    const textContent = pdfData.text || '';

    // Build a strict prompt that asks for raw JSON only (no fences, no commentary)
    const prompt = `
You are a resume analysis system. Analyze the provided resume and return the output strictly in JSON format.
Do NOT include any markdown, code fences, or explanatory text outside the JSON.
The JSON must follow exactly this structure:

{
  "goodPoints": ["point 1", "point 2"],
  "areasToImprove": ["point 1", "point 2"],
  "suggestedChanges": ["point 1", "point 2"],
  "overallStrengthScore": {
    "score": 0,
    "outOf": 10,
    "explanation": "short explanation"
  },
  "opportunities": {
    "roles": ["role 1", "role 2"],
    "industries": ["industry 1", "industry 2"]
  }
}

Always include every field (use empty arrays or sensible defaults if necessary).
Keep list items short (one sentence, no line breaks inside items).

Resume content:
${textContent}
`.trim();

    // Call the model (keeps your previous usage)
    const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const rawText = response.text();

    // DEBUG: uncomment to log the model raw text (careful with sensitive data)
    // console.log('RAW MODEL OUTPUT:', rawText);

    // Robust parse
    let parsed;
    try {
      parsed = parseModelJson(rawText);
    } catch (err) {
      // Attempt small fallback: remove backticks and try one more time
      const cleaned = rawText.replace(/```/g, '').trim();
      try {
        parsed = parseModelJson(cleaned);
      } catch (err2) {
        // Provide a helpful error containing a short preview of the raw output
        const preview = rawText.replace(/\s+/g, ' ').slice(0, 1000); // compact preview
        throw new Error('AI did not return valid JSON. Raw output preview: ' + preview);
      }
    }

    // Normalize structure and types to be safe for EJS
    const normalized = {
      goodPoints: Array.isArray(parsed.goodPoints) ? parsed.goodPoints : [],
      areasToImprove: Array.isArray(parsed.areasToImprove) ? parsed.areasToImprove : [],
      suggestedChanges: Array.isArray(parsed.suggestedChanges) ? parsed.suggestedChanges : [],
      overallStrengthScore: (parsed.overallStrengthScore && typeof parsed.overallStrengthScore === 'object')
        ? {
            score: Number(parsed.overallStrengthScore.score) || 0,
            outOf: Number(parsed.overallStrengthScore.outOf) || 10,
            explanation: String(parsed.overallStrengthScore.explanation || '')
          }
        : { score: 0, outOf: 10, explanation: '' },
      opportunities: (parsed.opportunities && typeof parsed.opportunities === 'object')
        ? {
            roles: Array.isArray(parsed.opportunities.roles) ? parsed.opportunities.roles : [],
            industries: Array.isArray(parsed.opportunities.industries) ? parsed.opportunities.industries : []
          }
        : { roles: [], industries: [] }
    };

    // delete uploaded file after use
    fs.unlinkSync(req.file.path);

    // Pass normalized structured data to result.ejs
    res.render('result', normalized);

  } catch (error) {
    console.error('Error in /analyze:', error);
    // If AI output preview included, the error message will contain a small snippet already
    res.status(500).render('resume', { error: error.message });
  }
});

module.exports = router;

const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize the AI with your API key
const genAI = new GoogleGenerativeAI("AIzaSyBnEg7TLEViQdsZz7lukqfDoaPlAG4j2w8");

async function askGemini(data) {
    let prompt = `I want to learn ${data}. Generate me a roadmap in a specific format. Split it into sections with estimated time it would take to complete them(in weeks). For each section:
1. List out subtopics (max 6, divide in that manner)
2. For each subtopic include:
   - Learning resources (links to tutorials, documentation, videos)
   - Practice exercises (coding exercises from platforms like LeetCode, HackerRank, Project Euler, Exercism, or similar platforms)
Also provide free courses/resources links at the top of the response.

*Generate the data in the form of a JSON with this structure:
{
  "free_courses": [{"title": string, "link": string}],
  "roadmap": [{
    "section": string,
    "estimatedTime": number,
    "subtopics": [{
      "title": string,
      "resources": [string],
      "exercises": [{
        "description": string,
        "platform": string,
        "link": string
      }]
    }]
  }]
}*`;

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // ✅ latest model
        const result = await model.generateContent(prompt);

        const response = result.response.text();
        console.log("Generated Response:", response); // ✅ Debugging output

        // First, try parsing the whole response as JSON
        try {
            const respObj = JSON.parse(response);
            console.log("Parsed JSON directly:", respObj);
            return respObj;
        } catch (jsonError) {
            console.warn("Direct JSON parse failed. Trying block extraction...");
            // Try extracting JSON from code block
            const match = response.match(/```json([\s\S]*?)```/);
            if (match) {
                try {
                    const respObj = JSON.parse(match[1].trim());
                    console.log("Parsed JSON from block:", respObj);
                    return respObj;
                } catch (blockError) {
                    console.error("Failed to parse JSON block:", blockError);
                    return null;
                }
            } else {
                console.error("JSON block not found in response.");
                return null;
            }
        }
    } catch (error) {
        console.error("Error generating roadmap:", error);
        return null;
    }
}

module.exports = askGemini;

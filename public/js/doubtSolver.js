const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize the Gemini AI with your API key
const genAI = new GoogleGenerativeAI("AIzaSyA9oq0THZWEwMkm9WQ2PElmA4sYZ-775AA");

async function doubtSolver(data) {
  let prompt = `Answer the following question in about 150 words or less if appropriate. Be precise, accurate, and start directly with the answer without greetings or introductions. 

If the answer involves code, format the code properly using markdown-style code blocks so it can be easily copied and used. Provide only the necessary code without extra explanation unless required.

Ensure the explanation, if any, is simple, clear, and directly relevant to the question.

Question: ${data}`;



    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // ✅ use Gemini
        const result = await model.generateContent(prompt);

        const response = result.response.text();
        console.log("Generated Response:", response);

        return response.trim(); // ✅ return clean response
    } catch (error) {
        console.error("Error generating doubt solver response:", error);
        return "Sorry, something went wrong while processing your question.";
    }
}

module.exports = doubtSolver;

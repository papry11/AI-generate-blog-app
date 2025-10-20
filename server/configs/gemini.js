// ✅ 1. Import correct package
import { GoogleGenerativeAI } from "@google/generative-ai";

// ✅ 2. Initialize Gemini client
const ai = new GoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY, // তোমার .env ফাইলে রাখো
});

// ✅ 3. Main function
async function main(prompt) {
  try {
    const model = ai.getGenerativeModel({ model: "gemini-2.0-flash" });

    // ✅ 4. Correct request format
    const response = await model.generateContent(prompt);

    // ✅ 5. Return model response text
    return response.response.text();
  } catch (error) {
    console.error("❌ Gemini API Error:", error.message);
    throw error;
  }
}

// ✅ 6. Export function for use in routes
export default main;

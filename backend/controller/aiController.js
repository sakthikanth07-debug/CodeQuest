
import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

const aiChat = async (req, res) => {
    try {
        const { message } = req.body;

        // Validate user message
        if (!message || typeof message !== "string" || message.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "Please enter a message."
            });
        }

        // Send message to Gemini
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: message.trim()
        });

        // Clean Gemini response
        const cleanResponse = sanitizeOutput(response.text || "");

        if (!cleanResponse) {
            return res.status(500).json({
                success: false,
                message: "Gemini returned an empty response."
            });
        }

        return res.status(200).json({
            success: true,
            reply: cleanResponse
        });

    } catch (error) {
    console.error("AI Chat Error:", error);

    return res.status(500).json({
        success: false,
        message: error.message || "Unable to generate AI response."
    });
}
};

export { aiChat };


import axios from "axios";

const API_URL = "http://localhost:5000/api/ai";

export const sendAIMessage = async (message) => {
    try {
        const response = await axios.post(
            `${API_URL}/chat`,
            { message },
            {
                withCredentials: true
            }
        );

        return response.data;
    } catch (error) {
        console.error("AI API Error:", error);

        throw new Error(
            error.response?.data?.message || "Unable to connect to AI",
            { cause: error }
        );
    }
};


import { useState } from "react";
import { sendAIMessage } from "../services/aiApi";

function AIChat() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([
        {
            role: "ai",
            text: "Hello! I'm your CodeQuest AI assistant. Ask me anything about programming, DSA, or coding."
        }
    ]);
    const [loading, setLoading] = useState(false);

    const handleSend = async (e) => {
        e.preventDefault();

        if (!message.trim() || loading) return;

        const userMessage = message.trim();

        setMessages((prev) => [
            ...prev,
            { role: "user", text: userMessage }
        ]);

        setMessage("");
        setLoading(true);

        try {
            const response = await sendAIMessage(userMessage);

            setMessages((prev) => [
                ...prev,
                {
                    role: "ai",
                    text: response.reply
                }
            ]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                {
                    role: "ai",
                    text: error.message || "Something went wrong. Please try again."
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-1 min-h-screen bg-slate-950 text-white p-4 md:p-8">

            <div className="max-w-4xl mx-auto">

                <div className="mb-6">
                    <h1 className="text-3xl font-bold">
                        CodeQuest AI Assistant
                    </h1>

                    <p className="text-slate-400 mt-2">
                        Your personal assistant for programming and problem solving.
                    </p>
                </div>

                <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden">

                    <div className="h-[60vh] overflow-y-auto p-5 space-y-5">

                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`flex ${
                                    msg.role === "user"
                                        ? "justify-end"
                                        : "justify-start"
                                }`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                                        msg.role === "user"
                                            ? "bg-blue-600 text-white"
                                            : "bg-slate-800 text-slate-100"
                                    }`}
                                >
                                    <p className="text-xs font-semibold mb-2 opacity-70">
                                        {msg.role === "user" ? "You" : "CodeQuest AI"}
                                    </p>

                                    <p className="whitespace-pre-wrap text-sm leading-6">
                                        {msg.text}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="text-sm text-slate-400">
                                CodeQuest AI is thinking...
                            </div>
                        )}

                    </div>

                    <form
                        onSubmit={handleSend}
                        className="border-t border-slate-700 p-4 flex gap-3"
                    >
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend(e);
                                }
                            }}
                            placeholder="Ask your coding question..."
                            rows={2}
                            className="flex-1 resize-none rounded-xl bg-slate-800 border border-slate-700 p-3 text-white outline-none focus:border-blue-500"
                        />

                        <button
                            type="submit"
                            disabled={loading || !message.trim()}
                            className="px-6 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                        >
                            {loading ? "Sending..." : "Send"}
                        </button>
                    </form>

                </div>

                <p className="text-xs text-slate-500 text-center mt-4">
                    AI-generated answers may contain mistakes. Verify important code before using it.
                </p>

            </div>

        </div>
    );
}

export default AIChat;

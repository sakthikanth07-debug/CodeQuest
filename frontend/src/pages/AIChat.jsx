import { useEffect, useRef, useState } from "react";
import {
    Sparkles,
    Send,
    Bot,
    User,
    Trash2,
    Copy,
    Check,
    Loader2,
    Terminal
} from "lucide-react";
import { sendAIMessage } from "../services/aiApi";

const INITIAL_MESSAGE = {
    role: "ai",
    text: "Hello! I'm your CodeQuest AI assistant. Ask me anything about programming, DSA, or coding."
};

const SUGGESTED_PROMPTS = [
    "Explain Two Sum in O(n) time complexity",
    "When should I use a Stack vs Queue?",
    "Give me a clean sliding window template"
];

function AIChat() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([INITIAL_MESSAGE]);
    const [loading, setLoading] = useState(false);
    const [copiedIndex, setCopiedIndex] = useState(null);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    const sendText = async (textToSend) => {
        const userMessage = textToSend.trim();
        if (!userMessage || loading) return;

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

    const handleSend = async (e) => {
        e.preventDefault();
        await sendText(message);
    };

    const handleCopy = async (text, index) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedIndex(index);
            setTimeout(() => setCopiedIndex(null), 1800);
        } catch {
            // Clipboard unavailable
        }
    };

    const handleClear = () => {
        if (loading) return;
        setMessages([]);
    };

    return (
        <div className="mx-auto max-w-5xl space-y-4">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Powered by Gemini AI</span>
                    </div>
                    <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                        CodeQuest AI Assistant
                    </h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Your personal assistant for programming and problem solving.
                    </p>
                </div>

                {messages.length > 0 && (
                    <button
                        type="button"
                        onClick={handleClear}
                        disabled={loading}
                        className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:border-rose-500/40 hover:text-rose-300 transition-colors disabled:opacity-50 sm:self-auto"
                    >
                        <Trash2 className="h-3.5 w-3.5" />
                        Clear Chat
                    </button>
                )}
            </div>

            {/* Chat Surface */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0b1120]/95 shadow-2xl h-[calc(100vh-16rem)] min-h-[480px]">
                {/* Messages Viewport */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
                    {messages.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center text-center px-4">
                            <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/30 bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-violet-300 shadow-lg shadow-violet-500/10">
                                <Terminal className="h-8 w-8" />
                            </div>
                            <h2 className="text-lg font-bold text-white">
                                Start a New Coding Conversation
                            </h2>
                            <p className="mt-1.5 max-w-md text-sm text-slate-400">
                                Ask for algorithm explanations, complexity analysis, debugging help, or interview prep tips.
                            </p>

                            <div className="mt-6 flex flex-wrap justify-center gap-2 max-w-xl">
                                {SUGGESTED_PROMPTS.map((prompt) => (
                                    <button
                                        key={prompt}
                                        type="button"
                                        onClick={() => sendText(prompt)}
                                        className="rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-blue-500/40 hover:bg-slate-800 hover:text-white transition-all"
                                    >
                                        {prompt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <>
                            {messages.map((msg, index) => {
                                const isUser = msg.role === "user";
                                return (
                                    <div
                                        key={index}
                                        className={`flex items-start gap-3 ${
                                            isUser ? "flex-row-reverse" : "flex-row"
                                        }`}
                                    >
                                        <div
                                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                                                isUser
                                                    ? "border-blue-500/40 bg-blue-600 text-white"
                                                    : "border-violet-500/30 bg-violet-500/15 text-violet-300"
                                            }`}
                                        >
                                            {isUser ? (
                                                <User className="h-4 w-4" />
                                            ) : (
                                                <Bot className="h-4 w-4" />
                                            )}
                                        </div>

                                        <div
                                            className={`group relative max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 shadow-md ${
                                                isUser
                                                    ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white"
                                                    : "border border-slate-800 bg-slate-900/95 text-slate-100"
                                            }`}
                                        >
                                            <div className="mb-1.5 flex items-center justify-between gap-4">
                                                <p className="text-[11px] font-semibold uppercase tracking-wider opacity-75">
                                                    {isUser ? "You" : "CodeQuest AI"}
                                                </p>

                                                {!isUser && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleCopy(msg.text, index)}
                                                        aria-label="Copy AI response"
                                                        className="rounded-md p-1 text-slate-400 opacity-70 hover:bg-slate-800 hover:text-white hover:opacity-100 transition"
                                                    >
                                                        {copiedIndex === index ? (
                                                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                                                        ) : (
                                                            <Copy className="h-3.5 w-3.5" />
                                                        )}
                                                    </button>
                                                )}
                                            </div>

                                            <p className="whitespace-pre-wrap text-sm leading-6 break-words">
                                                {msg.text}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}

                            {messages.length === 1 && !loading && (
                                <div className="flex flex-wrap gap-2 pl-11">
                                    {SUGGESTED_PROMPTS.map((prompt) => (
                                        <button
                                            key={prompt}
                                            type="button"
                                            onClick={() => sendText(prompt)}
                                            className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-blue-500/40 hover:bg-slate-800 hover:text-white transition-all"
                                        >
                                            {prompt}
                                        </button>
                                    ))}
                                </div>
                            )}

                            {loading && (
                                <div className="flex items-start gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                                        <Bot className="h-4 w-4" />
                                    </div>
                                    <div className="flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/95 px-4 py-3 text-sm text-slate-300">
                                        <Loader2 className="h-4 w-4 animate-spin text-violet-400" />
                                        <span>CodeQuest AI is thinking...</span>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Bar */}
                <form
                    onSubmit={handleSend}
                    className="border-t border-slate-800/90 bg-slate-950/80 p-3 sm:p-4"
                >
                    <div className="flex items-end gap-2.5">
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend(e);
                                }
                            }}
                            placeholder="Ask your coding question... (Press Enter to send, Shift+Enter for new line)"
                            aria-label="Message CodeQuest AI"
                            rows={2}
                            className="flex-1 resize-none rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                        />

                        <button
                            type="submit"
                            disabled={loading || !message.trim()}
                            className="inline-flex h-[54px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:from-blue-500 hover:to-violet-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {loading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Send className="h-4 w-4" />
                            )}
                            <span className="hidden sm:inline">
                                {loading ? "Sending..." : "Send"}
                            </span>
                        </button>
                    </div>
                </form>
            </div>

            <p className="text-xs text-slate-500 text-center">
                AI-generated answers may contain mistakes. Verify important code before using it.
            </p>
        </div>
    );
}

export default AIChat;

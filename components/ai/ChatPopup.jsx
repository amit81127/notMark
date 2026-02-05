
"use client";

import { useState, useRef, useEffect } from "react";
import ChatInput from "./ChatInput";
import { MessageSquare, X } from "lucide-react";

export default function ChatPopup({ onClose }) {
    const [messages, setMessages] = useState([
        { role: "bot", text: "Hi! I'm your NoteMark AI assistant. How can I help you today?" }
    ]);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    async function sendMessage(text) {
        setMessages((prev) => [...prev, { role: "user", text }]);

        try {
            const res = await fetch("/api/ai/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: text }),
            });

            const data = await res.json();

            setMessages((prev) => [
                ...prev,
                { role: "bot", text: data.reply },
            ]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                { role: "bot", text: "Sorry, I encountered an error. Please try again." },
            ]);
        }
    }

    return (
        <div className="fixed right-6 bottom-24 w-80 md:w-96 h-[500px] bg-white dark:bg-zinc-900 border dark:border-zinc-700 rounded-xl shadow-2xl z-50 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
            <div className="p-4 bg-indigo-600 text-white flex justify-between items-center shadow-md">
                <div className="flex items-center gap-2">
                    <MessageSquare size={18} />
                    <span className="font-semibold">AI Assistant</span>
                </div>
                <button onClick={onClose} className="hover:bg-indigo-700 p-1 rounded transition">
                    <X size={18} />
                </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50 dark:bg-zinc-900">
                {messages.map((msg, i) => (
                    <div
                        key={i}
                        className={`p-3 rounded-lg max-w-[85%] text-sm leading-relaxed shadow-sm ${msg.role === "user"
                                ? "bg-indigo-600 text-white ml-auto rounded-br-none"
                                : "bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 border dark:border-zinc-700 rounded-bl-none"
                            }`}
                    >
                        {msg.text}
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <ChatInput onSend={sendMessage} />
        </div>
    );
}

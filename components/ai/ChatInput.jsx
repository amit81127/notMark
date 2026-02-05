
"use client";

import { useState } from "react";

export default function ChatInput({ onSend }) {
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        if (!text.trim() || loading) return;

        setLoading(true);
        await onSend(text);
        setText("");
        setLoading(false);
    }

    return (
        <form onSubmit={handleSubmit} className="p-3 border-t dark:border-zinc-700 flex gap-2">
            <input
                className="flex-1 border dark:border-zinc-700 rounded-lg px-3 py-2 bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Ask something..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                disabled={loading}
            />
            <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 rounded-lg disabled:opacity-50 transition"
                disabled={loading}
            >
                {loading ? '...' : 'Send'}
            </button>
        </form>
    );
}

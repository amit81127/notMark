
"use client";

import { Star, Trash2 } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function NoteCard({ note }) {
    const [isFavorite, setIsFavorite] = useState(note.isFavorite);

    const toggleFavorite = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`/api/notes/${note._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ isFavorite: !isFavorite })
            });

            if (res.ok) {
                setIsFavorite(!isFavorite);
            }
        } catch (error) {
            console.error("Failed to toggle favorite", error);
        }
    };

    return (
        <Link href={`/notes/${note._id}`} className="block h-full">
            <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 hover:shadow-md transition duration-200 flex flex-col h-full group relative">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition flex-1 pr-2">{note.title}</h3>
                    <button
                        onClick={toggleFavorite}
                        className={`p-1 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-700 transition ${isFavorite ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400 dark:text-gray-500'}`}
                    >
                        <Star size={20} fill={isFavorite ? "currentColor" : "none"} />
                    </button>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 text-sm flex-grow whitespace-pre-line">
                    {note.content}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                    {note.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-zinc-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                            #{tag}
                        </span>
                    ))}
                </div>
            </div>
        </Link>
    );
}

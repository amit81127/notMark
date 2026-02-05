
"use client";

import { Star, Link as LinkIcon, Trash2 } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function BookmarkCard({ bookmark }) {
    const [isFavorite, setIsFavorite] = useState(bookmark.isFavorite);

    const toggleFavorite = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`/api/bookmarks/${bookmark._id}`, {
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
        <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 hover:shadow-md transition duration-200 flex flex-col h-full group relative">
            <div className="flex justify-between items-start mb-2">
                <div className="flex-1 pr-2 overflow-hidden">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                        <a href={bookmark.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                            {bookmark.title}
                        </a>
                    </h3>
                    <a href={bookmark.url} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-400 hover:underline line-clamp-1 flex items-center gap-1 mt-1">
                        <LinkIcon size={12} />
                        {bookmark.url}
                    </a>
                </div>

                <div className="flex gap-1">
                    <button
                        onClick={toggleFavorite}
                        className={`p-1 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-700 transition ${isFavorite ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400 dark:text-gray-500'}`}
                    >
                        <Star size={20} fill={isFavorite ? "currentColor" : "none"} />
                    </button>
                    {/* Add Delete logic later or link to detail view? For now just favorite is requested */}
                    <Link href={`/bookmarks/${bookmark._id}`} className="p-1 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition">
                        <Trash2 size={20} />
                    </Link>
                </div>
            </div>

            <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2 text-sm flex-grow">
                {bookmark.description || 'No description'}
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
                {bookmark.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-zinc-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                        #{tag}
                    </span>
                ))}
            </div>
        </div>
    );
}

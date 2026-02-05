
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/context/ThemeContext';
import { useState } from 'react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-zinc-800 fixed w-full z-20 top-0 start-0 transition-colors">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <Image src="/logo.png" width={32} height={32} alt="NoteMark Logo" className="w-8 h-8 rounded-full" />
                    <span className="self-center text-2xl font-bold whitespace-nowrap text-indigo-600 dark:text-indigo-400">Notemark</span>
                </Link>

                <div className="flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-500 dark:text-gray-300 mr-2 md:mr-0"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        type="button"
                        className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-zinc-800 dark:focus:ring-zinc-600"
                        aria-controls="navbar-default"
                        aria-expanded={isOpen}
                    >
                        <span className="sr-only">Open main menu</span>
                        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
                        </svg>
                    </button>
                </div>

                <div className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto md:order-1`} id="navbar-default">
                    <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-transparent dark:bg-zinc-800 md:dark:bg-transparent dark:border-zinc-700">
                        <li>
                            <Link href="/" className="block py-2 px-3 text-black font-bold rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-indigo-600 md:p-0 dark:text-white md:dark:hover:text-indigo-500 dark:hover:bg-zinc-700 dark:hover:text-white md:dark:hover:bg-transparent">
                                Home
                            </Link>
                        </li>
                        {user ? (
                            <>
                                <li>
                                    <Link href="/notes" className="block py-2 px-3 text-black font-bold rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-indigo-600 md:p-0 dark:text-white md:dark:hover:text-indigo-500 dark:hover:bg-zinc-700 dark:hover:text-white md:dark:hover:bg-transparent">
                                        Notes
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/bookmarks" className="block py-2 px-3 text-black font-bold rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-indigo-600 md:p-0 dark:text-white md:dark:hover:text-indigo-500 dark:hover:bg-zinc-700 dark:hover:text-white md:dark:hover:bg-transparent">
                                        Bookmarks
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/favorites" className="block py-2 px-3 text-black font-bold rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-indigo-600 md:p-0 dark:text-white md:dark:hover:text-indigo-500 dark:hover:bg-zinc-700 dark:hover:text-white md:dark:hover:bg-transparent">
                                        Favorites
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/trash" className="block py-2 px-3 text-black font-bold rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-indigo-600 md:p-0 dark:text-white md:dark:hover:text-indigo-500 dark:hover:bg-zinc-700 dark:hover:text-white md:dark:hover:bg-transparent">
                                        Trash
                                    </Link>
                                </li>
                                <li>
                                    <button onClick={logout} className="block py-2 px-3 text-red-600 font-bold rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-red-700 md:p-0 dark:text-red-500 dark:hover:bg-zinc-700 dark:hover:text-red-400 md:dark:hover:bg-transparent">
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    <Link href="/auth/login" className="block py-2 px-3 text-black font-bold rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-indigo-600 md:p-0 dark:text-white md:dark:hover:text-indigo-500 dark:hover:bg-zinc-700 dark:hover:text-white md:dark:hover:bg-transparent">
                                        Login
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/auth/register" className="block py-2 px-3 text-white bg-indigo-600 rounded md:bg-transparent md:text-indigo-600 md:p-0 dark:text-white md:dark:text-indigo-500">
                                        Register
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-zinc-900 border-t border-gray-200 dark:border-zinc-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                                NoteMark
                            </span>
                        </Link>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                            The ultimate digital brain for developers. Capture ideas, manage bookmarks, and organize your life with AI-powered tools.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink href="#" icon={<Twitter size={20} />} />
                            <SocialLink href="#" icon={<Github size={20} />} />
                            <SocialLink href="#" icon={<Linkedin size={20} />} />
                        </div>
                    </div>

                    {/* Product */}
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Product</h3>
                        <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link href="/features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Features</Link></li>
                            <li><Link href="/pricing" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Pricing</Link></li>
                            <li><Link href="/changelog" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Changelog</Link></li>
                            <li><Link href="/docs" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Documentation</Link></li>
                            <li><Link href="/notes" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Try Demo</Link></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Resources</h3>
                        <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link href="/blog" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Blog</Link></li>
                            <li><Link href="/community" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Community</Link></li>
                            <li><Link href="/help" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Help Center</Link></li>
                            <li><Link href="/status" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">System Status</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Legal</h3>
                        <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link href="/privacy" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Terms of Service</Link></li>
                            <li><Link href="/cookies" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Cookie Policy</Link></li>
                            <li><Link href="/security" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Security</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                        © {new Date().getFullYear()} NoteMark. All rights reserved.
                    </p>
                    <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-500">
                        <span>Made with</span>
                        <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" />
                        <span>by Amit Kumar</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-gray-100 dark:bg-zinc-800 rounded-full text-gray-600 dark:text-gray-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
            {icon}
        </a>
    );
}

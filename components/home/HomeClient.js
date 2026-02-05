
"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import ThreeHero from '@/components/home/ThreeHero';
import { ArrowRight, Check, Zap, Shield, Search, Layout, Star, Quote } from 'lucide-react';
import Footer from '@/components/common/Footer';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function HomeClient() {
  return (
    <div className="flex flex-col gap-24 pb-10">
      
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[calc(100vh-120px)] flex flex-col justify-center rounded-3xl overflow-hidden shadow-2xl bg-zinc-900 border border-zinc-800">
        <ThreeHero />
        
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium backdrop-blur-md"
          >
            ✨ The Smartest Way to Manage Knowledge
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
          >
            Organize Your Thoughts, <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400">
              Simplify Your Life.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl font-light leading-relaxed"
          >
            Notemark is the ultimate digital brain for developers. Capture notes, bookmark resources, and leverage AI to recall anything instantly.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link 
              href="/notes" 
              className="flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-full shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition transform hover:-translate-y-1"
            >
              Get Started Free <ArrowRight size={20} />
            </Link>
            <Link 
              href="/auth/register" 
              className="px-8 py-4 bg-zinc-800/80 backdrop-blur-sm text-white text-lg font-semibold rounded-full border border-zinc-700 hover:bg-zinc-800 transition transform hover:-translate-y-1"
            >
              View Demo
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: TRUST MARKERS */}
      <section className="text-center">
        <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-8">
          Trusted by developers building the future
        </p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Simple Text Logos for Placeholder */}
            {['Next.js', 'Vercel', 'Stripe', 'TailwindCSS', 'OpenAI'].map((brand, i) => (
              <span key={i} className="text-xl md:text-2xl font-bold text-gray-400 dark:text-gray-600 cursor-default">{brand}</span>
            ))}
        </div>
      </section>

      {/* SECTION 3: FEATURES GRID */}
      <section>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Everything you need</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Powerful tools to keep your workflow uninterrupted and your mind clear.
          </p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { 
              icon: <Layout className="text-blue-500" size={32} />, 
              title: "Structured Notes", 
              desc: "Markdown support, rich text formatting, and code blocks for technical notes." 
            },
            { 
              icon: <Zap className="text-yellow-500" size={32} />, 
              title: "AI-Powered", 
              desc: "Ask our AI assistant to summarize notes, find links, or generate ideas instantly." 
            },
            { 
              icon: <Shield className="text-green-500" size={32} />, 
              title: "Secure & Private", 
              desc: "Your data is encrypted. We prioritize privacy and security above everything else." 
            },
            { 
              icon: <Search className="text-purple-500" size={32} />, 
              title: "Instant Search", 
              desc: "Find any note, bookmark, or idea in milliseconds with our fuzzy search engine." 
            },
             { 
              icon: <Star className="text-orange-500" size={32} />, 
              title: "Smart Bookmarks", 
              desc: "Save URLs with one click. Auto-fetch titles, descriptions, and preview images." 
            },
            { 
              icon: <Quote className="text-indigo-500" size={32} />, 
              title: "Daily Quotes", 
              desc: "Get inspired every day with a curated selection of wisdom on your dashboard." 
            }
          ].map((feature, idx) => (
             <motion.div
                key={idx}
                variants={fadeInUp}
                className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 hover:shadow-xl hover:border-indigo-500/30 transition-all duration-300 group"
             >
                <div className="w-14 h-14 bg-gray-50 dark:bg-zinc-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
             </motion.div>
          ))}
        </motion.div>
      </section>

      {/* SECTION 4: DEEP DIVE (Alternating) */}
      <section className="space-y-24 py-10">
        {/* Feature Block 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative">
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 blur-[80px] opacity-20 rounded-full"></div>
             <div className="relative bg-zinc-900 p-6 rounded-2xl border border-zinc-700 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 text-sm font-mono text-gray-300">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <p><span className="text-purple-400">const</span> <span className="text-blue-400">idea</span> = <span className="text-green-400">"Build NoteMark"</span>;</p>
                <p className="mt-2"><span className="text-gray-500">// TODO: Revolutionize note taking</span></p>
                <p><span className="text-yellow-400">initProject</span>(idea);</p>
                <div className="mt-4 p-3 bg-zinc-800 rounded border border-zinc-700">
                   <p className="text-xs text-gray-400">AI Assistant</p>
                   <p>Great start! Would you like me to generate a project structure for you?</p>
                </div>
             </div>
          </div>
          <div className="order-1 md:order-2">
            <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Designed for Code & Chaos</h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Stop switching context. NoteMark treats code snippets as first-class citizens with built-in syntax highlighting for over 100 languages.
            </p>
            <ul className="space-y-4">
              {['Syntax Highlighting', 'One-click Copy', 'Dark Mode Default'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/20 text-green-600 dark:text-green-400 flex items-center justify-center text-xs">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Feature Block 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
           <div>
            <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">The Internet, Curated by You</h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Don't let good articles get lost in your browser tabs. Save them to NoteMark with a single click and organize them with meaningful tags.
            </p>
            <Link href="/bookmarks" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center gap-2">
              Explore Bookmarking <ArrowRight size={16} />
            </Link>
          </div>
          <div className="relative">
             <div className="absolute inset-0 bg-gradient-to-bl from-indigo-500 to-pink-500 blur-[80px] opacity-20 rounded-full"></div>
             <div className="relative grid grid-cols-2 gap-4">
                 <div className="p-4 bg-white dark:bg-zinc-800 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-700 animate-pulse-slow">
                    <div className="h-20 bg-gray-200 dark:bg-zinc-700 rounded-lg mb-3"></div>
                    <div className="h-4 bg-gray-200 dark:bg-zinc-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 dark:bg-zinc-700 rounded w-1/2"></div>
                 </div>
                 <div className="p-4 bg-white dark:bg-zinc-800 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-700 translate-y-8">
                    <div className="h-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg mb-3"></div>
                    <div className="h-4 bg-gray-200 dark:bg-zinc-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 dark:bg-zinc-700 rounded w-1/2"></div>
                 </div>
             </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="relative py-20 px-6 md:px-12 rounded-3xl overflow-hidden bg-indigo-600 text-white text-center shadow-2xl">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-500 rounded-full blur-[80px] opacity-40"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500 rounded-full blur-[80px] opacity-40"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to upgrade your workflow?</h2>
          <p className="text-xl text-indigo-100 mb-10">
            Join thousands of developers using NoteMark to document their journey.
            Start for free, no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link 
              href="/auth/register" 
              className="px-8 py-4 bg-white text-indigo-600 text-lg font-bold rounded-full shadow-xl hover:bg-gray-50 transition transform hover:-translate-y-1"
            >
              Start using NoteMark
            </Link>
             <Link 
              href="/pricing" 
              className="px-8 py-4 bg-indigo-700/50 backdrop-blur text-white text-lg font-medium rounded-full border border-indigo-400 hover:bg-indigo-700 transition"
            >
              See Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <div className="-mx-4 md:-mx-0">
          <Footer />
      </div>

    </div>
  );
}


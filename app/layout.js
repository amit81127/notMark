
import { ThemeProvider } from '@/context/ThemeContext';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/common/Navbar";
import FloatingBot from "@/components/ai/FloatingBot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata = {
  title: {
    default: "NoteMark – Notes & Bookmark Manager",
    template: "%s | NoteMark",
  },
  description:
    "NoteMark is a modern Next.js application to manage personal notes and bookmarks with tags, search, favorites, and authentication.",
  keywords: [
    "NoteMark",
    "notes manager",
    "bookmark manager",
    "Next.js project",
    "full stack Next.js",
    "notes app",
    "developer tools",
  ],
  authors: [{ name: "Amit Kumar" }],
  creator: "Amit Kumar",
  metadataBase: new URL("https://notemark.vercel.app"),

  openGraph: {
    title: "NoteMark – Notes & Bookmark Manager",
    description:
      "Organize your notes and bookmarks efficiently with tags, search, and favorites.",
    url: "https://notemark.vercel.app",
    siteName: "NoteMark",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NoteMark App Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "NoteMark – Notes & Bookmark Manager",
    description:
      "A modern Next.js app to manage notes and bookmarks efficiently.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900 dark:bg-zinc-900 dark:text-zinc-100 transition-colors duration-300`}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <AuthProvider>
            <Navbar />
            <main className="pt-24 min-h-screen px-4 max-w-7xl mx-auto">
              {children}
            </main>
            <FloatingBot />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
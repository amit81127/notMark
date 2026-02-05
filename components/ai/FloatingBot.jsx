
"use client";

import { useState, useRef, useEffect } from "react";
import ChatPopup from "./ChatPopup";
import { Bot } from "lucide-react";

export default function FloatingBot() {
    const [open, setOpen] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 }); // Use relative or fixed via CSS initially to avoid hydration mismatch
    const [isClient, setIsClient] = useState(false);

    // Set initial position only on client to avoid mismatch
    useEffect(() => {
        setIsClient(true);
        setPosition({ x: window.innerWidth - 80, y: window.innerHeight - 80 });
    }, []);

    const buttonRef = useRef(null);
    const isDragging = useRef(false);
    const dragStart = useRef({ x: 0, y: 0 });
    const initialPos = useRef({ x: 0, y: 0 });

    function handleMouseDown(e) {
        if (e.button !== 0) return; // Only left click
        isDragging.current = false;
        dragStart.current = { x: e.clientX, y: e.clientY };
        initialPos.current = { ...position };

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
    }

    function handleMouseMove(e) {
        const dx = e.clientX - dragStart.current.x;
        const dy = e.clientY - dragStart.current.y;

        // Minimum movement threshold to consider it a drag
        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
            isDragging.current = true;
            setPosition({
                x: initialPos.current.x + dx,
                y: initialPos.current.y + dy,
            });
        }
    }

    function handleMouseUp() {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
    }

    function handleClick() {
        if (!isDragging.current) {
            setOpen(!open);
        }
    }

    if (!isClient) return null; // Avoid hydration mismatch

    return (
        <>
            <div
                ref={buttonRef}
                onMouseDown={handleMouseDown}
                onClick={handleClick}
                className="fixed z-50 w-14 h-14 bg-indigo-600 hover:bg-indigo-700 rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer transition-colors active:scale-95 touch-none"
                style={{ left: position.x, top: position.y }}
                title="Chat with AI"
            >
                <Bot size={28} />
            </div>

            {open && <ChatPopup onClose={() => setOpen(false)} />}
        </>
    );
}

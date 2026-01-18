"use client";

import { motion } from "framer-motion";

/**
 * HwatuDecorations Component
 * Floating Hwatu-themed SVG shapes in the background
 * Very low opacity to avoid distraction
 */
export default function HwatuDecorations() {
    // Generate random positions and animation delays
    const decorations = [
        { type: "maple", x: "10%", y: "20%", delay: 0, duration: 8 },
        { type: "peony", x: "85%", y: "15%", delay: 2, duration: 10 },
        { type: "umbrella", x: "20%", y: "70%", delay: 1, duration: 12 },
        { type: "maple", x: "75%", y: "60%", delay: 3, duration: 9 },
        { type: "peony", x: "50%", y: "40%", delay: 1.5, duration: 11 },
        { type: "umbrella", x: "90%", y: "80%", delay: 2.5, duration: 10 },
    ];

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" style={{ opacity: 0.08 }}>
            {decorations.map((dec, i) => (
                <motion.div
                    key={i}
                    className="absolute"
                    style={{
                        left: dec.x,
                        top: dec.y,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        x: [0, 10, -10, 0],
                        rotate: [0, 5, -5, 0],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: dec.duration,
                        repeat: Infinity,
                        delay: dec.delay,
                        ease: "easeInOut",
                    }}
                >
                    {dec.type === "maple" && <MapleLeaf />}
                    {dec.type === "peony" && <Peony />}
                    {dec.type === "umbrella" && <RainMan />}
                </motion.div>
            ))}
        </div>
    );
}

// Maple Leaf SVG
function MapleLeaf() {
    return (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <path
                d="M30 5 L35 20 L45 15 L38 28 L52 30 L38 32 L45 45 L35 40 L30 55 L25 40 L15 45 L22 32 L8 30 L22 28 L15 15 L25 20 Z"
                fill="#D32F2F"
                opacity="0.8"
            />
        </svg>
    );
}

// Peony Flower SVG
function Peony() {
    return (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            {/* Petals */}
            <circle cx="30" cy="20" r="8" fill="#FF1744" opacity="0.7" />
            <circle cx="20" cy="30" r="8" fill="#FF1744" opacity="0.7" />
            <circle cx="40" cy="30" r="8" fill="#FF1744" opacity="0.7" />
            <circle cx="30" cy="40" r="8" fill="#FF1744" opacity="0.7" />
            {/* Center */}
            <circle cx="30" cy="30" r="6" fill="#FFD700" opacity="0.9" />
        </svg>
    );
}

// Rain Man (Umbrella) SVG
function RainMan() {
    return (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            {/* Umbrella top */}
            <path
                d="M30 15 Q20 20 15 30 L20 30 Q25 22 30 20 Q35 22 40 30 L45 30 Q40 20 30 15 Z"
                fill="#1976D2"
                opacity="0.8"
            />
            {/* Handle */}
            <rect x="29" y="30" width="2" height="20" fill="#757575" opacity="0.8" />
            <path d="M29 50 Q25 52 25 55" stroke="#757575" strokeWidth="2" fill="none" opacity="0.8" />
        </svg>
    );
}

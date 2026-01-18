"use client";

import { motion } from "framer-motion";

/**
 * MonkeyMascot Component - 3D CSS Style
 * 
 * A cute, 3D-style monkey face drawn with SVG and gradients.
 * Has two states: Idle (pointing at card) and Win (dancing celebration).
 * 
 * ============================================================
 * FUTURE: Replace the SVG below with an actual image asset:
 * 
 * <img 
 *   src="/images/monkey-mascot.png" 
 *   alt="Matgo Monkey Mascot"
 *   className="w-full h-full object-contain"
 * />
 * 
 * ============================================================
 */

interface MonkeyMascotProps {
    className?: string;
    isWinning?: boolean;
}

export default function MonkeyMascot({ className = "", isWinning = false }: MonkeyMascotProps) {
    return (
        <motion.div
            className={`relative ${className}`}
            initial={{ y: 50, opacity: 0 }}
            animate={isWinning ? {
                // WIN STATE: Wild dancing for 2s, then cool pose
                y: [0, -30, 0, -20, 0],
                rotate: [0, -15, 15, -10, 0],
                scale: [1, 1.1, 1, 1.05, 1],
                opacity: 1,
            } : {
                // IDLE STATE: Gentle peek animation, pointing at card
                y: [20, 10, 20],
                rotate: [-5, 0, -5],
                opacity: 1,
            }}
            transition={isWinning ? {
                duration: 2,
                times: [0, 0.25, 0.5, 0.75, 1],
                ease: "easeOut",
            } : {
                y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 0.5 }
            }}
        >
            {/* 
                ==================================================
                3D-STYLE SVG MONKEY FACE
                Uses gradients and shadows for depth
                Replace with <img> when real asset is ready
                ==================================================
            */}
            <svg
                viewBox="0 0 120 140"
                className="w-full h-full drop-shadow-2xl"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    {/* 3D Gradient for main fur */}
                    <radialGradient id="furGradient" cx="50%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#A0522D" />
                        <stop offset="100%" stopColor="#5D3A1A" />
                    </radialGradient>

                    {/* 3D Gradient for face */}
                    <radialGradient id="faceGradient" cx="50%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#FFE4C4" />
                        <stop offset="100%" stopColor="#DEB887" />
                    </radialGradient>

                    {/* Shadow gradient */}
                    <linearGradient id="shadowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="transparent" />
                        <stop offset="100%" stopColor="rgba(0,0,0,0.3)" />
                    </linearGradient>

                    {/* Highlight */}
                    <linearGradient id="highlight" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                        <stop offset="50%" stopColor="transparent" />
                    </linearGradient>
                </defs>

                {/* Body shadow */}
                <ellipse cx="60" cy="135" rx="25" ry="5" fill="rgba(0,0,0,0.2)" />

                {/* Left Arm - Pointing at card */}
                <motion.g
                    animate={isWinning ? {
                        rotate: [0, 30, -30, 20, 0],
                    } : {
                        rotate: [0, -5, 0],
                    }}
                    transition={isWinning ? {
                        duration: 2,
                        times: [0, 0.25, 0.5, 0.75, 1],
                    } : {
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{ transformOrigin: "35px 85px" }}
                >
                    <ellipse cx="20" cy="90" rx="12" ry="18" fill="url(#furGradient)" />
                    {/* Hand pointing */}
                    <circle cx="8" cy="95" r="8" fill="url(#faceGradient)" />
                    <ellipse cx="0" cy="95" rx="4" ry="3" fill="url(#faceGradient)" />
                </motion.g>

                {/* Right Arm */}
                <motion.g
                    animate={isWinning ? {
                        rotate: [0, -30, 30, -20, 0],
                    } : {}}
                    transition={{ duration: 2, times: [0, 0.25, 0.5, 0.75, 1] }}
                    style={{ transformOrigin: "85px 85px" }}
                >
                    <ellipse cx="100" cy="90" rx="12" ry="18" fill="url(#furGradient)" />
                    <circle cx="108" cy="95" r="8" fill="url(#faceGradient)" />
                </motion.g>

                {/* Body */}
                <ellipse cx="60" cy="100" rx="30" ry="35" fill="url(#furGradient)" />
                <ellipse cx="60" cy="105" rx="22" ry="25" fill="url(#faceGradient)" />

                {/* Left Ear */}
                <circle cx="25" cy="35" r="18" fill="url(#furGradient)" />
                <circle cx="25" cy="35" r="11" fill="#FFCBA4" />

                {/* Right Ear */}
                <circle cx="95" cy="35" r="18" fill="url(#furGradient)" />
                <circle cx="95" cy="35" r="11" fill="#FFCBA4" />

                {/* Main Head */}
                <circle cx="60" cy="45" r="38" fill="url(#furGradient)" />
                {/* Head highlight */}
                <ellipse cx="60" cy="30" rx="30" ry="20" fill="url(#highlight)" />

                {/* Face Inner (lighter area) */}
                <ellipse cx="60" cy="52" rx="26" ry="24" fill="url(#faceGradient)" />

                {/* Eyebrows */}
                <motion.g
                    animate={isWinning ? { y: [-2, 0] } : {}}
                    transition={{ duration: 0.3 }}
                >
                    <path d="M 38 32 Q 45 28 52 32" fill="none" stroke="#3D2314" strokeWidth="3" strokeLinecap="round" />
                    <path d="M 68 32 Q 75 28 82 32" fill="none" stroke="#3D2314" strokeWidth="3" strokeLinecap="round" />
                </motion.g>

                {/* Left Eye */}
                <ellipse cx="45" cy="42" rx="10" ry="12" fill="white" />
                <motion.circle
                    cx="47" cy="44" r="6" fill="#2D1B0E"
                    animate={isWinning ? {
                        scale: [1, 1.2, 1],
                    } : {}}
                    transition={{ duration: 0.5, repeat: isWinning ? 3 : 0 }}
                />
                <circle cx="49" cy="41" r="2.5" fill="white" />

                {/* Right Eye */}
                <ellipse cx="75" cy="42" rx="10" ry="12" fill="white" />
                <motion.circle
                    cx="77" cy="44" r="6" fill="#2D1B0E"
                    animate={isWinning ? {
                        scale: [1, 1.2, 1],
                    } : {}}
                    transition={{ duration: 0.5, repeat: isWinning ? 3 : 0 }}
                />
                <circle cx="79" cy="41" r="2.5" fill="white" />

                {/* Nose */}
                <ellipse cx="60" cy="58" rx="8" ry="5" fill="#5D3A1A" />
                <ellipse cx="60" cy="56" rx="4" ry="2" fill="#8B6914" opacity="0.5" />

                {/* Mouth */}
                <motion.path
                    d={isWinning
                        ? "M 45 68 Q 52 82 60 82 Q 68 82 75 68" // Big smile when winning
                        : "M 48 68 Q 60 78 72 68" // Normal smile
                    }
                    fill="none"
                    stroke="#5D3A1A"
                    strokeWidth="3"
                    strokeLinecap="round"
                />

                {/* Tongue when winning */}
                {isWinning && (
                    <motion.ellipse
                        cx="60" cy="75" rx="6" ry="8"
                        fill="#FF6B6B"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: 0.2 }}
                    />
                )}

                {/* Cheek blush */}
                <circle cx="32" cy="55" r="7" fill="#FFB6C1" opacity="0.6" />
                <circle cx="88" cy="55" r="7" fill="#FFB6C1" opacity="0.6" />

                {/* Stars when winning */}
                {isWinning && (
                    <>
                        <motion.text
                            x="10" y="20"
                            fontSize="16"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5], y: [20, 10, 0] }}
                            transition={{ duration: 1, repeat: 2 }}
                        >
                            ⭐
                        </motion.text>
                        <motion.text
                            x="100" y="15"
                            fontSize="14"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5], y: [15, 5, -5] }}
                            transition={{ duration: 1, delay: 0.3, repeat: 2 }}
                        >
                            ✨
                        </motion.text>
                    </>
                )}
            </svg>
        </motion.div>
    );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Shield, Zap } from "lucide-react";
import { useState, useEffect } from "react";

interface VisualGuideProps {
    title?: string;
    subtitle?: string;
    matchCard?: {
        badge: string;
        title: string;
        subtitle: string;
        description: string;
    };
    comboCard?: {
        badge: string;
        title: string;
        subtitle: string;
        description: string;
    };
    goStopCard?: {
        badge: string;
        title: string;
        subtitle: string;
        description: string;
    };
}

export default function VisualGuide({
    title = "HOW TO PLAY",
    subtitle = "Master these three simple mechanics to dominate the game",
    matchCard = {
        badge: "Step 01",
        title: "MATCH",
        subtitle: "Target the pair",
        description: "See a matching flower on the table? Strike it immediately to claim both cards."
    },
    comboCard = {
        badge: "Step 02",
        title: "COMBO",
        subtitle: "Stack the multipliers",
        description: "Don't just collect. Strategize. Hunt for Ribbons and Light cards to trigger exponential scoring."
    },
    goStopCard = {
        badge: "Step 03",
        title: "VICTORY",
        subtitle: "The ultimate gamble",
        description: "Call STOP to secure your winnings, or scream GO to risk it all for double the glory."
    }
}: VisualGuideProps) {
    return (
        <section
            id="how-to-play"
            className="py-24 bg-gradient-to-b from-black via-gray-950 to-black text-white text-center relative overflow-hidden"
        >

            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: 'radial-gradient(circle at 50% 50%, #FF0099 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                }}
            />

            <div className="relative z-10 px-4 max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl sm:text-4xl font-black mb-4 uppercase tracking-wider"
                >
                    {title} <span className="text-[#FF0099]">MATGO</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 mb-16 text-lg max-w-2xl mx-auto"
                >
                    {subtitle}
                </motion.p>

                {/* 3 Visual Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* CARD 1: MATCHING */}
                    <MatchingCard data={matchCard} />

                    {/* CARD 2: COMBOS */}
                    <CombosCard data={comboCard} />

                    {/* CARD 3: GO/STOP */}
                    <GoStopCard data={goStopCard} />

                </div>
            </div>
        </section>
    );
}

// Card 1: The Matching Mechanic
function MatchingCard({ data }: { data: { badge: string, title: string, subtitle: string, description: string } }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative p-8 rounded-sm border-l-4 border-[var(--color-neon-red)] bg-white/[0.03] backdrop-blur-sm group hover:bg-white/[0.05] transition-colors"
        >
            {/* Step Badge */}
            <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-bold tracking-[0.2em] text-[var(--color-neon-red)] uppercase">
                    {data.badge}
                </span>
                <span className="text-xl font-serif text-white/20 select-none">쪽</span>
            </div>

            {/* Visual Demo Area */}
            <div className="relative h-48 mb-6 flex items-center justify-center">
                {/* Table Card (Center) */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 w-16 h-24 bg-red-950 rounded-lg border border-red-800 shadow-lg flex items-center justify-center">
                    <CherryBlossom />
                </div>

                {/* Hand Cards (Bottom) */}
                <div className="absolute bottom-0 left-1/4 w-16 h-24 bg-gray-900 rounded-lg border border-gray-700 shadow-xl" />

                {/* Animated Matching Card */}
                <motion.div
                    className="absolute bottom-0 right-1/4 w-16 h-24 bg-red-950 rounded-lg border border-red-800 shadow-lg flex items-center justify-center z-10"
                    animate={{
                        y: [0, -80, -80, 0],
                        scale: [1, 1.1, 1.1, 1],
                        borderColor: ['#991b1b', '#ff004e', '#ff004e', '#991b1b']
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatDelay: 1,
                        times: [0, 0.3, 0.7, 1]
                    }}
                >
                    <CherryBlossom />
                </motion.div>

                {/* Match Text */}
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl font-black text-[var(--color-neon-red)] z-20 tracking-tighter"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 1, 0], scale: [0, 1.5, 1.5, 0] }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatDelay: 1,
                        times: [0, 0.35, 0.65, 1]
                    }}
                >
                    MATCH
                </motion.div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-black mb-2 uppercase text-white tracking-tight">
                {data.title}
            </h3>
            <p className="text-sm font-bold text-[var(--color-neon-red)] mb-3">{data.subtitle}</p>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed text-sm font-light">
                {data.description}
            </p>
        </motion.div>
    );
}

// Card 2: Build Combos
function CombosCard({ data }: { data: { badge: string, title: string, subtitle: string, description: string } }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative p-8 rounded-sm border-l-4 border-white/20 bg-white/[0.03] backdrop-blur-sm group hover:bg-white/[0.05] transition-colors"
        >
            {/* Step Badge */}
            <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-bold tracking-[0.2em] text-white/60 uppercase">
                    {data.badge}
                </span>
                <span className="text-xl font-serif text-white/20 select-none">따닥</span>
            </div>

            {/* Visual Demo Area */}
            <div className="relative h-48 mb-6 flex flex-col items-center justify-center">
                {/* Score Counter */}
                <div className="text-5xl font-black text-white mb-8 flex items-center justify-center gap-1 tracking-tighter">
                    <Counter />
                    <span className="text-lg text-gray-500 font-normal mt-2">PTS</span>
                </div>

                {/* Collected Cards Row */}
                <div className="flex gap-3 grayscale group-hover:grayscale-0 transition-all duration-500">
                    {/* Bird Card */}
                    <motion.div
                        className="w-12 h-16 bg-gray-900 rounded border border-gray-700 flex items-center justify-center text-xl relative"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, delay: 0 }}
                    >
                        <span className="drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">🦅</span>
                    </motion.div>

                    {/* Ribbon Card */}
                    <motion.div
                        className="w-12 h-16 bg-gray-900 rounded border border-gray-700 flex items-center justify-center text-xl relative"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                    >
                        <span className="drop-shadow-[0_0_5px_rgba(255,0,0,0.5)]">🎀</span>
                    </motion.div>

                    {/* Bright Sun Card */}
                    <motion.div
                        className="w-12 h-16 bg-gray-900 rounded border border-gray-700 flex items-center justify-center text-xl relative"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                    >
                        <span className="drop-shadow-[0_0_10px_rgba(255,255,0,0.5)]">☀️</span>
                    </motion.div>
                </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-black mb-2 uppercase text-white tracking-tight">
                {data.title}
            </h3>
            <p className="text-sm font-bold text-white/60 mb-3">{data.subtitle}</p>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed text-sm font-light">
                {data.description}
            </p>
        </motion.div>
    );
}

// Card 3: GO or STOP Decision
function GoStopCard({ data }: { data: { badge: string, title: string, subtitle: string, description: string } }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative p-8 rounded-sm border-l-4 border-[var(--color-cyan-blue)] bg-white/[0.03] backdrop-blur-sm group hover:bg-white/[0.05] transition-colors"
        >
            {/* Step Badge */}
            <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-bold tracking-[0.2em] text-[var(--color-cyan-blue)] uppercase">
                    {data.badge}
                </span>
                <span className="text-xl font-serif text-white/20 select-none">승리</span>
            </div>

            {/* Visual Demo Area */}
            <div className="relative h-48 mb-6 flex items-center justify-center gap-6">
                {/* STOP Side (Left) */}
                <div className="flex-1 flex flex-col items-center opacity-50 transition-opacity hover:opacity-100">
                    <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mb-2 border border-gray-600">
                        <Shield className="w-8 h-8 text-gray-400" />
                    </div>
                    <div className="text-gray-400 font-bold text-sm tracking-widest">STOP</div>
                </div>

                {/* VS Divider */}
                <div className="text-white/20 font-black text-xl italic">/</div>

                {/* GO Side (Right) */}
                <div className="flex-1 flex flex-col items-center">
                    <motion.div
                        className="w-20 h-20 bg-[var(--color-cyan-blue)]/10 rounded-full flex items-center justify-center mb-2 border border-[var(--color-cyan-blue)] relative"
                        animate={{
                            boxShadow: [
                                '0 0 0 rgba(0, 240, 255, 0)',
                                '0 0 20px rgba(0, 240, 255, 0.4)',
                                '0 0 0 rgba(0, 240, 255, 0)',
                            ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <Zap className="w-10 h-10 text-[var(--color-cyan-blue)]" />

                        {/* Multiplier Badge */}
                        <motion.div
                            className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-black px-1.5 py-0.5"
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            x2
                        </motion.div>
                    </motion.div>
                    <div className="text-[var(--color-cyan-blue)] font-black text-sm tracking-widest">GO</div>
                </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-black mb-2 uppercase text-white tracking-tight">
                {data.title}
            </h3>
            <p className="text-sm font-bold text-[var(--color-cyan-blue)] mb-3">{data.subtitle}</p>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed text-sm font-light">
                {data.description}
            </p>
        </motion.div>
    );
}

// Cherry Blossom SVG
function CherryBlossom() {
    return (
        <svg viewBox="0 0 40 40" className="w-8 h-8">
            {/* 5 petals */}
            <circle cx="20" cy="12" r="5" fill="#FFB6C1" />
            <circle cx="28" cy="20" r="5" fill="#FFB6C1" />
            <circle cx="24" cy="28" r="5" fill="#FFB6C1" />
            <circle cx="16" cy="28" r="5" fill="#FFB6C1" />
            <circle cx="12" cy="20" r="5" fill="#FFB6C1" />
            {/* Center */}
            <circle cx="20" cy="20" r="4" fill="#FF69B4" />
        </svg>
    );
}

// Animated Counter Component (Synchronized with card pulses)
function Counter() {
    const [count, setCount] = useState(3);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount(prev => {
                if (prev === 3) return 5;
                if (prev === 5) return 7;
                return 3;
            });
        }, 2000); // 2 seconds per number (syncs with 6s total loop)

        return () => clearInterval(interval);
    }, []);

    return (
        <span className="inline-block relative w-8 h-10 text-center">
            <AnimatePresence mode="popLayout">
                <motion.span
                    key={count}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center text-4xl font-black text-[#FFD700]"
                >
                    {count}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}

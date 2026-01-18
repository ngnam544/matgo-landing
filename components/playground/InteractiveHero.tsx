"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import confetti from "canvas-confetti";
import CSSHwatuCard from "./CSSHwatuCard";
import MonkeyMascot from "./MonkeyMascot";
import Counter from "./Counter";
import { triggerBackgroundMusic } from "./BackgroundMusic";
import { Send, Sparkles, HelpCircle, Gem } from "lucide-react";

interface InteractiveHeroProps {
    headline?: React.ReactNode;
    subhead?: string;
    badgeText?: string;
    tapHint?: string;
    whatIsMatgo?: string;
    winnerTitle?: string;
    pointsLabel?: string;
    claimButton?: string;
}

export default function InteractiveHero({
    headline = "THE ULTIMATE BATTLE OF WITS",
    subhead = "Enter the shadow world of Matgo (맞고). Outsmart your opponent. Seize the points.",
    badgeText = "PLAY ON TELEGRAM",
    tapHint = "👆 Tap the card to reveal your reward",
    whatIsMatgo = "Wait, what is Matgo?",
    winnerTitle = "WINNER!",
    pointsLabel = "MATGO POINTS",
    claimButton = "CLAIM 10,000 MATGO POINTS"
}: InteractiveHeroProps) {
    const [isFlipped, setIsFlipped] = useState(false);
    const [isShaking, setIsShaking] = useState(false);
    const [showReward, setShowReward] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const slapAudioRef = useRef<HTMLAudioElement | null>(null);
    const [particles, setParticles] = useState<{ x: number, y: number, duration: number, delay: number }[]>([]);

    useEffect(() => {
        setParticles(
            [...Array(20)].map(() => ({
                x: Math.random() * 100,
                y: Math.random() * 100,
                duration: 3 + Math.random() * 2,
                delay: Math.random() * 2,
            }))
        );
    }, []);

    // Preload Slap Sound for Instant Feedback
    useEffect(() => {
        const audio = new Audio('/sounds/slap.mp3');
        audio.volume = 0.7;
        audio.preload = 'auto';
        slapAudioRef.current = audio;
        return () => {
            audio.pause();
            audio.src = "";
        };
    }, []);

    // 3D Tilt effect values
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-100, 100], [15, -15]);
    const rotateY = useTransform(x, [-100, 100], [-15, 15]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isFlipped || !cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        x.set((e.clientX - centerX) / 2);
        y.set((e.clientY - centerY) / 2);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const handleSlap = async () => {
        if (isFlipped) return;

        // 🔊 Instant Slap Sound
        if (slapAudioRef.current) {
            slapAudioRef.current.currentTime = 0;
            slapAudioRef.current.play().catch(e => console.error("Slap sound failed:", e));
        }

        // 🎵 Trigger background music (if not already playing)
        triggerBackgroundMusic();

        // 1. Screen Shake Effect
        setIsShaking(true);
        await new Promise(resolve => setTimeout(resolve, 400));
        setIsShaking(false);

        // 2. Flip Effect
        setIsFlipped(true);

        // 3. Confetti Explosion
        confetti({
            particleCount: 200,
            spread: 120,
            origin: { y: 0.5 },
            colors: ['#FF0099', '#00FF66', '#FFFFFF', '#FFD700']
        });

        // Second burst for more impact
        setTimeout(() => {
            confetti({
                particleCount: 100,
                spread: 80,
                origin: { y: 0.6, x: 0.4 },
                colors: ['#FF0099', '#00FF66']
            });
            confetti({
                particleCount: 100,
                spread: 80,
                origin: { y: 0.6, x: 0.6 },
                colors: ['#FF0099', '#00FF66']
            });
        }, 200);

        // 4. Show reward with animated counter after flip animation
        setTimeout(() => {
            setShowReward(true);
        }, 600);
    };

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className={`min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-purple-950 via-purple-900 to-black ${isShaking ? 'animate-screen-shake' : ''}`}>

            {/* Animated Background Grid */}
            <div className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,0,153,0.3) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,0,153,0.3) 1px, transparent 1px)
                    `,
                    backgroundSize: '50px 50px'
                }}
            />

            {/* Floating Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {particles.map((p, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-[#FF0099] rounded-full opacity-50"
                        style={{
                            left: `${p.x}%`,
                            top: `${p.y}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.3, 0.8, 0.3],
                        }}
                        transition={{
                            duration: p.duration,
                            repeat: Infinity,
                            delay: p.delay,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 text-center flex flex-col items-center px-4">

                {/* Headline */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-8 relative"
                >
                    {/* Korean Watermark */}
                    <span className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 text-9xl font-black text-white/[0.03] whitespace-nowrap pointer-events-none select-none" style={{ fontFamily: 'serif' }}>
                        맞고
                    </span>

                    <motion.div
                        className="flex items-center justify-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-[var(--color-cyan-blue)]/30 bg-[var(--color-cyan-blue)]/10 backdrop-blur-md inline-flex"
                        animate={{
                            boxShadow: ['0 0 0 rgba(0,240,255,0)', '0 0 20px rgba(0,240,255,0.4)', '0 0 0 rgba(0,240,255,0)']
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        <Gem className="w-4 h-4 text-[var(--color-cyan-blue)]" fill="currentColor" />
                        <span className="text-xs font-bold text-[var(--color-cyan-blue)] tracking-widest uppercase">{badgeText}</span>
                    </motion.div>

                    <h2 className="text-5xl sm:text-7xl font-black mb-6 uppercase tracking-tighter leading-none relative z-10">
                        {headline}
                    </h2>

                    <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light tracking-wide bg-black/60 backdrop-blur-sm py-2 px-4 rounded-lg border border-white/10">
                        {subhead}
                    </p>
                </motion.div>

                {/* The Card Interaction with Monkey */}
                <div className="relative">
                    {/* Monkey Mascot - 3D Style with Win State */}
                    <div className="absolute -right-16 sm:-right-24 top-1/2 -translate-y-1/2 w-24 h-32 sm:w-32 sm:h-44 z-30">
                        <MonkeyMascot isWinning={isFlipped} />
                    </div>

                    <div
                        ref={cardRef}
                        className="cursor-pointer relative z-10"
                        onClick={handleSlap}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        style={{ perspective: "1000px" }}
                    >
                        <motion.div
                            className="relative w-[200px] h-[320px] sm:w-[220px] sm:h-[350px]"
                            style={{
                                transformStyle: "preserve-3d",
                                rotateX: isFlipped ? 0 : rotateX,
                                rotateY: isFlipped ? 180 : rotateY,
                            }}
                            animate={{
                                rotateY: isFlipped ? 180 : 0,
                            }}
                            transition={{
                                duration: 0.6,
                                type: "spring",
                                stiffness: 100,
                            }}
                        >
                            {/* Front (Red Back of Card) */}
                            <motion.div
                                className="absolute inset-0"
                                style={{
                                    backfaceVisibility: "hidden",
                                    transformStyle: "preserve-3d"
                                }}
                                animate={!isFlipped ? { y: [0, -12, 0] } : {}}
                                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                            >
                                <CSSHwatuCard />
                            </motion.div>

                            {/* Back (Reveal Reward) */}
                            <div
                                className="absolute inset-0 rounded-xl bg-gradient-to-br from-gray-900 to-black border-4 border-[#00FF66] flex flex-col items-center justify-center p-4"
                                style={{
                                    transform: "rotateY(180deg)",
                                    backfaceVisibility: "hidden",
                                    boxShadow: "0 0 60px rgba(0,255,102,0.4), inset 0 0 30px rgba(0,255,102,0.1)"
                                }}
                            >
                                {showReward && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 200 }}
                                        className="text-center"
                                    >
                                        <motion.h3
                                            className="text-4xl font-black text-[#00FF66] mb-4 drop-shadow-[0_0_10px_rgba(0,255,102,0.8)]"
                                            animate={{ scale: [1, 1.1, 1] }}
                                            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                                        >
                                            {winnerTitle}
                                        </motion.h3>
                                        <motion.div
                                            className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mb-4 mx-auto shadow-[0_0_30px_rgba(255,215,0,0.6)]"
                                            animate={{ rotate: [0, 10, -10, 0] }}
                                            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                                        >
                                            <span className="text-4xl">💰</span>
                                        </motion.div>
                                        <div className="text-2xl font-black text-white">
                                            <span className="text-[#FFD700]">
                                                {/* Animated Counter: 0 → 10,000 */}
                                                <Counter value={10000} duration={1.5} />
                                            </span>
                                            <span className="ml-2">{pointsLabel}</span>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Helper Text */}
                {!isFlipped && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-6"
                    >
                        <p className="text-gray-400 text-sm animate-pulse">
                            {tapHint}
                        </p>
                    </motion.div>
                )}

                {/* "What is Matgo?" Button - Always visible but positioned appropriately */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className={`transition-all duration-500 ${isFlipped ? 'mt-8 order-last' : 'mt-4'}`}
                >
                    <motion.button
                        onClick={() => scrollToSection('how-to-play')}
                        className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white/40 transition-all"
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            backdropFilter: 'blur(10px)'
                        }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <HelpCircle className="w-4 h-4" />
                        <span className="font-medium">{whatIsMatgo}</span>
                    </motion.button>
                </motion.div>

                {/* CTA Reveal - Only After Flip - Scrolls to Whitelist */}
                {isFlipped && (
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                        className="mt-10"
                    >
                        <motion.button
                            onClick={() => scrollToSection('airdrop-section')}
                            className="flex items-center gap-3 px-8 py-4 bg-[#00FF66] text-black font-black text-lg sm:text-xl rounded-full transition-all shadow-[0_0_40px_rgba(0,255,102,0.6)] cursor-pointer"
                            whileHover={{ scale: 1.05, boxShadow: "0 0 60px rgba(0,255,102,0.8)" }}
                            whileTap={{ scale: 0.95 }}
                            animate={{
                                boxShadow: [
                                    "0 0 40px rgba(0,255,102,0.6)",
                                    "0 0 60px rgba(0,255,102,0.8)",
                                    "0 0 40px rgba(0,255,102,0.6)"
                                ]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Send size={24} />
                            {claimButton}
                        </motion.button>
                    </motion.div>
                )}
            </div>
        </section>
    );
}

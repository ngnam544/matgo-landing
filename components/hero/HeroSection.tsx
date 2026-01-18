"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import dynamic from "next/dynamic";
import { ArrowDown } from "lucide-react";

gsap.registerPlugin(TextPlugin);

// Dynamic import for 3D component to disable SSR
const HwatuCard3D = dynamic(() => import("@/components/3d/HwatuCard3D"), {
    ssr: false,
    loading: () => <div className="w-full h-full flex items-center justify-center text-pop-pink font-mono">LOADING 3D MODULE...</div>
});

interface HeroSectionProps {
    onEnter: () => void;
}

export default function HeroSection({ onEnter }: HeroSectionProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const btnRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        // Pop In Text Reveal
        const tl = gsap.timeline();

        tl.fromTo(titleRef.current, {
            scale: 0.5,
            opacity: 0
        }, {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)"
        });

        tl.to(titleRef.current, {
            text: {
                value: "THE #1 KOREAN STRATEGY CARD GAME IS COMING TO TELEGRAM",
                delimiter: ""
            },
            duration: 1.5,
            ease: "none"
        });

        tl.fromTo(btnRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, delay: 0.2, ease: "bounce.out" }
        );

    }, []);

    const handleEnter = () => {
        // Cheerful Bounce
        gsap.to(containerRef.current, {
            scale: 1.02,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            onComplete: () => {
                onEnter(); // Trigger scroll
            }
        });

        // Play Sound (Arcade Combo)
        const audio = new Audio("/sounds/combo.mp3"); // Using placeholder
        audio.volume = 0.5;
        audio.play().catch(() => console.warn("Audio playback failed"));
    };

    return (
        <section
            ref={containerRef}
            className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Background Pattern */}
            <div suppressHydrationWarning className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 pointer-events-none"></div>

            {/* 3D Centerpiece */}
            <div className="absolute inset-0 z-0 opacity-100 pointer-events-none md:pointer-events-auto">
                <HwatuCard3D />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center px-4">
                <h1
                    ref={titleRef}
                    className="text-4xl md:text-6xl lg:text-7xl font-black font-orbitron text-pop mb-4 uppercase tracking-tighter min-h-[1.2em] transform rotate-[-2deg]"
                >
                    {/* Text injected by GSAP */}
                </h1>

                <p className="text-xl md:text-2xl text-white font-bold mb-8 drop-shadow-md bg-pop-pink/80 px-4 py-2 rounded-full transform rotate-[1deg]">
                    Challenge friends. Master the flow. Collect rewards.
                </p>

                <button
                    ref={btnRef}
                    onClick={handleEnter}
                    className="group relative px-12 py-6 bg-sunshine-yellow hover:bg-yellow-400 transition-colors rounded-3xl border-b-8 border-yellow-600 active:border-b-0 active:translate-y-2 shadow-xl"
                >
                    <span className="block font-black text-2xl tracking-widest text-pop-pink group-hover:scale-105 transition-transform">
                        PLAY NOW
                    </span>
                </button>
            </div>

            <div className="absolute bottom-10 animate-bounce">
                <ArrowDown className="text-pop-pink w-8 h-8 opacity-80" />
            </div>
        </section>
    );
}

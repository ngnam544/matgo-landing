"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Trophy, Brain, Gift } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
    { id: 1, title: "EASY TO LEARN", desc: "No complex rules. Just Matgo Strategy.", icon: Brain },
    { id: 2, title: "RANK UP & EARN", desc: "Climb the leaderboard for rewards.", icon: Trophy },
    { id: 3, title: "NEW PLAYER STARTER PACK", desc: "Pre-register to claim your gift.", icon: Gift },
];

export default function ScrollyTelling() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        // Feature Cards Animation
        gsap.fromTo(".feature-card",
            { opacity: 0, y: 100, scale: 0.8 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                stagger: 0.2,
                duration: 0.8,
                ease: "elastic.out(1, 0.5)",
                scrollTrigger: {
                    trigger: cardsRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );

    }, []);

    return (
        <section ref={sectionRef} className="min-h-screen py-20 px-4 flex flex-col items-center justify-center relative">
            <div className="max-w-6xl w-full">
                <h2 className="text-4xl md:text-6xl font-black text-center mb-16 text-pop uppercase tracking-tighter drop-shadow-lg">
                    Master The Strategy
                </h2>

                <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {FEATURES.map((f, i) => (
                        <div
                            key={f.id}
                            suppressHydrationWarning
                            className="feature-card group relative p-8 glass-panel hover:bg-white/40 transition-all duration-300 overflow-hidden"
                        >
                            <div className="relative z-10 flex flex-col items-center text-center">
                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
                                    <f.icon className="w-10 h-10 text-pop-pink" />
                                </div>
                                <h3 className="text-2xl font-bold text-pop-pink mb-2 font-orbitron tracking-wider">{f.title}</h3>
                                <p className="text-gray-700 font-medium">{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

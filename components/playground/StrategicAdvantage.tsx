"use client";

import { motion } from "framer-motion";

interface StrategicAdvantageProps {
    sectionTitle?: React.ReactNode;
    sectionSubtitle?: string;
    cards?: {
        title: string;
        subtitle: string;
        description: string;
        icon: string;
        color: string;
    }[];
}

export default function StrategicAdvantage({
    sectionTitle = <>WHAT ARE <span className="text-[#FFD700]">MATGO POINTS FOR?</span></>,
    sectionSubtitle = "It's your golden ticket to non-stop fun! 🎉",
    cards = [
        {
            title: "READ THE TABLE",
            subtitle: "Strategy",
            description: "Analyze the board. Predict the next move. Every card on the table tells a story.",
            icon: "gift",
            color: "#FF004E"
        },
        {
            title: "PSYCHOLOGICAL WAR",
            subtitle: "Mind Games",
            description: "Bluff with a 'GO'. Force them to fold. The real battle is in your opponent's mind.",
            icon: "go",
            color: "#00F0FF"
        },
        {
            title: "LEGENDARY STATUS",
            subtitle: "Mastery",
            description: "Rise from a rookie to a Tazza Master. Claim your place in the high-stakes arena.",
            icon: "monkey",
            color: "#FFFFFF"
        }
    ]
}: StrategicAdvantageProps) {

    return (
        <section className="py-24 bg-gradient-to-b from-black via-gray-950 to-black text-white relative overflow-hidden">

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: 'radial-gradient(circle at 50% 50%, #FF0099 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="relative z-10 px-4 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl sm:text-5xl font-black mb-4 uppercase tracking-tight">
                        {sectionTitle}
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        {sectionSubtitle}
                    </p>
                </motion.div>

                {/* 3 Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            whileHover={{ y: -10 }}
                            className="relative p-8 rounded-2xl group"
                            style={{
                                background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.1)',
                            }}
                        >
                            {/* Subtitle Badge */}
                            <div className="text-xs uppercase tracking-widest text-gray-500 mb-2 font-bold">
                                {card.subtitle}
                            </div>

                            {/* Icon */}
                            <div className="mb-6 relative h-24 flex items-center justify-center">
                                {card.icon === "gift" && (
                                    <GiftIcon color={card.color} />
                                )}
                                {card.icon === "go" && (
                                    <GOIcon color={card.color} />
                                )}
                                {card.icon === "monkey" && (
                                    <MonkeyCoolIcon color={card.color} />
                                )}
                            </div>

                            {/* Title */}
                            <h3
                                className="text-2xl font-black mb-3 uppercase tracking-wide"
                                style={{ color: card.color }}
                            >
                                {card.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-300 leading-relaxed text-sm">
                                {card.description}
                            </p>

                            {/* Bottom Accent */}
                            <motion.div
                                className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl"
                                style={{
                                    background: `linear-gradient(90deg, transparent, ${card.color}, transparent)`
                                }}
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 + 0.4 }}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// Gift Box Icon
function GiftIcon({ color }: { color: string }) {
    return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
            {/* Box */}
            <rect x="20" y="40" width="60" height="45" fill={color} opacity="0.8" rx="4" />
            {/* Ribbon Vertical */}
            <rect x="47" y="40" width="6" height="45" fill="#FFD700" />
            {/* Ribbon Horizontal */}
            <rect x="20" y="47" width="60" height="6" fill="#FFD700" />
            {/* Bow Top */}
            <ellipse cx="35" cy="35" rx="12" ry="8" fill="#FFD700" />
            <ellipse cx="65" cy="35" rx="12" ry="8" fill="#FFD700" />
            <circle cx="50" cy="35" r="6" fill="#FFA500" />
            {/* Sparkle */}
            <text x="75" y="30" fontSize="16">✨</text>
        </svg>
    );
}

// GO Icon (Stylized Korean text)
function GOIcon({ color }: { color: string }) {
    return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
            <text
                x="50"
                y="60"
                fontSize="40"
                fontWeight="900"
                fill={color}
                textAnchor="middle"
                style={{ fontFamily: 'Arial Black, sans-serif' }}
            >
                GO
            </text>
            {/* Exclamation marks for emphasis */}
            <circle cx="30" cy="30" r="3" fill={color} />
            <rect x="28" y="15" width="4" height="12" fill={color} />
            <circle cx="70" cy="30" r="3" fill={color} />
            <rect x="68" y="15" width="4" height="12" fill={color} />
        </svg>
    );
}

// Monkey with Sunglasses Icon
function MonkeyCoolIcon({ color }: { color: string }) {
    return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
            {/* Head */}
            <circle cx="50" cy="50" r="30" fill="#A0522D" />
            {/* Face */}
            <ellipse cx="50" cy="55" rx="22" ry="20" fill="#DEB887" />
            {/* Sunglasses Frame */}
            <rect x="25" y="42" width="20" height="12" rx="2" fill="#1a1a1a" opacity="0.9" />
            <rect x="55" y="42" width="20" height="12" rx="2" fill="#1a1a1a" opacity="0.9" />
            <rect x="45" y="45" width="10" height="3" fill="#1a1a1a" opacity="0.9" />
            {/* Sunglasses Shine */}
            <rect x="28" y="45" width="6" height="2" fill="#FFFFFF" opacity="0.3" />
            <rect x="58" y="45" width="6" height="2" fill="#FFFFFF" opacity="0.3" />
            {/* Cool Smile */}
            <path d="M 40 65 Q 50 70 60 65" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* Ears */}
            <circle cx="25" cy="40" r="8" fill="#A0522D" />
            <circle cx="75" cy="40" r="8" fill="#A0522D" />
        </svg>
    );
}

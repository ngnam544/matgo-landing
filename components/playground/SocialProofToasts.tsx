"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Trophy, Target, Flame } from "lucide-react";

interface Toast {
    id: number;
    message: string;
    icon: "zap" | "trophy" | "target" | "flame";
}

export default function SocialProofToasts() {
    const [toasts, setToasts] = useState<Toast[]>([]);
    const [toastIdCounter, setToastIdCounter] = useState(0);

    const messages = [
        { text: "User @MonkeyKing just hit a 5-GO streak! (x16 Multiplier)", icon: "flame" as const },
        { text: "Player @Han_Solo collected All 5 Gwangs!", icon: "trophy" as const },
        { text: "User @Sarah successfully STOPPED and secured 5,000 Points", icon: "target" as const },
        { text: "Someone just completed the Bomb Mission!", icon: "zap" as const },
        { text: "@Crypto_Ninja called GO x4 and won 12,000 Matgo Points!", icon: "flame" as const },
        { text: "User @MonkeyKing just farmed 50,000 Matgo Points.", icon: "trophy" as const },
        { text: "@Player_1337 avoided a trap with perfect timing", icon: "target" as const },
        { text: "User @Sarah exchanged Points for a Legendary Avatar.", icon: "trophy" as const },
        { text: "@Dragon128 hit a lucky double-GO combo!", icon: "flame" as const },
        { text: "Player @Kim_Chi won 8,500 Points farm in one round!", icon: "target" as const },
        { text: "@NoobMaster successfully bluffed a GO call", icon: "zap" as const },
        { text: "Someone triggered the Rain Bonus (x2)!", icon: "zap" as const },
        { text: "@QueenBee collected all 4 Ribbons!", icon: "trophy" as const },
        { text: "Player @Ace_777 banked 15,000 Points safely", icon: "target" as const },
    ];

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;

        const scheduleNextToast = () => {
            // Random interval between 15-30 seconds
            const delay = Math.random() * 15000 + 15000;

            timeoutId = setTimeout(() => {
                const randomMessage = messages[Math.floor(Math.random() * messages.length)];
                const newId = Date.now(); // Use timestamp for unique ID

                setToasts(prev => {
                    const newToast: Toast = {
                        id: newId,
                        message: randomMessage.text,
                        icon: randomMessage.icon
                    };
                    return [...prev, newToast];
                });

                // Auto-dismiss
                setTimeout(() => {
                    setToasts(prev => prev.filter(t => t.id !== newId));
                }, 5000);

                // Schedule next one
                scheduleNextToast();
            }, delay);
        };

        // Initial start delay (5-8s)
        const initialDelay = Math.random() * 3000 + 5000;
        timeoutId = setTimeout(scheduleNextToast, initialDelay);

        return () => clearTimeout(timeoutId);
    }, []);

    const getIcon = (iconType: string) => {
        switch (iconType) {
            case "flame": return <Flame className="w-5 h-5" />;
            case "trophy": return <Trophy className="w-5 h-5" />;
            case "target": return <Target className="w-5 h-5" />;
            case "zap": return <Zap className="w-5 h-5" />;
            default: return <Zap className="w-5 h-5" />;
        }
    };

    const getIconColor = (iconType: string) => {
        switch (iconType) {
            case "flame": return "#FF0099";
            case "trophy": return "#FFD700";
            case "target": return "#00FF66";
            case "zap": return "#FF6B00";
            default: return "#FF0099";
        }
    };

    return (
        <div className="fixed bottom-20 left-6 z-40 flex flex-col gap-3 max-w-sm">
            <AnimatePresence>
                {toasts.map((toast) => (
                    <motion.div
                        key={toast.id}
                        initial={{ opacity: 0, x: -100, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -100, scale: 0.8 }}
                        className="px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3"
                        style={{
                            background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(20,20,20,0.95) 100%)',
                            backdropFilter: 'blur(20px)',
                            border: `1px solid ${getIconColor(toast.icon)}30`,
                        }}
                    >
                        {/* Icon */}
                        <motion.div
                            className="flex-shrink-0"
                            style={{ color: getIconColor(toast.icon) }}
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 5, -5, 0]
                            }}
                            transition={{
                                duration: 0.5,
                                repeat: Infinity,
                                repeatDelay: 2
                            }}
                        >
                            {getIcon(toast.icon)}
                        </motion.div>

                        {/* Message */}
                        <p className="text-white text-sm font-medium leading-snug flex-1">
                            {toast.message}
                        </p>

                        {/* Pulse indicator */}
                        <motion.div
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: getIconColor(toast.icon) }}
                            animate={{
                                opacity: [1, 0.3, 1],
                                scale: [1, 1.3, 1]
                            }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import { User, CheckCircle, Loader2 } from "lucide-react";
import gsap from "gsap";
import TelegramWidget from "./TelegramWidget";

interface TelegramUser {
    id: number;
    first_name: string;
    username?: string;
    photo_url?: string;
}

export default function WhitelistButton() {
    const [status, setStatus] = useState<"idle" | "loading" | "connected">("idle");
    const [user, setUser] = useState<TelegramUser | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Check local storage
        const stored = localStorage.getItem("makgo_user");
        if (stored) {
            setUser(JSON.parse(stored));
            setStatus("connected");
        }
    }, []);

    const handleAuth = useCallback((user: TelegramUser) => {
        setStatus("loading");

        // Simulate verification delay
        setTimeout(() => {
            setUser(user);
            setStatus("connected");
            localStorage.setItem("makgo_user", JSON.stringify(user));
        }, 500);
    }, []);

    useEffect(() => {
        if (status === "connected") {
            // Trigger success animation when status changes to connected
            gsap.fromTo(".success-stamp",
                { scale: 2, opacity: 0, rotation: -45 },
                { scale: 1, opacity: 1, rotation: 0, duration: 0.5, ease: "back.out(1.7)" }
            );
        }
    }, [status]);

    const botName = process.env.NEXT_PUBLIC_TELEGRAM_BOT_NAME || "";

    if (!mounted) return null;

    return (
        <div className="relative z-10 p-1 min-h-[80px] flex items-center justify-center">
            {status === "connected" && user ? (
                <div className="glass-panel p-4 rounded-xl flex items-center gap-4 border-neon-green neon-border animate-fade-in relative overflow-hidden min-w-[300px]">
                    <div className="relative">
                        {user.photo_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={user.photo_url} alt={user.first_name} className="w-12 h-12 rounded-full border border-neon-green" />
                        ) : (
                            <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center border border-neon-green">
                                <User className="text-neon-green w-6 h-6" />
                            </div>
                        )}
                        <div className="absolute -bottom-1 -right-1 bg-black rounded-full p-0.5">
                            <CheckCircle className="w-5 h-5 text-neon-green success-stamp" />
                        </div>
                    </div>
                    <div className="text-left">
                        <div className="text-xs text-gray-400 font-mono">OPERATOR DETECTED</div>
                        <div className="text-neon-green font-bold text-lg tracking-wider success-stamp uppercase">
                            {user.first_name}
                        </div>
                    </div>
                    <div className="absolute top-0 left-0 w-full h-1 bg-neon-green/50 animate-scanline" />
                </div>
            ) : (
                <div className="flex flex-col items-center gap-4">
                    {status === "loading" ? (
                        <div className="flex items-center gap-2 text-neon-green">
                            <Loader2 className="animate-spin w-5 h-5" />
                            <span className="font-mono tracking-widest">VERIFYING ID...</span>
                        </div>
                    ) : (
                        <div className="bg-white/5 p-2 rounded-lg backdrop-blur-sm">
                            <TelegramWidget botName={botName} onAuth={handleAuth} />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

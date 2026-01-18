"use client";

import { useEffect, useState } from "react";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

// --- CONFIGURATION ---
// --- CONFIGURATION ---
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyFl8dosIz2yVjSqWubsB3WR8mHuELo7ejCI2GciIpAwY_R1YpOyiKpdWc1vn4TabMEHA/exec";
const BOT_USERNAME = "MonkeyMatgo_WL_bot";
const IP_API_URL = "https://ipwho.is/";

interface UserData {
    ip: string;
    country: string;
    city?: string;
}

interface WhitelistButtonProps {
    text?: string;
    className?: string;
}

export default function WhitelistButton({ text = "CLAIM GENESIS INVITATION", className }: WhitelistButtonProps) {
    const [userData, setUserData] = useState<UserData | null>(null);
    const [loading, setLoading] = useState(true); // Initial IP Fetch
    const [processing, setProcessing] = useState(false); // Button Click Processing
    const [isClaimed, setIsClaimed] = useState(false);

    // 1. Fetch IP & Check Claim Status
    useEffect(() => {
        // PERMANENTLY DISABLED FOR TESTING:
        // const claimed = localStorage.getItem('matgo_claimed');
        // if (claimed === 'true') {
        //     setIsClaimed(true);
        // }

        const fetchIP = async () => {
            try {
                const response = await fetch(IP_API_URL);
                const data = await response.json();

                if (data.success !== false) {
                    console.log("📍 User Location:", data.country, data.ip);
                    setUserData({
                        ip: data.ip,
                        country: data.country,
                        city: data.city
                    });
                } else {
                    console.warn("⚠️ IP Fetch Failed:", data.message);
                }
            } catch (error) {
                console.error("❌ IP Fetch Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchIP();
    }, []);

    const generateRefCode = () => {
        // Alphanumeric 8-char string
        return Math.random().toString(36).substring(2, 10).toUpperCase();
    };

    const handleClick = async () => {
        if (loading || processing || isClaimed) return;
        setProcessing(true);

        const refCode = generateRefCode();

        // Use captured data or fallback
        const finalIp = userData?.ip || "Hidden/Proxy";
        const finalCountry = userData?.country || "Unknown";

        const payload = {
            type: "web_click",
            ref_code: refCode,
            ip: finalIp,
            country: finalCountry,
            timestamp: new Date().toISOString()
        };

        console.log("🚀 Bridge Tracking Payload:", payload);

        // 2. Fire & Forget Tracking (Google Script)
        // mode: 'no-cors' is critical for avoiding browser blocks
        fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }).catch(err => console.error("Tracking Error:", err));

        // 3. Mark as Claimed (DISABLED FOR TESTING)
        // localStorage.setItem('matgo_claimed', 'true');
        // setIsClaimed(true);

        // 4. Construct Deep Link & Redirect
        // Adding a small delay for UX so the user sees "Verifying..."
        await new Promise(resolve => setTimeout(resolve, 800));

        const deepLink = `https://t.me/${BOT_USERNAME}?start=${refCode}`;

        // Open logic: Mobile prefers window.location, Desktop window.open
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

        if (isMobile) {
            window.location.href = deepLink;
        } else {
            window.open(deepLink, "_blank");
        }

        setProcessing(false);
    };

    // --- CONGRATS STATE ---
    if (isClaimed) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#00FF66]/10 border border-[#00FF66]/50 rounded-2xl p-6 max-w-sm mx-auto backdrop-blur-md"
            >
                <div className="flex flex-col items-center gap-2 text-center">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                        className="w-12 h-12 bg-[#00FF66] rounded-full flex items-center justify-center mb-2 shadow-[0_0_20px_rgba(0,255,102,0.5)]"
                    >
                        <CheckCircle2 className="w-8 h-8 text-black" />
                    </motion.div>
                    <h3 className="text-xl font-black text-[#00FF66] tracking-tighter uppercase drop-shadow-[0_0_10px_rgba(0,255,102,0.5)]">
                        ALLOCATION SECURED
                    </h3>
                    <p className="text-sm text-gray-300 font-medium">
                        Your whitelist spot is reserved.<br />Check Telegram to confirm identity.
                    </p>
                    <a
                        href={`https://t.me/${BOT_USERNAME}`}
                        target="_blank"
                        className="mt-4 text-[10px] text-gray-500 hover:text-[#00FF66] underline decoration-dotted underline-offset-4 transition-colors uppercase tracking-widest cursor-pointer"
                    >
                        Open Bot Again
                    </a>
                </div>
            </motion.div>
        );
    }

    // --- LOADING STATE ---
    if (loading) {
        return (
            <button disabled className={`flex items-center gap-3 px-8 py-4 bg-gray-800 text-gray-400 font-bold text-lg rounded-full cursor-not-allowed mx-auto ${className || ""}`}>
                <Loader2 className="w-5 h-5 animate-spin" />
                Connecting to Server...
            </button>
        );
    }

    // --- DEFAULT STATE ---
    return (
        <motion.button
            onClick={handleClick}
            disabled={processing}
            className={`
                relative group flex items-center justify-center gap-3 px-8 py-4 mx-auto
                bg-[#00FF66] text-black font-black text-xl rounded-full 
                shadow-[0_0_40px_rgba(0,255,102,0.6)] transition-all 
                hover:scale-105 hover:shadow-[0_0_60px_rgba(0,255,102,0.8)]
                disabled:opacity-90 disabled:cursor-wait disabled:hover:scale-100
                ${className || ""}
            `}
            whileTap={{ scale: 0.95 }}
            animate={!processing ? {
                boxShadow: [
                    "0 0 40px rgba(0,255,102,0.6)",
                    "0 0 60px rgba(0,255,102,0.8)",
                    "0 0 40px rgba(0,255,102,0.6)"
                ]
            } : {
                boxShadow: "0 0 0 rgba(0,0,0,0)"
            }}
            transition={{ duration: 2, repeat: Infinity }}
        >
            {processing ? (
                <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span>VERIFYING...</span>
                </>
            ) : (
                <>
                    <Send className="w-6 h-6" />
                    <span>{text}</span>
                </>
            )}
        </motion.button>
    );
}

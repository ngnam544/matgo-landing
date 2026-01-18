"use client";

import { motion } from "framer-motion";

export default function CSSHwatuCard() {
    return (
        <div className="w-full h-full bg-gradient-to-br from-red-600 via-red-700 to-red-800 rounded-xl border-4 border-white shadow-[0_0_40px_rgba(255,0,0,0.4)] relative overflow-hidden flex items-center justify-center">

            {/* Card texture overlay */}
            <div className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(255,255,255,0.1) 5px, rgba(255,255,255,0.1) 10px)'
                }}
            />

            {/* Decorative corner flourishes */}
            <div className="absolute top-3 left-3 w-8 h-8 border-l-2 border-t-2 border-white/40 rounded-tl-lg" />
            <div className="absolute top-3 right-3 w-8 h-8 border-r-2 border-t-2 border-white/40 rounded-tr-lg" />
            <div className="absolute bottom-3 left-3 w-8 h-8 border-l-2 border-b-2 border-white/40 rounded-bl-lg" />
            <div className="absolute bottom-3 right-3 w-8 h-8 border-r-2 border-b-2 border-white/40 rounded-br-lg" />

            {/* The Sun/Moon Circle with Glow */}
            <motion.div
                className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] bg-white rounded-full relative z-10 flex items-center justify-center"
                style={{
                    boxShadow: '0 0 40px rgba(255,255,255,0.6), inset 0 0 20px rgba(255,200,200,0.3)'
                }}
                animate={{
                    boxShadow: [
                        '0 0 40px rgba(255,255,255,0.6), inset 0 0 20px rgba(255,200,200,0.3)',
                        '0 0 60px rgba(255,255,255,0.9), inset 0 0 30px rgba(255,200,200,0.5)',
                        '0 0 40px rgba(255,255,255,0.6), inset 0 0 20px rgba(255,200,200,0.3)'
                    ]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
                {/* Inner sun rays pattern */}
                <div className="absolute inset-2 rounded-full border-2 border-red-200/30" />
                <div className="absolute inset-4 rounded-full border border-red-300/20" />
            </motion.div>

            {/* Hill/Mountain Shape (Bottom) */}
            <div
                className="absolute bottom-[-30px] left-[-30px] w-[280px] h-[120px] bg-gradient-to-t from-black to-gray-900 rounded-[50%] z-0"
                style={{
                    boxShadow: 'inset 0 10px 30px rgba(0,0,0,0.5)'
                }}
            />

            {/* Cherry Blossom Petals - Floating */}
            <motion.div
                className="absolute top-8 left-8 w-4 h-4 bg-pink-300 rounded-full"
                animate={{ y: [0, -5, 0], opacity: [0.6, 0.9, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0 }}
            />
            <motion.div
                className="absolute top-16 right-8 w-5 h-5 bg-pink-400 rounded-full"
                animate={{ y: [0, -8, 0], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
            />
            <motion.div
                className="absolute top-24 left-12 w-3 h-3 bg-pink-200 rounded-full"
                animate={{ y: [0, -4, 0], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: 0.3 }}
            />
            <motion.div
                className="absolute top-10 right-16 w-2 h-2 bg-pink-300 rounded-full"
                animate={{ y: [0, -6, 0], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: 0.7 }}
            />

            {/* Decorative lines */}
            <div className="absolute top-[45%] left-6 w-6 h-[2px] bg-white/20 rotate-45" />
            <div className="absolute top-[45%] right-6 w-6 h-[2px] bg-white/20 -rotate-45" />
        </div>
    );
}

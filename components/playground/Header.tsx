"use client";

import { motion } from "framer-motion";

/**
 * Header Component
 * Fixed header with CSS typographic logo
 * No external images - pure CSS branding
 */
export default function Header() {
    return (
        <motion.header
            className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
            style={{
                background: 'rgba(0, 0, 0, 0.6)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
            }}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo Section */}
                <div className="flex flex-col">
                    {/* Main Logo */}
                    <h1
                        className="text-2xl md:text-3xl font-black text-white tracking-tight"
                        style={{
                            textShadow: `
                                0 0 10px rgba(255, 0, 153, 0.8),
                                0 0 20px rgba(255, 0, 153, 0.6),
                                0 0 30px rgba(255, 0, 153, 0.4),
                                2px 2px 4px rgba(0, 0, 0, 0.5)
                            `
                        }}
                    >
                        MATGO
                    </h1>
                    {/* Subtitle */}
                    <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-[0.2em] font-bold">
                        The Monkey Card Battle
                    </p>
                </div>

                {/* Optional: Navigation or CTA */}
                <motion.a
                    href="#whitelist-form"
                    className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-white border border-[#FF0099]/30 hover:border-[#FF0099] transition-all"
                    style={{
                        background: 'rgba(255, 0, 153, 0.1)',
                    }}
                    whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255,0,153,0.3)' }}
                    whileTap={{ scale: 0.98 }}
                >
                    Pre-Register
                </motion.a>
            </div>
        </motion.header>
    );
}

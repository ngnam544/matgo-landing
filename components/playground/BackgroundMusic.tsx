"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Music } from "lucide-react";

interface BackgroundMusicProps {
    src?: string;
    /** Called when user interacts with page - can be used to sync music start */
    onUserInteraction?: () => void;
}

/**
 * BackgroundMusic Component
 * 
 * Handles background music with browser auto-play policy compliance.
 * Shows a floating unmute button in the bottom-right corner.
 * Music fades in when user clicks unmute OR interacts with the page.
 */
export default function BackgroundMusic({
    src = "/sounds/bg-music.mp3",
}: BackgroundMusicProps) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isMuted, setIsMuted] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showTooltip, setShowTooltip] = useState(true);

    // Initialize audio element
    useEffect(() => {
        const audio = new Audio(src);
        audio.loop = true;
        audio.volume = 0.5; // Set volume directly, no fade-in complexity
        audioRef.current = audio;

        // Try to play immediately if not muted (unlikely but good for reload)
        if (!isMuted) {
            audio.play().catch(e => console.log("Autoplay blocked:", e));
        }

        // Hide tooltip after 5 seconds
        const tooltipTimer = setTimeout(() => setShowTooltip(false), 5000);

        return () => {
            audio.pause();
            audio.src = "";
            clearTimeout(tooltipTimer);
        };
    }, [src]);

    // Simple play function
    const startMusic = async () => {
        if (!audioRef.current) return;
        try {
            audioRef.current.volume = 0.5;
            await audioRef.current.play();
            setIsPlaying(true);
        } catch (error) {
            console.log("Audio play failed:", error);
        }
    };

    // Toggle mute state
    const toggleMute = () => {
        if (!audioRef.current) return;

        if (isMuted) {
            setIsMuted(false);
            startMusic();
        } else {
            setIsMuted(true);
            audioRef.current.pause();
            setIsPlaying(false);
        }
    };

    // Expose a method to trigger music from parent components
    useEffect(() => {
        const handlePageInteraction = () => {
            if (!isPlaying && audioRef.current) {
                // Auto-unmute and start music when card is slapped
                setIsMuted(false);
                startMusic();
            }
        };

        window.addEventListener('matgo-card-slap', handlePageInteraction);

        return () => {
            window.removeEventListener('matgo-card-slap', handlePageInteraction);
        };
    }, [isPlaying]);

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {showTooltip && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-black/80 backdrop-blur-sm rounded-lg text-white text-sm whitespace-nowrap"
                    >
                        <div className="flex items-center gap-2">
                            <Music className="w-4 h-4 text-[#FF0099]" />
                            <span>Click for music!</span>
                        </div>
                        {/* Arrow */}
                        <div className="absolute -bottom-1 right-4 w-2 h-2 bg-black/80 rotate-45" />
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={toggleMute}
                className="relative w-14 h-14 rounded-full flex items-center justify-center transition-all"
                style={{
                    background: isMuted
                        ? 'rgba(255,255,255,0.1)'
                        : 'linear-gradient(135deg, #FF0099, #FF0066)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    boxShadow: isMuted
                        ? 'none'
                        : '0 0 30px rgba(255,0,153,0.5)'
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                animate={!isMuted ? {
                    boxShadow: [
                        '0 0 20px rgba(255,0,153,0.4)',
                        '0 0 40px rgba(255,0,153,0.6)',
                        '0 0 20px rgba(255,0,153,0.4)'
                    ]
                } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                {isMuted ? (
                    <VolumeX className="w-6 h-6 text-white/60" />
                ) : (
                    <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                    >
                        <Volume2 className="w-6 h-6 text-white" />
                    </motion.div>
                )}

                {/* Pulse ring when playing */}
                {!isMuted && (
                    <motion.div
                        className="absolute inset-0 rounded-full border-2 border-[#FF0099]"
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                )}
            </motion.button>
        </div>
    );
}

/**
 * Helper function to play the slap sound effect
 * Call this from Hero.tsx when card is clicked
 */
export function playSlapSound() {
    try {
        const audio = new Audio('/sounds/slap.mp3');
        audio.volume = 0.7;
        audio.play().catch(() => {
            // Silently fail if audio can't play
        });
    } catch (error) {
        // Audio not available
    }
}

/**
 * Dispatch custom event to trigger background music
 */
export function triggerBackgroundMusic() {
    window.dispatchEvent(new CustomEvent('matgo-card-slap'));
}

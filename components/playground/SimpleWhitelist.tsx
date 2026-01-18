"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useState } from "react";
import { Loader2, Check, Shield, Users, AlertTriangle } from "lucide-react";
import { useFOMO, FOMODisplay } from "./Counter";

export default function SimpleWhitelist() {
    const [submitted, setSubmitted] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);

    // Shared FOMO state
    const spotsLeft = useFOMO(1500, 142);

    const onSubmit = (data: any) => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
            localStorage.setItem("matgo_lead", JSON.stringify(data));
        }, 1500);
    };

    return (
        <section
            id="whitelist-form"
            className="py-24 px-4 bg-gradient-to-b from-black via-gray-950 to-black relative overflow-hidden"
        >

            {/* Background glow effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF0099] rounded-full opacity-5 blur-3xl pointer-events-none" />

            <div className="max-w-md mx-auto relative">

                {/* FOMO Alert Banner */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-6 p-4 rounded-xl bg-red-900/20 border border-red-500/30 flex items-center gap-3"
                >
                    <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    >
                        <AlertTriangle className="w-6 h-6 text-red-400" />
                    </motion.div>
                    <div className="flex-1">
                        <p className="text-red-400 font-bold text-sm">⚡ Spots Filling Fast!</p>
                        <p className="text-white text-lg font-black">
                            Only <FOMODisplay value={spotsLeft} className="text-red-400 inline" /> Beta Slots remaining
                        </p>
                    </div>
                </motion.div>

                {/* Glassmorphism Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative p-8 rounded-3xl overflow-hidden"
                    style={{
                        background: 'linear-gradient(135deg, rgba(255,0,153,0.1) 0%, rgba(0,255,102,0.05) 100%)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        boxShadow: '0 0 60px rgba(255,0,153,0.15), inset 0 0 60px rgba(255,255,255,0.03)'
                    }}
                >
                    {/* Inner glow border */}
                    <div className="absolute inset-0 rounded-3xl border border-white/5 pointer-events-none" />

                    {/* Header */}
                    <div className="text-center mb-8">
                        <motion.div
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF0099]/20 rounded-full mb-4"
                            animate={{
                                boxShadow: [
                                    '0 0 20px rgba(255,0,153,0.3)',
                                    '0 0 30px rgba(255,0,153,0.5)',
                                    '0 0 20px rgba(255,0,153,0.3)'
                                ]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Shield className="w-4 h-4 text-[#FF0099]" />
                            <span className="text-[#FF0099] text-sm font-bold">BETA SLOTS REMAINING</span>
                        </motion.div>

                        <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
                            GET EARLY ACCESS
                        </h2>
                        <p className="text-gray-400 text-sm">
                            Join the exclusive Pre-Registration to claim your Genesis Allocation
                        </p>
                    </div>

                    {submitted ? (
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-center py-8"
                        >
                            <motion.div
                                className="w-20 h-20 bg-gradient-to-br from-[#00FF66] to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 200 }}
                                style={{
                                    boxShadow: '0 0 40px rgba(0,255,102,0.5)'
                                }}
                            >
                                <Check className="text-black w-10 h-10" strokeWidth={3} />
                            </motion.div>
                            <h3 className="text-2xl font-black text-white mb-2">YOU&apos;RE IN!</h3>
                            <p className="text-gray-400">Check your Telegram for next steps</p>

                            <motion.a
                                href="https://t.me/MatgoChannel"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-[#00FF66] text-black font-bold rounded-full"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Users className="w-5 h-5" />
                                Join Community
                            </motion.a>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            <div className="relative">
                                <input
                                    {...register("username", {
                                        required: "Username is required",
                                        pattern: {
                                            value: /^@?[a-zA-Z0-9_]{5,32}$/,
                                            message: "Enter a valid Telegram username"
                                        }
                                    })}
                                    placeholder="Telegram Username"
                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-500 focus:border-[#00FF66] focus:outline-none focus:ring-2 focus:ring-[#00FF66]/20 transition-all text-lg"
                                />
                                {errors.username && (
                                    <p className="text-red-400 text-sm mt-2">{errors.username.message as string}</p>
                                )}
                            </div>

                            <motion.button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-[#FF0099] to-[#FF0066] hover:from-[#FF0066] hover:to-[#FF0099] text-white font-black text-lg py-4 rounded-xl transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                style={{
                                    boxShadow: '0 0 30px rgba(255,0,153,0.4)'
                                }}
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="animate-spin w-6 h-6" />
                                        Processing...
                                    </>
                                ) : (
                                    "CLAIM 10,000 MATGO POINTS"
                                )}
                            </motion.button>

                            <p className="text-center text-gray-600 text-xs">
                                Join 5,000+ players stacking Points for the Grand Launch
                            </p>
                        </form>
                    )}
                </motion.div>

                {/* Stats below form */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex justify-center gap-8 mt-8 text-center"
                >
                    <div>
                        <p className="text-2xl font-black text-[#FF0099]">5,000+</p>
                        <p className="text-gray-500 text-sm">Registered</p>
                    </div>
                    <div className="w-px bg-gray-800" />
                    <div>
                        <p className="text-2xl font-black text-[#00FF66]">
                            <FOMODisplay value={spotsLeft} />
                        </p>
                        <p className="text-gray-500 text-sm">Beta Slots</p>
                    </div>
                </motion.div>
            </div >
        </section >
    );
}

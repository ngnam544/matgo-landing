"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
    question: string;
    answer: string;
}

interface FAQProps {
    title?: React.ReactNode;
    subtitle?: string;
    faqs?: FAQItem[];
}

export default function FAQ({
    title = <>Common <span className="text-[#00FF66]">Questions</span></>,
    subtitle = "Everything you need to know about Matgo",
    faqs = [
        {
            question: "Do I need to download an app?",
            answer: "Nope! Matgo lives directly inside Telegram. No installs, no updates, no hassle. Just click 'Play' and start slapping cards instantly."
        },
        {
            question: "Can I play with my friends?",
            answer: "Absolutely. You can create a Private Room and send the link to any Telegram chat to challenge your friends for a high-stakes duel."
        },
        {
            question: "What are Matgo Points used for?",
            answer: "Points are the lifeblood of the ecosystem. You need them to enter High-Stakes Arenas, craft rare Card Skins, and qualify for the upcoming Grand Exchange event."
        },
        {
            question: "How do I farm more Points?",
            answer: "Beat opponents! Win matches to steal their Points. You can also complete Daily Missions and invite friends to generate Passive Point Yield."
        },
        {
            question: "Can I exchange my Points?",
            answer: "Yes. Your Points are your property. Later this year, the Exchange Market will open, allowing you to swap Points for exclusive rewards and limited assets."
        }
    ]
}: FAQProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-gradient-to-b from-black via-gray-950 to-black text-white relative overflow-hidden">

            {/* Background */}
            <div className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: 'radial-gradient(circle at 50% 50%, #00FF66 1px, transparent 1px)',
                    backgroundSize: '35px 35px'
                }}
            />

            <div className="relative z-10 px-4 max-w-3xl mx-auto">
                {/* Headline */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl sm:text-4xl font-black mb-4 uppercase">
                        {title}
                    </h2>
                    <p className="text-gray-400">
                        {subtitle}
                    </p>
                </motion.div>

                {/* FAQ Accordion */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="rounded-xl overflow-hidden"
                            style={{
                                background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.1)',
                            }}
                        >
                            {/* Question Button */}
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                            >
                                <span className="font-bold text-lg pr-4">{faq.question}</span>
                                <motion.div
                                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex-shrink-0"
                                >
                                    <ChevronDown className="w-5 h-5 text-[#00FF66]" />
                                </motion.div>
                            </button>

                            {/* Answer */}
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-5 text-gray-300 leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

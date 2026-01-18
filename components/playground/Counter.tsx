"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface CounterProps {
    value: number;
    duration?: number;
    className?: string;
    formatter?: (value: number) => string;
}

/**
 * AnimatedCounter - Displays a number that animates from 0 to the target value
 * Uses Framer Motion's useSpring for smooth easing
 */
export default function Counter({
    value,
    duration = 1.5,
    className = "",
    formatter = (v) => Math.round(v).toLocaleString()
}: CounterProps) {
    const spring = useSpring(0, {
        duration: duration * 1000,
        bounce: 0,
    });

    const displayValue = useTransform(spring, (latest) => formatter(latest));
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        spring.set(value);
    }, [spring, value]);

    useEffect(() => {
        const unsubscribe = displayValue.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = latest;
            }
        });
        return () => unsubscribe();
    }, [displayValue]);

    return (
        <motion.span
            ref={ref}
            className={className}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
        >
            0
        </motion.span>
    );
}

/**
 * FOMOCounter - Displays spots remaining with random decrements
 * Creates urgency by simulating live registrations
 */
/**
 * useFOMO - Hook to manage the decreasing spots count
 * Returns current value to allow synchronization across multiple displays
 */
export function useFOMO(initialValue: number = 1500, minValue: number = 142) {
    const [spots, setSpots] = React.useState(initialValue);

    useEffect(() => {
        const decrementSpots = () => {
            setSpots((current) => {
                if (current <= minValue) return current;
                // Random decrement between 1-3
                const decrement = Math.floor(Math.random() * 3) + 1;
                return Math.max(current - decrement, minValue);
            });
        };

        // Random interval between 3-5 seconds
        const getRandomInterval = () => Math.floor(Math.random() * 2000) + 3000;

        let timeoutId: NodeJS.Timeout;
        const scheduleNext = () => {
            timeoutId = setTimeout(() => {
                decrementSpots();
                scheduleNext();
            }, getRandomInterval());
        };

        scheduleNext();
        return () => clearTimeout(timeoutId);
    }, [minValue]);

    return spots;
}

/**
 * FOMODisplay - Visual component for the spots counter
 * Pulses when the value changes
 */
interface FOMODisplayProps {
    value: number;
    className?: string;
}

export function FOMODisplay({ value, className = "" }: FOMODisplayProps) {
    const [isPulsing, setIsPulsing] = React.useState(false);
    const prevValue = useRef(value);

    // Trigger pulse when value changes
    useEffect(() => {
        if (value !== prevValue.current) {
            setIsPulsing(true);
            const timer = setTimeout(() => setIsPulsing(false), 500);
            prevValue.current = value;
            return () => clearTimeout(timer);
        }
    }, [value]);

    return (
        <motion.span
            className={`font-black ${className}`}
            animate={isPulsing ? {
                scale: [1, 1.15, 1],
                color: ['#FF0099', '#FF3366', '#FF0099']
            } : {}}
            transition={{ duration: 0.3 }}
        >
            {value.toLocaleString()}
        </motion.span>
    );
}

// Need to import React for useState
import React from "react";

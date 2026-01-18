"use client";

import { useEffect, useRef } from "react";

interface TelegramUser {
    id: number;
    first_name: string;
    last_name?: string;
    username?: string;
    photo_url?: string;
    auth_date: number;
    hash: string;
}

interface TelegramWidgetProps {
    botName: string;
    onAuth: (user: TelegramUser) => void;
    className?: string;
}

export default function TelegramWidget({ botName, onAuth, className }: TelegramWidgetProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    // Fallback/Default for this specific deployment
    const finalBotName = botName || "testmonkeykboardbot";

    useEffect(() => {
        if (!containerRef.current) return;

        // Define the global callback function that Telegram widget will call
        // @ts-ignore - Valid mechanism for Telegram Widget
        window.onTelegramAuth = (user: TelegramUser) => {
            onAuth(user);
        };

        const script = document.createElement("script");
        script.src = "https://telegram.org/js/telegram-widget.js?22";
        script.setAttribute("data-telegram-login", finalBotName);
        script.setAttribute("data-size", "large");
        script.setAttribute("data-radius", "4");
        script.setAttribute("data-request-access", "write");
        script.setAttribute("data-userpic", "false");
        script.setAttribute("data-onauth", "onTelegramAuth(user)");
        script.async = true;

        containerRef.current.appendChild(script);

        return () => {
            // Cleanup script & callback
            // @ts-ignore
            delete window.onTelegramAuth;
            if (containerRef.current) {
                containerRef.current.innerHTML = "";
            }
        };
    }, [finalBotName, onAuth]);

    return <div ref={containerRef} className={className} />;
}

"use client";

import { useConsent } from "./ConsentProvider";

interface ConsentPreferencesButtonProps {
    variant?: "footer" | "button";
    label?: string;
}

export function ConsentPreferencesButton({
    variant = "footer",
    label = "Analytics Preferences",
}: ConsentPreferencesButtonProps) {
    const { openPreferences } = useConsent();

    if (variant === "button") {
        return (
            <button
                type="button"
                onClick={openPreferences}
                className="inline-flex items-center justify-center py-2.5 px-5 rounded-lg border-2 border-[#d4af37] bg-gradient-to-b from-[#b58b29] to-[#8c6a1d] hover:from-[#d4af37] hover:to-[#a87d21] text-[#1a0f0a] font-cinzel font-bold text-sm tracking-wide shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
            >
                {label}
            </button>
        );
    }

    return (
        <button
            type="button"
            onClick={openPreferences}
            className="hover:text-white transition-colors underline underline-offset-4 decoration-[#8c6a1d] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
        >
            {label}
        </button>
    );
}

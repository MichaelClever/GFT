"use client";

import dynamic from "next/dynamic";
import { RESEARCH_ARTICLES } from "@/content/research-articles";
import { ResearchArticleView } from "./ResearchArticleView";

const MathEducationBookInner = dynamic(
    () =>
        import("./MathEducationBookInner").then(
            (mod) => mod.MathEducationBookInner
        ),
    {
        ssr: false,
        loading: () => (
            <div className="w-[480px] max-w-full h-[650px] bg-[#101b33] rounded-r-xl border-[5px] border-[#a3b1c6] shadow-[20px_20px_40px_rgba(0,0,0,0.8)] flex items-center justify-center animate-pulse">
                <div className="text-[#a3b1c6] font-cinzel text-xl">
                    Opening Volume...
                </div>
            </div>
        ),
    }
);

export function MathEducationBookWrapper() {
    return (
        <ResearchArticleView
            article={RESEARCH_ARTICLES["math-education-in-america"]}
            renderBook={() => <MathEducationBookInner />}
        />
    );
}

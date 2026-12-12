"use client";

import dynamic from "next/dynamic";
import { RESEARCH_ARTICLES } from "@/content/research-articles";
import { ResearchArticleView } from "./ResearchArticleView";

const GamesGodsGradesBookInner = dynamic(
    () =>
        import("./GamesGodsGradesBookInner").then(
            (mod) => mod.GamesGodsGradesBookInner
        ),
    {
        ssr: false,
        loading: () => (
            <div className="w-[480px] max-w-full h-[650px] bg-[#381116] rounded-r-xl border-[5px] border-[#e0a2a5] shadow-[20px_20px_40px_rgba(0,0,0,0.8)] flex items-center justify-center animate-pulse">
                <div className="text-[#e0a2a5] font-cinzel text-xl">
                    Opening Volume...
                </div>
            </div>
        ),
    }
);

export function GamesGodsGradesBookWrapper() {
    return (
        <ResearchArticleView
            article={RESEARCH_ARTICLES["games-gods-grades"]}
            renderBook={() => <GamesGodsGradesBookInner />}
        />
    );
}

"use client";

import dynamic from "next/dynamic";
import { RESEARCH_ARTICLES } from "@/content/research-articles";
import { ResearchArticleView } from "./ResearchArticleView";

const NakedMathBookInner = dynamic(
    () =>
        import("./NakedMathBookInner").then((mod) => mod.NakedMathBookInner),
    {
        ssr: false,
        loading: () => (
            <div className="w-[480px] max-w-full h-[650px] bg-[#2c1d12] rounded-r-xl border-[5px] border-[#d4af37] shadow-[20px_20px_40px_rgba(0,0,0,0.8)] flex items-center justify-center animate-pulse">
                <div className="text-[#d4af37] font-cinzel text-xl">
                    Opening Volume...
                </div>
            </div>
        ),
    }
);

export function NakedMathBookWrapper() {
    return (
        <ResearchArticleView
            article={RESEARCH_ARTICLES["naked-math"]}
            renderBook={() => <NakedMathBookInner />}
        />
    );
}

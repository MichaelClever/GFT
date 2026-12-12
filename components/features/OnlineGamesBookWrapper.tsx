"use client";

import dynamic from "next/dynamic";
import { RESEARCH_ARTICLES } from "@/content/research-articles";
import { ResearchArticleView } from "./ResearchArticleView";

const OnlineGamesBookInner = dynamic(
    () =>
        import("./OnlineGamesBookInner").then(
            (mod) => mod.OnlineGamesBookInner
        ),
    {
        ssr: false,
        loading: () => (
            <div className="w-[480px] max-w-full h-[650px] bg-[#1b2b1d] rounded-r-xl border-[5px] border-[#b59a6d] shadow-[20px_20px_40px_rgba(0,0,0,0.8)] flex items-center justify-center animate-pulse">
                <div className="text-[#b59a6d] font-cinzel text-xl">
                    Opening Volume...
                </div>
            </div>
        ),
    }
);

export function OnlineGamesBookWrapper() {
    return (
        <ResearchArticleView
            article={RESEARCH_ARTICLES["online-games"]}
            renderBook={() => <OnlineGamesBookInner />}
        />
    );
}

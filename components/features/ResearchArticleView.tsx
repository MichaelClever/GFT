"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, FileText } from "lucide-react";
import {
    ResearchArticle,
    ResearchContentBlock,
    ResearchThemeKey,
} from "@/content/research-articles";

interface ResearchArticleViewProps {
    article: ResearchArticle;
    renderBook: () => React.ReactNode;
}

const THEME_STYLES: Record<
    ResearchThemeKey,
    {
        articleBorder: string;
        headingText: string;
        accentRule: string;
        quoteBg: string;
        quoteBorder: string;
        calloutBg: string;
        calloutBorder: string;
        contactBg: string;
        contactBorder: string;
        activeBtn: string;
        inactiveBtn: string;
    }
> = {
    mahogany: {
        articleBorder: "border-[#8c6a1d]",
        headingText: "text-[#5c3a21]",
        accentRule: "bg-[#d4af37]",
        quoteBg: "bg-[#d4af37]/15",
        quoteBorder: "border-[#8c6a1d]",
        calloutBg: "bg-[#d4af37]/15",
        calloutBorder: "border-[#d4af37]",
        contactBg: "bg-[#d4af37]/20",
        contactBorder: "border-[#8c6a1d]/40",
        activeBtn: "bg-gradient-to-b from-[#d4af37] to-[#9b7420] text-[#1a0f0a] border-[#f3e5ab]",
        inactiveBtn: "bg-[#1a0f0a]/90 text-[#f3e5ab] border-[#8c6a1d] hover:border-[#d4af37] hover:bg-[#2a1b12]",
    },
    navy: {
        articleBorder: "border-[#a3b1c6]",
        headingText: "text-[#253f75]",
        accentRule: "bg-[#a3b1c6]",
        quoteBg: "bg-[#253f75]/10",
        quoteBorder: "border-[#253f75]",
        calloutBg: "bg-[#a3b1c6]/20",
        calloutBorder: "border-[#253f75]",
        contactBg: "bg-[#a3b1c6]/20",
        contactBorder: "border-[#253f75]/40",
        activeBtn: "bg-gradient-to-b from-[#d4af37] to-[#9b7420] text-[#1a0f0a] border-[#f3e5ab]",
        inactiveBtn: "bg-[#101b33]/90 text-[#e2e8f0] border-[#a3b1c6]/70 hover:border-[#f8fafc] hover:bg-[#1b2c4e]",
    },
    amber: {
        articleBorder: "border-[#d4af37]",
        headingText: "text-[#5c3a21]",
        accentRule: "bg-[#d4af37]",
        quoteBg: "bg-[#d4af37]/15",
        quoteBorder: "border-[#d4af37]",
        calloutBg: "bg-[#d4af37]/15",
        calloutBorder: "border-[#8c6a1d]",
        contactBg: "bg-[#d4af37]/20",
        contactBorder: "border-[#d4af37]/50",
        activeBtn: "bg-gradient-to-b from-[#d4af37] to-[#9b7420] text-[#1a0f0a] border-[#f3e5ab]",
        inactiveBtn: "bg-[#2c1d12]/90 text-[#f3e5ab] border-[#8c6a1d] hover:border-[#d4af37] hover:bg-[#3a2518]",
    },
    forest: {
        articleBorder: "border-[#b59a6d]",
        headingText: "text-[#1d331f]",
        accentRule: "bg-[#b59a6d]",
        quoteBg: "bg-[#b59a6d]/20",
        quoteBorder: "border-[#1d331f]",
        calloutBg: "bg-[#1d331f]/10",
        calloutBorder: "border-[#1d331f]",
        contactBg: "bg-[#1d331f]/10",
        contactBorder: "border-[#1d331f]/30",
        activeBtn: "bg-gradient-to-b from-[#d4af37] to-[#9b7420] text-[#1a0f0a] border-[#f3e5ab]",
        inactiveBtn: "bg-[#1b2b1d]/90 text-[#f1e5d1] border-[#b59a6d]/80 hover:border-[#fdf5d3] hover:bg-[#253f28]",
    },
    crimson: {
        articleBorder: "border-[#e0a2a5]",
        headingText: "text-[#702931]",
        accentRule: "bg-[#e0a2a5]",
        quoteBg: "bg-[#e0a2a5]/20",
        quoteBorder: "border-[#702931]",
        calloutBg: "bg-[#702931]/10",
        calloutBorder: "border-[#702931]",
        contactBg: "bg-[#702931]/10",
        contactBorder: "border-[#702931]/30",
        activeBtn: "bg-gradient-to-b from-[#d4af37] to-[#9b7420] text-[#1a0f0a] border-[#f3e5ab]",
        inactiveBtn: "bg-[#381116]/90 text-[#fce8e9] border-[#e0a2a5]/70 hover:border-[#fce8e9] hover:bg-[#521a22]",
    },
};

function renderBlock(
    block: ResearchContentBlock,
    index: number,
    theme: (typeof THEME_STYLES)[ResearchThemeKey]
) {
    switch (block.type) {
        case "heading":
            if (block.level === 2) {
                return (
                    <h2
                        key={index}
                        className={`font-cinzel-decorative text-xl sm:text-2xl font-bold pt-4 ${theme.headingText}`}
                    >
                        {block.text}
                    </h2>
                );
            }
            return (
                <h3
                    key={index}
                    className={`font-cinzel text-lg sm:text-xl font-bold pt-2 ${theme.headingText}`}
                >
                    {block.text}
                </h3>
            );

        case "paragraph":
            return (
                <p
                    key={index}
                    className={`text-base sm:text-[1.1rem] leading-relaxed ${
                        block.emphasize
                            ? `font-bold ${theme.headingText}`
                            : "text-[#3a1d10]"
                    }`}
                >
                    {block.text}
                </p>
            );

        case "quote":
            return (
                <blockquote
                    key={index}
                    className={`${theme.quoteBg} border-l-4 ${theme.quoteBorder} rounded-r-lg p-5 sm:p-6 shadow-inner space-y-2`}
                >
                    <p className={`text-base sm:text-lg italic font-semibold leading-relaxed ${theme.headingText}`}>
                        {block.text}
                    </p>
                    {block.caption && (
                        <p className="text-sm sm:text-base font-bold text-[#3a1d10]">
                            {block.caption}
                        </p>
                    )}
                </blockquote>
            );

        case "callout":
            return (
                <div
                    key={index}
                    className={`${theme.calloutBg} border-l-4 ${theme.calloutBorder} rounded-r-lg p-5 sm:p-6 shadow-inner space-y-3`}
                >
                    {block.title && (
                        <h3 className={`font-cinzel-decorative text-lg sm:text-xl font-bold ${theme.headingText}`}>
                            {block.title}
                        </h3>
                    )}
                    {block.paragraphs.map((p, pIdx) => (
                        <p
                            key={pIdx}
                            className="text-base sm:text-[1.05rem] leading-relaxed text-[#3a1d10] font-medium"
                        >
                            {p}
                        </p>
                    ))}
                </div>
            );

        case "list":
            return (
                <ul
                    key={index}
                    className={`list-disc pl-6 sm:pl-8 space-y-2 text-base sm:text-[1.08rem] font-medium ${theme.headingText}`}
                >
                    {block.items.map((item, itemIdx) => (
                        <li key={itemIdx}>{item}</li>
                    ))}
                </ul>
            );

        case "citations":
            return (
                <div
                    key={index}
                    className="border-t border-[#8c6a1d]/30 pt-6 space-y-2"
                >
                    <h2 className={`font-cinzel text-base sm:text-lg font-bold uppercase ${theme.headingText}`}>
                        {block.heading}
                    </h2>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3a1d10]/85 break-all min-w-0">
                        {block.urls.map((url, uIdx) => (
                            <li key={uIdx} className="break-all [overflow-wrap:anywhere]">{url}</li>
                        ))}
                    </ul>
                </div>
            );

        case "contact":
            return (
                <div
                    key={index}
                    className={`${theme.contactBg} border ${theme.contactBorder} rounded-lg p-6 text-center shadow-inner space-y-2`}
                >
                    {block.heading && (
                        <h2 className={`font-cinzel-decorative text-xl sm:text-2xl font-bold mb-2 ${theme.headingText}`}>
                            {block.heading}
                        </h2>
                    )}
                    {block.lines.map((line, lIdx) => (
                        <p
                            key={lIdx}
                            className="text-base sm:text-[1.05rem] leading-relaxed text-[#3a1d10] font-medium"
                        >
                            {line}
                        </p>
                    ))}
                    {block.linkUrl && block.linkLabel && (
                        <p className="pt-1">
                            <Link
                                href="/"
                                className={`font-bold underline underline-offset-4 hover:opacity-80 ${theme.headingText}`}
                            >
                                {block.linkLabel}
                            </Link>
                        </p>
                    )}
                </div>
            );
    }
}

export function ResearchArticleView({
    article,
    renderBook,
}: ResearchArticleViewProps) {
    // Default to Interactive Book mode while keeping the full semantic Reading View <article>
    // permanently mounted in both the exported static HTML and hydrated DOM inside a standard
    // WAI-ARIA tabpanel (with a CSS <noscript> fallback for visitors without JavaScript).
    const [activeTab, setActiveTab] = useState<"book" | "reading">("book");
    const topRef = useRef<HTMLDivElement>(null);
    const bookTabRef = useRef<HTMLButtonElement>(null);
    const readingTabRef = useRef<HTMLButtonElement>(null);
    const theme = THEME_STYLES[article.theme];

    const selectTab = (next: "book" | "reading", options?: { focusTab?: boolean; scrollTop?: boolean }) => {
        setActiveTab(next);
        if (options?.focusTab) {
            (next === "book" ? bookTabRef : readingTabRef).current?.focus();
        }
        if (options?.scrollTop) {
            topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            selectTab(activeTab === "book" ? "reading" : "book", { focusTab: true });
        } else if (e.key === "Home") {
            e.preventDefault();
            selectTab("book", { focusTab: true });
        } else if (e.key === "End") {
            e.preventDefault();
            selectTab("reading", { focusTab: true });
        }
    };

    return (
        <div ref={topRef} className="relative w-full min-w-0 flex flex-col items-center">
            {/* Progressive enhancement fallback: when JavaScript is disabled, show the full
                readable article and hide the JS-only interactive flipbook and view controls.
                Includes @layer base override so #panel-reading[hidden] beats Tailwind v4 Preflight's
                layered [hidden] { display: none !important } rule under CSS Cascade Layers. */}
            <noscript>
                <style>{`
                    #panel-book, [data-research-js-only] { display: none !important; }
                    #panel-reading[hidden] { display: block !important; }
                    @layer base {
                        #panel-reading[hidden] { display: block !important; }
                    }
                `}</style>
            </noscript>

            {/* Navigation & View Switcher Bar */}
            <div className="w-full max-w-4xl mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 px-2 sm:px-4">
                <Link
                    href="/research"
                    className="flex items-center text-[#d4af37] hover:text-[#f3e5ab] transition-colors font-cinzel tracking-wider group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
                >
                    <ArrowLeft className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
                    Back to Library
                </Link>

                <div
                    role="tablist"
                    aria-label="Choose reading format"
                    data-research-js-only=""
                    className="inline-flex rounded-lg overflow-hidden shadow-lg border border-[#8c6a1d]/70"
                >
                    <button
                        ref={bookTabRef}
                        id="tab-book"
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "book"}
                        aria-controls="panel-book"
                        tabIndex={activeTab === "book" ? 0 : -1}
                        onClick={() => selectTab("book")}
                        onKeyDown={handleTabKeyDown}
                        className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-cinzel font-bold tracking-wide border-r border-[#8c6a1d]/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3] ${
                            activeTab === "book" ? theme.activeBtn : theme.inactiveBtn
                        }`}
                    >
                        <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Interactive Book
                    </button>
                    <button
                        ref={readingTabRef}
                        id="tab-reading"
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "reading"}
                        aria-controls="panel-reading"
                        tabIndex={activeTab === "reading" ? 0 : -1}
                        onClick={() => selectTab("reading")}
                        onKeyDown={handleTabKeyDown}
                        className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-cinzel font-bold tracking-wide transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3] ${
                            activeTab === "reading" ? theme.activeBtn : theme.inactiveBtn
                        }`}
                    >
                        <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Reading View
                    </button>
                </div>
            </div>

            {/* Single Semantic Page Title Header (always present in static HTML, never duplicated) */}
            <header className="w-full max-w-4xl text-center px-4 mb-8">
                <p className="font-cinzel text-xs sm:text-sm uppercase tracking-[0.2em] text-[#d4af37] mb-2">
                    Research Library &bull; Volume {article.volumeNumber}
                </p>
                <h1 className="font-cinzel-decorative text-3xl sm:text-4xl md:text-5xl font-bold text-[#f3e5ab] drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)] leading-tight">
                    {article.title}
                </h1>
                {article.subtitle && (
                    <p className="font-lora italic text-lg sm:text-xl text-[#f1e5d1]/90 mt-3">
                        {article.subtitle}
                    </p>
                )}
                {article.byline && (
                    <p className="font-cinzel text-sm sm:text-base text-[#d4af37] tracking-wider mt-3">
                        {article.byline}
                    </p>
                )}
                <div className={`w-28 h-1 ${theme.accentRule} mx-auto mt-5 rounded-full opacity-80 shadow-[0_0_12px_rgba(212,175,55,0.4)]`} />
            </header>

            {/* Tab Panel 1: Interactive 3D Book (default active view) */}
            <div
                id="panel-book"
                role="tabpanel"
                aria-labelledby="tab-book"
                hidden={activeTab !== "book"}
                tabIndex={activeTab === "book" ? 0 : undefined}
                className="w-full focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fdf5d3]"
            >
                <div className="relative w-full min-h-[460px] md:min-h-[650px] flex flex-col items-center">
                    {/* Interactive 3D Book Container with Podium */}
                    <div className="relative w-full max-w-[1000px] flex justify-center items-center py-4 sm:py-10 px-0 sm:px-4">
                        {activeTab === "book" ? renderBook() : null}
                        <div className="absolute bottom-4 w-3/4 max-w-[800px] h-6 bg-black/40 blur-xl rounded-[100%] z-0 pointer-events-none" />
                    </div>

                    <div className="mt-6 text-center px-4 max-w-2xl space-y-3">
                        <p className="font-lora italic text-[#d4af37] opacity-90 text-sm md:text-base">
                            Click the corners or drag the pages to read.{" "}
                            <br className="md:hidden" /> Best experienced on a larger screen.
                        </p>
                        <button
                            type="button"
                            data-research-js-only=""
                            onClick={() => selectTab("reading", { scrollTop: true })}
                            className="inline-flex items-center gap-2 text-sm font-cinzel text-[#f3e5ab] underline underline-offset-4 decoration-[#d4af37] hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
                        >
                            <FileText className="w-4 h-4" aria-hidden="true" />
                            Switch to Standard Reading View
                        </button>
                    </div>
                </div>
            </div>

            {/* Tab Panel 2: Conventional Semantic Reading View (always kept in static HTML and hydrated DOM) */}
            <div
                id="panel-reading"
                role="tabpanel"
                aria-labelledby="tab-reading"
                hidden={activeTab !== "reading"}
                tabIndex={activeTab === "reading" ? 0 : undefined}
                className="w-full min-w-0 max-w-4xl mx-auto focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fdf5d3]"
            >
                <article
                    aria-label={article.title}
                    className={`w-full min-w-0 overflow-x-hidden bg-[#fdf5d3] text-[#3a1d10] border-[3px] ${theme.articleBorder} rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_0_24px_rgba(0,0,0,0.12)] px-6 py-8 sm:px-10 sm:py-12 md:px-14 md:py-14 font-lora space-y-6`}
                >
                    {article.blocks.map((block, index) =>
                        renderBlock(block, index, theme)
                    )}

                    <footer className="pt-8 mt-8 border-t border-[#8c6a1d]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <Link
                            href="/research"
                            className={`font-cinzel font-bold text-sm tracking-wide underline underline-offset-4 hover:opacity-80 ${theme.headingText}`}
                        >
                            &larr; Return to The Research Library
                        </Link>
                        <button
                            type="button"
                            data-research-js-only=""
                            onClick={() => selectTab("book", { scrollTop: true })}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border-2 border-[#8c6a1d] bg-[#1a0f0a] hover:bg-[#2a1b12] text-[#f3e5ab] font-cinzel font-bold text-sm tracking-wide transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5c3a21]"
                        >
                            <BookOpen className="w-4 h-4" aria-hidden="true" />
                            Open Interactive Book View
                        </button>
                    </footer>
                </article>
            </div>
        </div>
    );
}

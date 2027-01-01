"use client";

import React, { useState, useEffect } from "react";
import { watchVimeoEnd } from "./watchVimeoEnd";
import { createPortal } from "react-dom";

interface ProductMediaPanelProps {
    title: string;
    imageSrc: string;
    detailsVideoUrl?: string;
    howToPlayVideoUrl?: string;
}

export function ProductMediaPanel({
    title,
    imageSrc,
    detailsVideoUrl,
    howToPlayVideoUrl,
}: ProductMediaPanelProps) {
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [activeVideo, setActiveVideo] = useState<{
        url: string;
        label: string;
        isIntro: boolean;
    } | null>(null);
    const introRef = React.useCallback((frame: HTMLIFrameElement | null) =>
        watchVimeoEnd(frame, () => setActiveVideo(null)), []);
    const [modalMounted, setModalMounted] = useState(false);

    const anyModalOpen = isLightboxOpen || Boolean(activeVideo);

    useEffect(() => {
        if (!anyModalOpen) {
            setModalMounted(false);
            return;
        }

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const timer = setTimeout(() => setModalMounted(true), 10);
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsLightboxOpen(false);
                setActiveVideo(null);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => {
            clearTimeout(timer);
            window.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = prevOverflow;
        };
    }, [anyModalOpen]);

    const hasVideos = Boolean(detailsVideoUrl || howToPlayVideoUrl);
    const canPortal = typeof document !== "undefined";

    return (
        <div className="flex flex-col gap-4">
            {/* Product Photograph (Click to Enlarge) */}
            <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label={`Enlarge ${title} product image`}
                className="relative w-full aspect-[4/3] rounded-xl border-2 border-[#8c6a1d] cursor-pointer group overflow-hidden bg-gradient-to-b from-[#1a0f0a] to-black p-1 pb-0 shadow-[0_8px_30px_rgba(0,0,0,0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
            >
                <img
                    src={imageSrc}
                    alt={title}
                    className="w-full h-full object-cover object-bottom rounded-t-lg transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 text-[#f3e5ab] font-lora font-bold tracking-wider drop-shadow-md bg-black/75 px-5 py-2.5 rounded-full border border-[#d4af37]/60 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 backdrop-blur-sm text-sm">
                        Click to enlarge
                    </span>
                </span>
            </button>

            {/* Single Instructional Video Control Row (Click-triggered modals only) */}
            {hasVideos && (
                <div
                    className={`grid gap-3 ${
                        detailsVideoUrl && howToPlayVideoUrl
                            ? "grid-cols-2"
                            : "grid-cols-1"
                    }`}
                >
                    {detailsVideoUrl && (
                        <button
                            type="button"
                            onClick={() =>
                                setActiveVideo({
                                    url: detailsVideoUrl,
                                    isIntro: true,
                                    label: `${title} — Introduction Video`,
                                })
                            }
                            className="py-3 px-4 bg-[#1a0f0a]/95 border border-[#d4af37] border-b-2 text-[#d4af37] font-lora font-bold rounded-lg hover:bg-[#d4af37]/20 hover:text-[#fdf5d3] transition-colors shadow-inner text-sm md:text-base tracking-wide cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
                        >
                            Introduction Video
                        </button>
                    )}
                    {howToPlayVideoUrl && (
                        <button
                            type="button"
                            onClick={() =>
                                setActiveVideo({
                                    url: howToPlayVideoUrl,
                                    isIntro: false,
                                    label: `${title} — How to Play Video`,
                                })
                            }
                            className="py-3 px-4 bg-[#1a0f0a]/95 border border-[#d4af37] border-b-2 text-[#d4af37] font-lora font-bold rounded-lg hover:bg-[#d4af37]/20 hover:text-[#fdf5d3] transition-colors shadow-inner text-sm md:text-base tracking-wide cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
                        >
                            How to Play Video
                        </button>
                    )}
                </div>
            )}

            {/* Image Lightbox Modal — Portaled to document.body above sticky Navbar (z-90) */}
            {canPortal &&
                isLightboxOpen &&
                createPortal(
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${title} enlarged image`}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8 lg:p-12 overflow-hidden"
                    >
                        <div
                            className={`absolute inset-0 bg-black/95 backdrop-blur-md cursor-pointer transition-opacity duration-500 ease-in-out ${
                                modalMounted ? "opacity-100" : "opacity-0"
                            }`}
                            onClick={() => setIsLightboxOpen(false)}
                        />
                        <button
                            type="button"
                            aria-label="Close enlarged image"
                            onClick={() => setIsLightboxOpen(false)}
                            className={`fixed top-4 right-4 sm:top-6 sm:right-6 z-[210] w-12 h-12 bg-[#1a0f0a] border-2 border-[#d4af37] text-[#d4af37] rounded-full flex items-center justify-center text-2xl font-bold hover:bg-[#d4af37] hover:text-black transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.4)] cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3] ${
                                modalMounted ? "opacity-100" : "opacity-0"
                            }`}
                        >
                            ✕
                        </button>
                        <div className="relative z-[205] w-full h-full max-w-6xl flex items-center justify-center pointer-events-none pt-10 sm:pt-0">
                            <img
                                src={imageSrc}
                                alt={title}
                                className={`max-w-full max-h-full object-contain pointer-events-auto rounded shadow-[0_0_80px_rgba(212,175,55,0.25)] ring-1 ring-[#8c6a1d]/50 transition-all duration-500 ease-out transform ${
                                    modalMounted
                                        ? "scale-100 opacity-100"
                                        : "scale-95 opacity-0"
                                }`}
                            />
                        </div>
                    </div>,
                    document.body
                )}

            {/* Video Lightbox Modal — Portaled to document.body above sticky Navbar (z-90) */}
            {canPortal &&
                activeVideo &&
                createPortal(
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={activeVideo.label}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8 lg:p-12 overflow-hidden"
                    >
                        <div
                            className={`absolute inset-0 bg-black/95 backdrop-blur-md cursor-pointer transition-opacity duration-500 ease-in-out ${
                                modalMounted ? "opacity-100" : "opacity-0"
                            }`}
                            onClick={() => setActiveVideo(null)}
                        />
                        <button
                            type="button"
                            aria-label="Close video modal"
                            onClick={() => setActiveVideo(null)}
                            className={`fixed top-4 right-4 sm:top-6 sm:right-6 z-[210] w-12 h-12 bg-[#1a0f0a] border-2 border-[#d4af37] text-[#d4af37] rounded-full flex items-center justify-center text-2xl font-bold hover:bg-[#d4af37] hover:text-black transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.4)] cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3] ${
                                modalMounted ? "opacity-100" : "opacity-0"
                            }`}
                        >
                            ✕
                        </button>
                        <div className="relative z-[205] w-full max-w-5xl aspect-video flex items-center justify-center pointer-events-none">
                            <iframe
                                ref={activeVideo.isIntro ? introRef : undefined}
                                src={activeVideo.url}
                                title={activeVideo.label}
                                className={`w-full h-full pointer-events-auto rounded shadow-[0_0_80px_rgba(212,175,55,0.25)] ring-1 ring-[#8c6a1d]/50 transition-all duration-500 ease-out transform ${
                                    modalMounted
                                        ? "scale-100 opacity-100"
                                        : "scale-95 opacity-0"
                                }`}
                                frameBorder="0"
                                allow="autoplay; fullscreen; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </div>,
                    document.body
                )}
        </div>
    );
}

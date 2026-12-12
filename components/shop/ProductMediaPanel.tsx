"use client";

import React, { useState, useEffect } from "react";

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
    } | null>(null);
    const [modalMounted, setModalMounted] = useState(false);

    const anyModalOpen = isLightboxOpen || Boolean(activeVideo);

    useEffect(() => {
        if (!anyModalOpen) {
            setModalMounted(false);
            return;
        }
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
        };
    }, [anyModalOpen]);

    const hasVideos = Boolean(detailsVideoUrl || howToPlayVideoUrl);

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

            {/* Image Lightbox Modal */}
            {isLightboxOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${title} enlarged image`}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 lg:p-12"
                >
                    <div
                        className={`absolute inset-0 bg-black/95 backdrop-blur-md cursor-pointer transition-opacity duration-500 ease-in-out ${
                            modalMounted ? "opacity-100" : "opacity-0"
                        }`}
                        onClick={() => setIsLightboxOpen(false)}
                    />
                    <div className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none">
                        <div className="relative w-full h-full max-w-6xl flex items-center justify-center">
                            <img
                                src={imageSrc}
                                alt={title}
                                className={`max-w-full max-h-full object-contain pointer-events-auto rounded shadow-[0_0_80px_rgba(212,175,55,0.25)] ring-1 ring-[#8c6a1d]/50 transition-all duration-500 ease-out transform ${
                                    modalMounted
                                        ? "scale-100 opacity-100"
                                        : "scale-95 opacity-0"
                                }`}
                            />
                            <button
                                type="button"
                                aria-label="Close enlarged image"
                                onClick={() => setIsLightboxOpen(false)}
                                className={`absolute top-2 right-2 md:top-0 md:right-0 w-12 h-12 bg-[#1a0f0a] border-2 border-[#d4af37] text-[#d4af37] rounded-full flex items-center justify-center text-2xl font-bold hover:bg-[#d4af37] hover:text-black transition-all duration-300 pointer-events-auto shadow-[0_0_30px_rgba(212,175,55,0.4)] cursor-pointer ${
                                    modalMounted ? "opacity-100" : "opacity-0"
                                }`}
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Video Lightbox Modal */}
            {activeVideo && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={activeVideo.label}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 lg:p-12"
                >
                    <div
                        className={`absolute inset-0 bg-black/95 backdrop-blur-md cursor-pointer transition-opacity duration-500 ease-in-out ${
                            modalMounted ? "opacity-100" : "opacity-0"
                        }`}
                        onClick={() => setActiveVideo(null)}
                    />
                    <div className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none">
                        <div className="relative w-full max-w-5xl aspect-video flex items-center justify-center">
                            <iframe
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
                            <button
                                type="button"
                                aria-label="Close video modal"
                                onClick={() => setActiveVideo(null)}
                                className={`absolute -top-12 right-0 md:-top-6 md:-right-12 w-12 h-12 bg-[#1a0f0a] border-2 border-[#d4af37] text-[#d4af37] rounded-full flex items-center justify-center text-2xl font-bold hover:bg-[#d4af37] hover:text-black transition-all duration-300 pointer-events-auto shadow-[0_0_30px_rgba(212,175,55,0.4)] cursor-pointer ${
                                    modalMounted ? "opacity-100" : "opacity-0"
                                }`}
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

"use client";

import React, { useState, useEffect, useId } from 'react';
import { AddToCartButton } from './AddToCartButton';
import { ProductSelection, ProductVariant } from '@/lib/shopify/productMap';

interface ProductCardProps {
    title: string;
    imageSrc: string;
    description?: string;
    howToPlayVideoUrl?: string;
    detailsVideoUrl?: string;
    titlePopupText?: string;
    shopifyMerchandiseId?: string;
    requiresSelections?: boolean;
    selections?: ProductSelection[];
    price?: string;
    hideInfoButtons?: boolean;
    variants?: ProductVariant[];
    imageLoading?: "eager" | "lazy";
}

export function ProductCard({ title, imageSrc, description, howToPlayVideoUrl, detailsVideoUrl, titlePopupText, shopifyMerchandiseId, requiresSelections, selections, price, hideInfoButtons, variants, imageLoading = "eager" }: ProductCardProps) {
    const controlId = useId();

    const getDisplayTitle = (t: string) => {
        if (t === "EQUATIONS: The Game of Creative Mathematics" || t === "EQUATIONS - The Game of Creative Mathematics") {
            return "EQUATIONS: The Game of Creative Mathematics by Layman E. Allen (University of Michigan)";
        }
        if (t === "ON-SETS: The Game of Set Theory" || t === "ON-SETS") {
            return "ON-SETS: The Game of Set Theory by Layman E. Allen (University of Michigan), Peter Kugel (M.I.T.) and Martin Owens (Mitre Corporation)";
        }
        if (t.toUpperCase().includes("EQUATIONS MASTERY COLLECTION CD")) {
            return "EQUATIONS CHALLENGE MATCHES: By the Instructional Gaming Group: Layman E. Allen, Layman G. Allen, Michael Clever, Joan Ross, and Cliff Stratton";
        }
        if (t.toUpperCase().includes("WFF 'N PROOF - THE GAME OF MODERN LOGIC") || t.toUpperCase().includes("WFF N' PROOF - THE GAME OF MODERN LOGIC")) {
            return "WFF ’N PROOF: The Game of Modern Logic by Layman E. Allen (University of Michigan)";
        }
        if (t.toUpperCase().includes("WFF - THE BEGINNERS GAME OF MODERN LOGIC")) {
            return "WFF: The Beginners Game of Modern Logic by Layman E. Allen (University of Michigan)";
        }
        if (t.toUpperCase().includes("TAC-TICKLE")) {
            return "TAC-TICKLE: A Challenging Game of Pure Strategy By Harry D. Ruderman (Hunter College)";
        }
        if (t.toUpperCase().includes("QWIK-SANE") || t.toUpperCase().includes("QUIK-SANE")) {
            return "QUIK-SANE: An Intriguing Topological Puzzle by James R. O’Neal (U.S. Treasury Dept, retired)";
        }
        if (t.toUpperCase().includes("LINGUISHTIK")) {
            return "LinguiSHTIK: A Creative Language Game By Robert W. Allen (Director National Academic Games Project)";
        }
        if (t.toUpperCase().includes("ON-WORDS")) {
            return "ON-WORDS: The Game of Word Structures By Professors Layman E. Allen, and Frederick L. Goodman, and Doris Humphrey and Joan Ross (Research Associates, University of Michigan).";
        }
        if (t.toUpperCase().includes("QUERIES")) {
            return "QUERIES 'N THEORIES: The Game of Science and Language By Layman E. Allen, Joan Ross (University of Michigan) and Peter Krugel (M.I.T.)";
        }
        if (t.toUpperCase().includes("PROPAGANDA")) {
            return "THE PROPAGANDA GAME By Robert W. Allen (Director National Academic Games Project) and Lorne Greene (NBC, Paramount Studios).";
        }
        if (t.toUpperCase() === "REAL NUMBERS") {
            return "REAL NUMBERS by Layman E. Allen (University of Michigan)";
        }
        return t.includes(' - ') ? t.split(' - ')[0] : t.split(': ')[0];
    };

    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [isVideoOpen, setIsVideoOpen] = useState(false);
    const [isDetailsVideoOpen, setIsDetailsVideoOpen] = useState(false);
    const [isTitlePopupOpen, setIsTitlePopupOpen] = useState(false);
    const [lightboxMounted, setLightboxMounted] = useState(false);
    const [quantity, setQuantity] = useState<number | string>(1);
    
    // Manage state for Shopify Variants
    const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(variants && variants.length > 0 ? variants[0] : null);
    
    // Manage state for custom selections (e.g., Pick 3)
    const [selectedAttributes, setSelectedAttributes] = useState<{key: string, value: string}[]>([]);

    useEffect(() => {
        if (requiresSelections && selections) {
            setSelectedAttributes(selections.map(s => ({ key: s.name, value: s.defaultOption || "" })));
        }
    }, [requiresSelections, selections]);

    useEffect(() => {
        if (isLightboxOpen || isVideoOpen || isDetailsVideoOpen || isTitlePopupOpen) {
            const timer = setTimeout(() => setLightboxMounted(true), 10);
            return () => clearTimeout(timer);
        } else {
            setLightboxMounted(false);
        }
    }, [isLightboxOpen, isVideoOpen, isDetailsVideoOpen, isTitlePopupOpen]);

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        if (val === "") {
            setQuantity("");
            return;
        }
        
        const numVal = parseInt(val);
        if (!isNaN(numVal) && numVal >= 1) {
            setQuantity(numVal);
        }
    };

    const handleBlur = () => {
        if (quantity === "" || (typeof quantity === 'number' && quantity < 1)) {
            setQuantity(1);
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#1a0f0a]/90 border-[2px] border-[#8c6a1d] rounded-xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.8)] font-lora">
            
            {/* Title Container (Top) */}
            <div 
                className={`bg-[#0a0502] px-4 py-4 md:px-6 text-center shadow-inner flex flex-col justify-center items-center h-[5.5rem] md:h-[6.5rem] ${titlePopupText ? 'cursor-pointer hover:bg-[#1a0f0a] transition-colors relative group' : ''}`}
                onClick={() => { if (titlePopupText) setIsTitlePopupOpen(true); }}
            >
                <h3 className="font-cinzel text-xl md:text-2xl font-bold text-[#f3e5ab] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-tight flex flex-col items-center justify-center">
                    {(title.includes(' - ') || title.includes(': ')) ? (
                        <>
                            <span>{title.includes(' - ') ? title.split(' - ')[0] : title.split(': ')[0] + ':'}</span>
                            <span className="text-[0.65rem] md:text-[0.8rem] mt-1 font-lora italic tracking-wider opacity-90 block">
                                {title.includes(' - ') ? `- ${title.split(' - ')[1]}` : title.split(': ')[1]}
                            </span>
                        </>
                    ) : (
                        <span>{title}</span>
                    )}
                </h3>
                {(selectedVariant?.price || price) && (
                    <div className="text-[#d4af37] font-lora font-bold text-lg mt-1 tracking-wide">
                        ${selectedVariant ? selectedVariant.price : price}
                    </div>
                )}
            </div>

            {/* Image Container */}
            <div 
                className="relative w-full aspect-[4/3] border-y-[2px] border-[#8c6a1d] cursor-pointer group overflow-hidden bg-black p-1 pb-0 bg-gradient-to-b from-[#1a0f0a] to-black"
                onClick={() => setIsLightboxOpen(true)}
            >
                <img 
                    src={imageSrc} 
                    alt={title}
                    loading={imageLoading}
                    className="w-full h-full object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 text-[#f3e5ab] font-bold tracking-wider drop-shadow-md bg-black/70 px-6 py-3 rounded-full border border-[#d4af37]/50 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 backdrop-blur-sm">
                        Click to enlarge
                    </span>
                </div>
            </div>

            {/* Content Container */}
            <div className="flex flex-col flex-1 p-6 md:p-8 bg-gradient-to-b from-[#1a0f0a] to-[#0a0502]">
                
                {description && (
                    <div className="text-[#f1e5d1] text-[1.05rem] mb-8 flex-1 opacity-90 leading-relaxed space-y-4">
                        {description.split(/\\n\\n|\n\n/).map((paragraph, index) => {
                            let body = paragraph;
                            let colon = ":";
                            const prefix = getDisplayTitle(title);

                            if (index === 0) {
                                if (body.startsWith(prefix)) {
                                    body = body.substring(prefix.length).trim();
                                    if (body.startsWith("is a ")) {
                                        colon = "";
                                    } else if (body.startsWith(":")) {
                                        body = body.substring(1).trim();
                                    }
                                }
                                return (
                                    <p key={index}>
                                        <strong className={`text-[#f3e5ab] font-cinzel tracking-wide mr-1 ${prefix.length > 50 ? 'text-[0.9rem] md:text-[0.95rem]' : ''}`}>
                                            {prefix}{colon}
                                        </strong>
                                        {body.split(/\\n|\n/).map((line, i, arr) => (
                                            <React.Fragment key={i}>
                                                {line}
                                                {i < arr.length - 1 && <br />}
                                            </React.Fragment>
                                        ))}
                                    </p>
                                );
                            }
                            return (
                                <p key={index}>
                                    {paragraph.split(/\\n|\n/).map((line, i, arr) => (
                                        <React.Fragment key={i}>
                                            {line}
                                            {i < arr.length - 1 && <br />}
                                        </React.Fragment>
                                    ))}
                                </p>
                            );
                        })}
                    </div>
                )}

                {/* Buttons Container */}
                <div className="flex flex-col space-y-4 mt-auto">
                    {!hideInfoButtons && (
                        <div className="grid grid-cols-2 gap-4">
                            <button 
                                className={`py-3 px-4 bg-[#1a0f0a] border border-[#d4af37] text-[#d4af37] font-bold rounded hover:bg-[#d4af37]/20 transition-colors shadow-inner text-sm md:text-base border-b-2 tracking-wide ${!detailsVideoUrl ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                                onClick={() => { if (detailsVideoUrl) setIsDetailsVideoOpen(true); }}
                            >
                                Introduction
                            </button>
                            <button 
                                className={`py-3 px-4 bg-[#1a0f0a] border border-[#d4af37] text-[#d4af37] font-bold rounded hover:bg-[#d4af37]/20 transition-colors shadow-inner text-sm md:text-base border-b-2 tracking-wide ${!howToPlayVideoUrl ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                                onClick={() => { if (howToPlayVideoUrl) setIsVideoOpen(true); }}
                            >
                                How to Play
                            </button>
                        </div>
                    )}
                    
                    {/* Render Custom Selections (e.g. Pick 3 Special) */}
                    {requiresSelections && selections && (
                        <div className="flex flex-col space-y-3 mb-2">
                            {selections.map((sel, idx) => (
                                <div key={sel.name} className="flex flex-col bg-[#2a1b12] border border-[#8c6a1d] rounded p-2">
                                    <label htmlFor={`${controlId}-selection-${idx}`} className="text-[0.65rem] uppercase tracking-wider text-[#d4af37] font-bold mb-1">
                                        {sel.name}
                                    </label>
                                    <select
                                        id={`${controlId}-selection-${idx}`} 
                                        className="bg-[#1a0f0a] text-[#f1e5d1] border border-[#d4af37]/50 rounded p-1 text-sm focus:outline-none focus:border-[#d4af37]"
                                        value={selectedAttributes.find(a => a.key === sel.name)?.value || ""}
                                        onChange={(e) => {
                                            setSelectedAttributes(prev => {
                                                const newAttrs = [...prev];
                                                const attrIdx = newAttrs.findIndex(a => a.key === sel.name);
                                                if (attrIdx > -1) newAttrs[attrIdx].value = e.target.value;
                                                return newAttrs;
                                            });
                                        }}
                                    >
                                        <option value="" disabled>Select a {sel.name.toLowerCase() === 'format' ? 'format' : 'game'}...</option>
                                        {sel.options.map(opt => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Render Variants Dropdown (e.g. Classroom Set) */}
                    {variants && variants.length > 0 && (
                        <div className="flex flex-col bg-[#2a1b12] border border-[#8c6a1d] rounded p-2 mb-2">
                            <label htmlFor={`${controlId}-variant`} className="text-[0.65rem] uppercase tracking-wider text-[#d4af37] font-bold mb-1">
                                Choose {title.includes(' - ') ? title.split(' - ')[0] : title.split(': ')[0]} Game
                            </label>
                            <select
                                id={`${controlId}-variant`} 
                                className="bg-[#1a0f0a] text-[#f1e5d1] border border-[#d4af37]/50 rounded p-1 text-sm focus:outline-none focus:border-[#d4af37]"
                                value={selectedVariant?.id || ""}
                                onChange={(e) => {
                                    const variant = variants.find(v => v.id === e.target.value);
                                    if (variant) setSelectedVariant(variant);
                                }}
                            >
                                {variants.map(v => (
                                    <option key={v.id} value={v.id}>{v.name}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="flex items-stretch gap-3 w-full pt-2">
                        <div className="flex flex-col justify-center bg-[#2a1b12] border-2 border-[#8c6a1d] rounded overflow-hidden shadow-inner focus-within:border-[#d4af37] transition-colors">
                            <label htmlFor={`${controlId}-quantity`} className="text-[0.6rem] md:text-[0.65rem] uppercase tracking-wider text-[#d4af37] px-2 pt-1 font-bold text-center">
                                How Many
                            </label>
                            <input
                                id={`${controlId}-quantity`}
                                type="number" 
                                min="1" 
                                value={quantity} 
                                onChange={handleQuantityChange}
                                onBlur={handleBlur}
                                className="w-20 md:w-24 bg-transparent text-[#fdf5d3] text-center font-bold text-xl focus:outline-none pb-1 [&::-webkit-outer-spin-button]:opacity-100 [&::-webkit-inner-spin-button]:opacity-100"
                            />
                        </div>
                        {(selectedVariant?.id || shopifyMerchandiseId) ? (
                            <AddToCartButton 
                                merchandiseId={selectedVariant ? selectedVariant.id : shopifyMerchandiseId!} 
                                quantity={typeof quantity === 'number' ? quantity : 1}
                                attributes={selectedAttributes.filter(a => a.value)}
                                disabled={requiresSelections ? selectedAttributes.some(a => !a.value) : false}
                                className="flex-1 font-cinzel text-[1.1rem] md:text-xl py-3 px-4 rounded"
                            />
                        ) : (
                            <button className="cursor-not-allowed opacity-50 flex-1 bg-[#1a0f0a] border border-[#8c6a1d] text-[#8c6a1d] font-cinzel font-bold text-[1.1rem] md:text-xl py-3 px-4 rounded">
                                Coming Soon
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Lightbox Modal */}
            {isLightboxOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 lg:p-12">
                    <div 
                        className={`absolute inset-0 bg-black/95 backdrop-blur-md cursor-pointer transition-opacity duration-500 ease-in-out ${lightboxMounted ? "opacity-100" : "opacity-0"}`}
                        onClick={() => setIsLightboxOpen(false)}
                    />
                    <div className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none">
                        <div className="relative w-full h-full max-w-6xl flex items-center justify-center">
                            <img 
                                src={imageSrc} 
                                alt={title} 
                                className={`max-w-full max-h-full object-contain pointer-events-auto rounded shadow-[0_0_80px_rgba(212,175,55,0.25)] ring-1 ring-[#8c6a1d]/50 transition-all duration-700 ease-out transform ${lightboxMounted ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                            />
                            <button 
                                className={`absolute top-2 right-2 md:top-0 md:right-0 w-12 h-12 bg-[#1a0f0a] border-2 border-[#d4af37] text-[#d4af37] rounded-full flex items-center justify-center text-2xl font-bold hover:bg-[#d4af37] hover:text-black transition-all duration-500 delay-300 pointer-events-auto shadow-[0_0_30px_rgba(212,175,55,0.4)] transform ${lightboxMounted ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                                onClick={() => setIsLightboxOpen(false)}
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Video Lightbox Modal (How to Play) */}
            {isVideoOpen && howToPlayVideoUrl && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 lg:p-12">
                    <div 
                        className={`absolute inset-0 bg-black/95 backdrop-blur-md cursor-pointer transition-opacity duration-500 ease-in-out ${lightboxMounted ? "opacity-100" : "opacity-0"}`}
                        onClick={() => setIsVideoOpen(false)}
                    />
                    <div className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none">
                        <div className="relative w-full max-w-5xl aspect-video flex items-center justify-center">
                            <iframe 
                                src={howToPlayVideoUrl} 
                                className={`w-full h-full pointer-events-auto rounded shadow-[0_0_80px_rgba(212,175,55,0.25)] ring-1 ring-[#8c6a1d]/50 transition-all duration-700 ease-out transform ${lightboxMounted ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                                frameBorder="0" 
                                allow="autoplay; fullscreen; picture-in-picture" 
                                allowFullScreen
                            />
                            <button 
                                className={`absolute -top-12 right-0 md:-top-6 md:-right-12 w-12 h-12 bg-[#1a0f0a] border-2 border-[#d4af37] text-[#d4af37] rounded-full flex items-center justify-center text-2xl font-bold hover:bg-[#d4af37] hover:text-black transition-all duration-500 delay-300 pointer-events-auto shadow-[0_0_30px_rgba(212,175,55,0.4)] transform ${lightboxMounted ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                                onClick={() => setIsVideoOpen(false)}
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Video Lightbox Modal (Details) */}
            {isDetailsVideoOpen && detailsVideoUrl && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 lg:p-12">
                    <div 
                        className={`absolute inset-0 bg-black/95 backdrop-blur-md cursor-pointer transition-opacity duration-500 ease-in-out ${lightboxMounted ? "opacity-100" : "opacity-0"}`}
                        onClick={() => setIsDetailsVideoOpen(false)}
                    />
                    <div className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none">
                        <div className="relative w-full max-w-5xl aspect-video flex items-center justify-center">
                            <iframe 
                                src={detailsVideoUrl} 
                                className={`w-full h-full pointer-events-auto rounded shadow-[0_0_80px_rgba(212,175,55,0.25)] ring-1 ring-[#8c6a1d]/50 transition-all duration-700 ease-out transform ${lightboxMounted ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                                frameBorder="0" 
                                allow="autoplay; fullscreen; picture-in-picture" 
                                allowFullScreen
                            />
                            <button 
                                className={`absolute -top-12 right-0 md:-top-6 md:-right-12 w-12 h-12 bg-[#1a0f0a] border-2 border-[#d4af37] text-[#d4af37] rounded-full flex items-center justify-center text-2xl font-bold hover:bg-[#d4af37] hover:text-black transition-all duration-500 delay-300 pointer-events-auto shadow-[0_0_30px_rgba(212,175,55,0.4)] transform ${lightboxMounted ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                                onClick={() => setIsDetailsVideoOpen(false)}
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Title Text Modal */}
            {isTitlePopupOpen && titlePopupText && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 lg:p-12">
                    <div 
                        className={`absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer transition-opacity duration-500 ease-in-out ${lightboxMounted ? "opacity-100" : "opacity-0"}`}
                        onClick={() => setIsTitlePopupOpen(false)}
                    />
                    <div className={`relative z-10 w-full max-w-3xl bg-[#0a0502]/85 backdrop-blur-xl border-2 border-[#d4af37]/40 rounded-xl shadow-[0_0_100px_rgba(212,175,55,0.15)] overflow-hidden transition-all duration-700 ease-out transform pointer-events-auto flex flex-col ${lightboxMounted ? "scale-100 opacity-100 translate-y-0" : "scale-95 opacity-0 translate-y-8"}`}>
                        
                        <div className="bg-[#1a0f0a] border-b border-[#d4af37]/30 px-6 py-5 flex justify-between items-center shadow-md">
                            <div className="w-10 h-10 shrink-0"></div>
                            <h2 className={`font-cinzel font-bold text-[#f3e5ab] tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] text-center flex-1 ${getDisplayTitle(title).length > 50 ? 'text-lg md:text-xl' : 'text-xl md:text-2xl'}`}>
                                {getDisplayTitle(title)}
                            </h2>
                            <button 
                                className="text-[#d4af37] hover:text-white transition-colors text-2xl leading-none w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 shrink-0"
                                onClick={() => setIsTitlePopupOpen(false)}
                            >
                                ✕
                            </button>
                        </div>

                        <div className="px-6 py-6 md:px-10 md:py-8 max-h-[70vh] overflow-y-auto w-full">
                            <div className="text-[#f1e5d1] text-[1.05rem] md:text-lg leading-relaxed font-lora opacity-90 space-y-6">
                                {titlePopupText.split(/\\n\\n|\n\n/).map((paragraph, index) => (
                                    <p key={index}>
                                        {paragraph.split(/\\n|\n/).map((line, i, arr) => (
                                            <React.Fragment key={i}>
                                                {line}
                                                {i < arr.length - 1 && <br />}
                                            </React.Fragment>
                                        ))}
                                    </p>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
}

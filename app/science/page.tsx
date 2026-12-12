import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductDescriptionsAccordion } from "@/components/shop/ProductDescriptionsAccordion";
import { RelatedResourcesStrip } from "@/components/marketing/RelatedResourcesStrip";
import { getProductByHandle } from "@/lib/shopify/productMap";
export const metadata: Metadata = {
    title: "Scientific Reasoning & Science Games | Games For Thinkers",
    description: "Explore QUERIES ’N THEORIES, an educational science and language game built around scientific reasoning, hypothesis testing, patterns and careful questioning.",
    alternates: {
        canonical: "https://gamesforthinkers.org/science",
    },
    openGraph: {
        title: "Scientific Reasoning & Science Games | Games For Thinkers",
        description: "Explore QUERIES ’N THEORIES, an educational science and language game built around scientific reasoning, hypothesis testing, patterns and careful questioning.",
        url: "https://gamesforthinkers.org/science",
        siteName: "Games For Thinkers",
        type: "website",
    },
    twitter: {
        card: "summary",
        title: "Scientific Reasoning & Science Games | Games For Thinkers",
        description: "Explore QUERIES ’N THEORIES, an educational science and language game built around scientific reasoning, hypothesis testing, patterns and careful questioning.",
    },
};


export default function SciencePage() {
    const qntProduct = getProductByHandle("queries-n-theories-the-game-of-science-and-language");
    return (
        <main className="relative w-full flex-1 flex flex-col font-lora min-h-screen">
            <Navbar />
            
            <div className="flex-1 flex flex-col items-center p-8 md:p-16 max-w-[90rem] mx-auto w-full">
                {/* Header */}
                <div className="text-center mb-6 md:mb-8">
                    <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold text-[#f3e5ab] tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] mb-3">
                        Science Games
                    </h1>
                    <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] mb-3"></div>
                    <p className="max-w-3xl mx-auto text-[#f1e5d1]/90 text-sm md:text-[0.98rem] leading-relaxed mb-3 px-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                        Practice scientific inquiry and hypothesis testing with QUERIES &rsquo;N THEORIES: The Game of Science and Language. Across 13 progressive levels, players design coded transformational languages and construct critical queries to uncover hidden rules—simulating how scientists organize facts, test competing theories, and ask sharper questions.
                    </p>
                    
                    {/* Tooltip trigger */}
                    <div className="relative inline-block cursor-help group">
                        <div className="w-7 h-7 rounded-full border border-[#d4af37]/60 text-[#d4af37] flex items-center justify-center text-sm font-bold font-lora bg-[#1a0f0a]/50 hover:bg-[#d4af37]/20 transition-colors shadow-inner">
                            ?
                        </div>
                        
                        {/* Tooltip content */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 md:w-80 pointer-events-none opacity-0 translate-y-2 group-hover:opacity-100 items-center justify-center flex flex-col group-hover:translate-y-0 transition-all duration-300 z-50">
                            <div className="bg-[#0a0502]/95 backdrop-blur-md border border-[#d4af37]/40 p-4 rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.9)] relative">
                                {/* Upward Arrow */}
                                <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 w-3 h-3 bg-[#0a0502] border-t border-l border-[#d4af37]/40 rotate-45"></div>
                                <p className="text-[#f1e5d1] text-[0.8rem] font-lora italic tracking-wide opacity-90 relative z-10 leading-relaxed text-center">
                                    Click <strong>Product Titles</strong> for descriptions, <strong>How to Play</strong> for how to play videos, <strong>Introduction</strong> for introductory videos, and <strong>Add to Cart</strong> to Shop. Click <strong>image</strong> to zoom product.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-100 fill-mode-both">
                        <ProductCard 
                            title="QUERIES 'N THEORIES - The Game of Science and Language"
                            imageSrc="/qnt.jpeg"
                            howToPlayVideoUrl="https://player.vimeo.com/video/80637279?share=copy&fl=sv&fe=ci&autoplay=1&muted=0"
                            detailsVideoUrl="https://player.vimeo.com/video/1193810331?share=copy&fl=sv&fe=ci&autoplay=1&muted=0"
                            titlePopupText={qntProduct?.description}
                            shopifyMerchandiseId={qntProduct?.id}
                            price={qntProduct?.price}
                        />
                    </div>
                </div>

                <ProductDescriptionsAccordion
                    summaryLabel="Explore Our Game Descriptions"
                    subtitle="Full description & author credits for QUERIES ’N THEORIES"
                    items={[
                        { product: qntProduct, titleOverride: "QUERIES 'N THEORIES - The Game of Science and Language" },
                    ]}
                />

                <RelatedResourcesStrip
                    heading="Continue Exploring Scientific Reasoning"
                    links={[
                        { href: "/play-online", label: "Play Online", description: "try Math Science Quest" },
                        { href: "/research/games-gods-grades", label: "Games, Gods and Grades", description: "essay on QUERIES ’N THEORIES and scientific method" },
                        { href: "/language", label: "Language Games" },
                        { href: "/math", label: "Math Games" },
                        { href: "/specials", label: "Bundles & Specials" },
                    ]}
                />
            </div>
        </main>
    );
}

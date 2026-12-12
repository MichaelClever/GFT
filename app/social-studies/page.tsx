import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductDescriptionsAccordion } from "@/components/shop/ProductDescriptionsAccordion";
import { RelatedResourcesStrip } from "@/components/marketing/RelatedResourcesStrip";
import { getProductByHandle } from "@/lib/shopify/productMap";
export const metadata: Metadata = {
    title: "Media Literacy & Propaganda Games | Games For Thinkers",
    description: "Explore The Propaganda Game, a social studies learning game about persuasion techniques, faulty reasoning, advertising, media literacy and critical thinking.",
    alternates: {
        canonical: "https://gamesforthinkers.org/social-studies",
    },
    openGraph: {
        title: "Media Literacy & Propaganda Games | Games For Thinkers",
        description: "Explore The Propaganda Game, a social studies learning game about persuasion techniques, faulty reasoning, advertising, media literacy and critical thinking.",
        url: "https://gamesforthinkers.org/social-studies",
        siteName: "Games For Thinkers",
        type: "website",
    },
    twitter: {
        card: "summary",
        title: "Media Literacy & Propaganda Games | Games For Thinkers",
        description: "Explore The Propaganda Game, a social studies learning game about persuasion techniques, faulty reasoning, advertising, media literacy and critical thinking.",
    },
};


export default function SocialStudiesPage() {
    const propProduct = getProductByHandle("the-propaganda-game");
    return (
        <main className="relative w-full flex-1 flex flex-col font-lora min-h-screen">
            <Navbar />
            
            <div className="flex-1 flex flex-col items-center p-8 md:p-16 max-w-[90rem] mx-auto w-full">
                {/* Header */}
                <div className="text-center mb-6 md:mb-8">
                    <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold text-[#f3e5ab] tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] mb-3">
                        Social Studies Games
                    </h1>
                    <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] mb-3"></div>
                    <p className="max-w-3xl mx-auto text-[#f1e5d1]/90 text-sm md:text-[0.98rem] leading-relaxed mb-3 px-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                        Sharpen media literacy and critical evaluation with The PROPAGANDA Game, based on George Henry Moulds&rsquo;s book <em>Thinking Straighter</em>. Players learn to spot persuasion techniques and faulty reasoning across advertising, public relations, politics, and mass media—from hasty generalization and straw-man arguments to bandwagon appeals—before debating real-world examples of their own.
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
                            title="THE PROPAGANDA GAME"
                            imageSrc="/propagandagame.jpeg"
                            howToPlayVideoUrl="https://player.vimeo.com/video/78006063?share=copy&fl=sv&fe=ci&autoplay=1&muted=0"
                            detailsVideoUrl="https://player.vimeo.com/video/1193822541?share=copy&fl=sv&fe=ci&autoplay=1&muted=0"
                            titlePopupText={propProduct?.description}
                            shopifyMerchandiseId={propProduct?.id}
                            price={propProduct?.price}
                        />
                    </div>
                </div>

                <ProductDescriptionsAccordion
                    summaryLabel="Explore Our Game Descriptions"
                    subtitle="Full description & author credits for The PROPAGANDA Game"
                    items={[
                        { product: propProduct, titleOverride: "THE PROPAGANDA GAME" },
                    ]}
                />

                <RelatedResourcesStrip
                    heading="Play Online & Explore Related Games"
                    links={[
                        { href: "/play-online", label: "Play The Propaganda Game Online", description: "free online edition" },
                        { href: "/logic", label: "Logic Games" },
                        { href: "/teachers", label: "Teachers & Classroom Sets" },
                        { href: "/specials", label: "Bundles & Specials" },
                        { href: "/shop", label: "Full Shop Catalog" },
                    ]}
                />
            </div>
        </main>
    );
}

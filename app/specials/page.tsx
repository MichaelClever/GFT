import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductDescriptionsAccordion } from "@/components/shop/ProductDescriptionsAccordion";
import { RelatedResourcesStrip } from "@/components/marketing/RelatedResourcesStrip";
import { getProductByHandle } from "@/lib/shopify/productMap";
export const metadata: Metadata = {
    title: "Educational Game Bundles & Specials | Games For Thinkers",
    description: "Save on educational game bundles and collections, including 3-game and 7-game specials and the complete Games For Thinkers library.",
    alternates: {
        canonical: "https://gamesforthinkers.org/specials",
    },
    openGraph: {
        title: "Educational Game Bundles & Specials | Games For Thinkers",
        description: "Save on educational game bundles and collections, including 3-game and 7-game specials and the complete Games For Thinkers library.",
        url: "https://gamesforthinkers.org/specials",
        siteName: "Games For Thinkers",
        type: "website",
    },
    twitter: {
        card: "summary",
        title: "Educational Game Bundles & Specials | Games For Thinkers",
        description: "Save on educational game bundles and collections, including 3-game and 7-game specials and the complete Games For Thinkers library.",
    },
};


export default function SpecialsPage() {
    const pick3Product = getProductByHandle("you-pick-3-game-special");
    const pick7Product = getProductByHandle("7-game-special");
    const library14Product = getProductByHandle("complete-14-item-thinkers-library");
    return (
        <main className="relative w-full flex-1 flex flex-col font-lora min-h-screen">
            <Navbar />
            
            <div className="flex-1 flex flex-col items-center p-8 md:p-16 max-w-[90rem] mx-auto w-full">
                {/* Header */}
                <div className="text-center mb-6 md:mb-8">
                    <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold text-[#f3e5ab] tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] mb-3">
                        Educational Game Bundles &amp; Specials
                    </h1>
                    <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] mb-3"></div>
                    <p className="max-w-3xl mx-auto text-[#f1e5d1]/90 text-sm md:text-[0.98rem] leading-relaxed mb-3 px-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                        Save on multi-game assortments combining our core thinking games for families, schools, and lifelong learners. Choose any three featured games with the You Pick 3-Game Special, explore seven flagship games in the 7-Game Special, or collect the Complete 13-Game Thinkers Library—each discounted below individual retail pricing.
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
                            title="You Pick 3-Game Special"
                            imageSrc="/3game.jpeg"
                            titlePopupText={pick3Product?.description}
                            shopifyMerchandiseId={pick3Product?.id}
                            price={pick3Product?.price}
                            requiresSelections={pick3Product?.requiresSelections}
                            selections={pick3Product?.selections}
                        />
                    </div>
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both">
                        <ProductCard 
                            title="7-Game Special"
                            imageSrc="/7game.jpeg"
                            titlePopupText={pick7Product?.description}
                            shopifyMerchandiseId={pick7Product?.id}
                            price={pick7Product?.price}
                        />
                    </div>
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both">
                        <ProductCard 
                            title="Complete 13-Game Thinkers Library"
                            imageSrc="/13game.jpeg"
                            titlePopupText={library14Product?.description}
                            shopifyMerchandiseId={library14Product?.id}
                            price={library14Product?.price}
                        />
                    </div>
                </div>

                <ProductDescriptionsAccordion
                    summaryLabel="Explore Our Bundle Descriptions"
                    subtitle="Full contents & savings details for all 3 Specials"
                    items={[
                        { product: pick3Product, titleOverride: "You Pick 3-Game Special" },
                        { product: pick7Product, titleOverride: "7-Game Special" },
                        { product: library14Product, titleOverride: "Complete 13-Game Thinkers Library" },
                    ]}
                />

                <RelatedResourcesStrip
                    heading="Explore Individual Subject Portals"
                    links={[
                        { href: "/math", label: "Math Games", description: "also includes Math Games Bundle & Classroom Sets" },
                        { href: "/logic", label: "Logic Games" },
                        { href: "/language", label: "Language Games" },
                        { href: "/science", label: "Science Games" },
                        { href: "/social-studies", label: "Social Studies Games" },
                        { href: "/teachers", label: "Teachers" },
                        { href: "/shop", label: "Full Shop Catalog" },
                    ]}
                />
            </div>
        </main>
    );
}

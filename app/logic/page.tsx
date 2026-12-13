import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductDescriptionsAccordion } from "@/components/shop/ProductDescriptionsAccordion";
import { RelatedResourcesStrip } from "@/components/marketing/RelatedResourcesStrip";
import { getProductByHandle } from "@/lib/shopify/productMap";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
    title: "WFF ’N PROOF, Logic & Strategy Games | Games For Thinkers",
    description:
        "Explore WFF ’N PROOF (1961), WFF, TAC-TICKLE, QWIK-SANE, and CONFIGURATIONS—logic games, pure strategy kits, and solitaire puzzles for students and adults.",
    canonicalUrl: "https://gamesforthinkers.org/logic",
    imageKey: "logic",
    type: "website",
});


export default function LogicPage() {
    const wffNProofProduct = getProductByHandle("wff-n-proof-the-game-of-modern-logic");
    const wffProduct = getProductByHandle("wff-the-beginners-game-of-modern-logic");
    const tacTickleProduct = getProductByHandle("tac-tickle-a-challenging-game-of-pure-strategy");
    const qwikSaneProduct = getProductByHandle("qwik-sane-an-intriguing-topological-puzzle");
    const configurationsProduct = getProductByHandle("configurations");
    return (
        <main className="relative w-full flex-1 flex flex-col font-lora min-h-screen">
            <Navbar />
            
            <div className="flex-1 flex flex-col items-center p-8 md:p-16 max-w-[90rem] mx-auto w-full">
                {/* Header */}
                <div className="text-center mb-6 md:mb-8">
                    <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold text-[#f3e5ab] tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] mb-3">
                        Logic Games
                    </h1>
                    <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] mb-3"></div>
                    <p className="max-w-3xl mx-auto text-[#f1e5d1]/90 text-sm md:text-[0.98rem] leading-relaxed mb-3 px-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                        Discover classic logic, strategy, and geometric reasoning games anchored by WFF &rsquo;N PROOF: The Game of Modern Logic, first published in 1961. From fast-paced beginner games in WFF to propositional logic, pure strategy in TAC-TICKLE, topological puzzles in QWIK-SANE, and geometric solitaire challenges in CONFIGURATIONS, each game rewards careful, step-by-step reasoning.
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
                            title="WFF 'N PROOF - The Game of Modern Logic"
                            imageSrc="/woofnproof.jpeg"
                            howToPlayVideoUrl="https://player.vimeo.com/video/76226006?fl=pl&fe=cm&autoplay=1&muted=0"
                            detailsVideoUrl="https://player.vimeo.com/video/1193778699?share=copy&fl=sv&fe=ci&autoplay=1&muted=0"
                            titlePopupText={wffNProofProduct?.description}
                            shopifyMerchandiseId={wffNProofProduct?.id}
                            price={wffNProofProduct?.price}
                            productHref="/products/wff-n-proof"
                            productLinkLabel="View WFF ’N PROOF Product Details"
                        />
                    </div>
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both">
                        <ProductCard 
                            title="WFF - The Beginners Game of Modern Logic"
                            imageSrc="/wff.jpeg"
                            titlePopupText={wffProduct?.description}
                            shopifyMerchandiseId={wffProduct?.id}
                            price={wffProduct?.price}
                            productHref="/products/wff"
                            productLinkLabel="View WFF Beginners Game Product Details"
                        />
                    </div>
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both">
                        <ProductCard 
                            title="TAC-TICKLE"
                            imageSrc="/tactickle.jpeg"
                            howToPlayVideoUrl="https://player.vimeo.com/video/76225967?share=copy&fl=sv&fe=ci&autoplay=1&muted=0"
                            titlePopupText={tacTickleProduct?.description}
                            shopifyMerchandiseId={tacTickleProduct?.id}
                            price={tacTickleProduct?.price}
                            productHref="/products/tac-tickle"
                            productLinkLabel="View TAC-TICKLE Product Details"
                        />
                    </div>
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-700 fill-mode-both">
                        <ProductCard 
                            title="QWIK-SANE"
                            imageSrc="/qwiksane.jpeg"
                            howToPlayVideoUrl="https://player.vimeo.com/video/76225965?share=copy&fl=sv&fe=ci&autoplay=1&muted=0"
                            titlePopupText={qwikSaneProduct?.description}
                            shopifyMerchandiseId={qwikSaneProduct?.id}
                            price={qwikSaneProduct?.price}
                            productHref="/products/qwik-sane"
                            productLinkLabel="View QWIK-SANE Product Details"
                        />
                    </div>
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-900 fill-mode-both">
                        <ProductCard 
                            title="Configurations"
                            imageSrc="/configurations.jpeg"
                            howToPlayVideoUrl="https://player.vimeo.com/video/76225920?fl=pl&fe=sh&autoplay=1&muted=0"
                            titlePopupText={configurationsProduct?.description}
                            shopifyMerchandiseId={configurationsProduct?.id}
                            price={configurationsProduct?.price}
                            productHref="/products/configurations"
                            productLinkLabel="View CONFIGURATIONS Product Details"
                        />
                    </div>
                </div>

                <ProductDescriptionsAccordion
                    summaryLabel="Explore Our Game Descriptions"
                    subtitle="Full descriptions & author credits for all 5 Logic titles"
                    items={[
                        { product: wffNProofProduct, titleOverride: "WFF 'N PROOF - The Game of Modern Logic" },
                        { product: wffProduct, titleOverride: "WFF - The Beginners Game of Modern Logic" },
                        { product: tacTickleProduct, titleOverride: "TAC-TICKLE" },
                        { product: qwikSaneProduct, titleOverride: "QWIK-SANE" },
                        { product: configurationsProduct, titleOverride: "Configurations" },
                    ]}
                />

                <RelatedResourcesStrip
                    heading="Related Logic & Reasoning Resources"
                    links={[
                        { href: "/math", label: "Math Games", description: "including The Geometry of Incidence" },
                        { href: "/research/summary-of-research", label: "Summary of Research", description: "WFF ’N PROOF studies" },
                        { href: "/specials", label: "Bundles & Specials" },
                        { href: "/shop", label: "Full Shop Catalog" },
                    ]}
                />
            </div>
        </main>
    );
}

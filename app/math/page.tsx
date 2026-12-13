import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductDescriptionsAccordion } from "@/components/shop/ProductDescriptionsAccordion";
import { RelatedResourcesStrip } from "@/components/marketing/RelatedResourcesStrip";
import { getProductByHandle } from "@/lib/shopify/productMap";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
    title: "EQUATIONS, ON-SETS & Academic Math Games | Games For Thinkers",
    description:
        "Explore EQUATIONS: The Game of Creative Mathematics, ON-SETS, and Real Numbers—academic math board games for arithmetic, set theory, algebra, and classrooms.",
    canonicalUrl: "https://gamesforthinkers.org/math",
    imageKey: "math",
    type: "website",
});


export default function MathPage() {
    const eqProduct = getProductByHandle("equations-the-game-of-creative-mathematics");
    const onSetsProduct = getProductByHandle("on-sets-the-game-of-set-theory");
    const realProduct = getProductByHandle("real-numbers");
    const classProduct = getProductByHandle("classroom-set");
    const eqMasteryProduct = getProductByHandle("equations-mastery-collection-cd");
    const eqMasteryDigitalProduct = getProductByHandle("equations-mastery-collection-windows-digital-download");
    const geometryProduct = getProductByHandle("the-geometry-of-incidence");
    const mathBundleProduct = getProductByHandle("math-games-bundle");
    return (
        <main className="relative w-full flex-1 flex flex-col font-lora min-h-screen">
            <Navbar />
            
            <div className="flex-1 flex flex-col items-center p-8 md:p-16 max-w-[90rem] mx-auto w-full">
                {/* Header */}
                <div className="text-center mb-6 md:mb-8">
                    <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold text-[#f3e5ab] tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] mb-3">
                        Math Games
                    </h1>
                    <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] mb-3"></div>
                    <p className="max-w-3xl mx-auto text-[#f1e5d1]/90 text-sm md:text-[0.98rem] leading-relaxed mb-3 px-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                        Explore resource allocation math games built around EQUATIONS, ON-SETS, and The Real Numbers Game. Covering arithmetic, set theory, fractions, decimals, algebra, and projective geometry, these educational board games move beyond drill-and-practice into strategic problem solving for families and classrooms—alongside Classroom Sets, bundled savings, and EQUATIONS Mastery software for Windows.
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
                            title="EQUATIONS - The Game of Creative Mathematics"
                            imageSrc="/equations.jpeg"
                            howToPlayVideoUrl="https://player.vimeo.com/video/72991096?autoplay=1&muted=0"
                            detailsVideoUrl="https://player.vimeo.com/video/1176696375?share=copy&fl=sv&fe=ci&autoplay=1&muted=0"
                            titlePopupText={eqProduct?.description}
                            shopifyMerchandiseId={eqProduct?.id}
                            price={eqProduct?.price}
                            productHref="/products/equations"
                            productLinkLabel="View EQUATIONS Product Details"
                        />
                    </div>
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both">
                        <ProductCard 
                            title="ON-SETS"
                            imageSrc="/onsets.jpg"
                            howToPlayVideoUrl="https://player.vimeo.com/video/78000358?autoplay=1&muted=0"
                            detailsVideoUrl="https://player.vimeo.com/video/1176706242?share=copy&fl=sv&fe=ci&autoplay=1&muted=0"
                            titlePopupText={onSetsProduct?.description}
                            shopifyMerchandiseId={onSetsProduct?.id}
                            price={onSetsProduct?.price}
                            productHref="/products/on-sets"
                            productLinkLabel="View ON-SETS Product Details"
                        />
                    </div>
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both">
                        <ProductCard 
                            title="Real Numbers"
                            imageSrc="/real.jpeg"
                            howToPlayVideoUrl="https://player.vimeo.com/video/76225966?fl=tl&fe=ec&autoplay=1&muted=0"
                            titlePopupText={realProduct?.description}
                            shopifyMerchandiseId={realProduct?.id}
                            price={realProduct?.price}
                            productHref="/products/real-numbers"
                            productLinkLabel="View The Real Numbers Game Product Details"
                        />
                    </div>
                    
                    {/* Row 2 */}
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-100 fill-mode-both">
                        <ProductCard 
                            title="Math Games Bundle"
                            imageSrc="/mathbundle.jpeg"
                            titlePopupText={mathBundleProduct?.description}
                            shopifyMerchandiseId={mathBundleProduct?.id}
                            price={mathBundleProduct?.price}
                            productHref="/products/math-games-bundle"
                            productLinkLabel="View Math Games Bundle Product Details"
                        />
                    </div>
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both">
                        <ProductCard 
                            title="Classroom Set"
                            imageSrc="/class.jpeg"
                            titlePopupText={classProduct?.description}
                            shopifyMerchandiseId={classProduct?.id}
                            price={classProduct?.price}
                            variants={classProduct?.variants}
                            productHref="/products/classroom-set"
                            productLinkLabel="View Classroom Set Product Details"
                        />
                    </div>
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both">
                        <ProductCard 
                            title="EQUATIONS Mastery Collection CD (PC Only)"
                            imageSrc="/eqmastery.jpeg"
                            titlePopupText={eqMasteryProduct?.description}
                            shopifyMerchandiseId={eqMasteryProduct?.id}
                            price={eqMasteryProduct?.price}
                        />
                    </div>
                    
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-700 fill-mode-both">
                        <ProductCard 
                            title="EQUATIONS Mastery Collection - Windows Digital Download"
                            imageSrc="/masterycollection.jpeg"
                            titlePopupText={eqMasteryDigitalProduct?.description}
                            shopifyMerchandiseId={eqMasteryDigitalProduct?.id}
                            price={eqMasteryDigitalProduct?.price}
                            productHref="/products/equations-mastery-collection-windows-digital-download"
                            productLinkLabel="View EQUATIONS Mastery Windows Download Details"
                        />
                    </div>
                    
                    {/* Row 3 */}
                    <div className="animate-in fade-in zoom-in slide-in-from-bottom-8 duration-700 delay-700 fill-mode-both">
                        <ProductCard 
                            title="The Geometry of Incidence"
                            imageSrc="/geometry.jpeg"
                            titlePopupText={geometryProduct?.description}
                            shopifyMerchandiseId={geometryProduct?.id}
                            price={geometryProduct?.price}
                            productHref="/products/the-geometry-of-incidence"
                            productLinkLabel="View The Geometry of Incidence Details"
                        />
                    </div>
                </div>

                <ProductDescriptionsAccordion
                    summaryLabel="Explore Our Game Descriptions"
                    subtitle="Full descriptions & author credits for all 8 Math titles"
                    items={[
                        { product: eqProduct, titleOverride: "EQUATIONS - The Game of Creative Mathematics" },
                        { product: onSetsProduct, titleOverride: "ON-SETS" },
                        { product: realProduct, titleOverride: "Real Numbers" },
                        { product: mathBundleProduct, titleOverride: "Math Games Bundle" },
                        { product: classProduct, titleOverride: "Classroom Set" },
                        { product: eqMasteryProduct, titleOverride: "EQUATIONS Mastery Collection CD (PC Only)" },
                        { product: eqMasteryDigitalProduct, titleOverride: "EQUATIONS Mastery Collection - Windows Digital Download" },
                        { product: geometryProduct, titleOverride: "The Geometry of Incidence" },
                    ]}
                />

                <RelatedResourcesStrip
                    heading="Related Math & Research Resources"
                    links={[
                        { href: "/research/summary-of-research", label: "Summary of Research", description: "classroom EQUATIONS studies" },
                        { href: "/research/naked-math", label: "Naked Math", description: "resource allocation math essay" },
                        { href: "/research/math-education-in-america", label: "Math Education in America" },
                        { href: "/logic", label: "Logic Games", description: "including CONFIGURATIONS" },
                        { href: "/teachers", label: "Teachers & Classroom Sets" },
                        { href: "/specials", label: "Bundles & Specials" },
                    ]}
                />
            </div>
        </main>
    );
}

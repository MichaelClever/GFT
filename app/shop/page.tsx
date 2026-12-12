"use client";

import { useState } from "react";
import Link from "next/link";
import { products, CATEGORIES } from "@/lib/shopify/productMap";
import { getCatalogEntryByShopifyHandle } from "@/lib/shopify/catalog";
import { ProductCard } from "@/components/shop/ProductCard";
import { ShopCatalogDirectory } from "@/components/shop/ShopCatalogDirectory";
import { Navbar } from "@/components/layout/Navbar";
import { useCart } from "@/features/cart/cart-context";
import { CartPreviewPanel } from "@/components/shop/CartPreviewPanel";

export default function ShopPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const { items } = useCart();

    const getDynamicTitle = () => {
        if (selectedCategory === "All") return "Shop Games For Thinkers";
        if (selectedCategory === "Specials / Bundles") return "Shop Specials & Bundles";
        return `Shop ${selectedCategory} Games`;
    };

    const filteredProducts = selectedCategory === "All" 
        ? products 
        : products.filter(p => p.category === selectedCategory);

    return (
        <main className="relative w-full min-h-screen flex flex-col font-lora">
            <Navbar />
            
            <div className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-8 py-12 flex flex-col xl:flex-row gap-8 items-stretch">
                <div className="flex-1 w-full">
                <h1 className="text-4xl md:text-5xl font-cinzel-decorative font-bold text-[#f3e5ab] text-center mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {getDynamicTitle()}
                </h1>

                <p className="max-w-3xl mx-auto text-center text-[#f1e5d1]/90 text-sm md:text-[0.98rem] leading-relaxed mb-6 px-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                    Browse the complete Games For Thinkers catalog of educational board games, pocket puzzle kits, Classroom Sets, multi-game bundles, and Windows learning software across math, logic, language, scientific reasoning, and social studies. Filter by subject below, click any title for full details, or explore our{" "}
                    <Link href="/specials" className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors">Specials</Link>.
                </p>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                    {CATEGORIES.map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-5 py-2 rounded-full font-cinzel font-bold text-sm tracking-wider transition-all duration-300 border shadow-md
                                ${selectedCategory === category 
                                    ? 'bg-[#d4af37] text-[#1a0f0a] border-[#f3e5ab] shadow-[0_0_15px_rgba(212,175,55,0.4)] scale-105' 
                                    : 'bg-[#1a0f0a] text-[#d4af37] border-[#8c6a1d] hover:bg-[#2a1b12] hover:border-[#d4af37]'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
                    {filteredProducts.map((product, index) => {
                        const catalogEntry = getCatalogEntryByShopifyHandle(product.handle);
                        const pilotHref = catalogEntry?.hasDedicatedPage
                            ? `/products/${catalogEntry.slug}`
                            : undefined;
                        const pilotLabel = pilotHref && catalogEntry
                            ? `View ${catalogEntry.displayTitle.split(":")[0]} Product Details`
                            : undefined;
                        return (
                            <ProductCard
                                key={product.id}
                                title={product.title}
                                imageSrc={product.image}
                                shopifyMerchandiseId={product.id}
                                price={product.price}
                                requiresSelections={product.requiresSelections}
                                selections={product.selections}
                                hideInfoButtons={true}
                                titlePopupText={product.description}
                                variants={product.variants}
                                imageLoading={index < 3 ? "eager" : "lazy"}
                                productHref={pilotHref}
                                productLinkLabel={pilotLabel}
                            />
                        );
                    })}
                </div>
                
                {filteredProducts.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-xl text-[#f1e5d1] font-lora opacity-80">
                            Products for this category are coming soon.
                        </p>
                    </div>
                )}

                <ShopCatalogDirectory />
                </div>
                
                {/* Cart Preview Panel */}
                {items && items.length > 0 && (
                    <div className="hidden xl:block w-[220px] shrink-0">
                        <CartPreviewPanel />
                    </div>
                )}
                
                {/* Mobile/Tablet view for Cart Preview (if needed) - placed below products for smaller screens */}
                {items && items.length > 0 && (
                    <div className="xl:hidden w-full mt-8">
                        <CartPreviewPanel />
                    </div>
                )}
            </div>
        </main>
    );
}

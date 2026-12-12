import React from "react";
import Link from "next/link";
import { Product } from "@/lib/shopify/productMap";
import { getProductDisplayTitle } from "@/lib/shopify/productDisplay";
import { getCatalogEntryByShopifyHandle } from "@/lib/shopify/catalog";

interface ProductDescriptionItem {
    product?: Product;
    titleOverride?: string;
}

interface ProductDescriptionsAccordionProps {
    summaryLabel?: string;
    subtitle?: string;
    items: ProductDescriptionItem[];
}

export function ProductDescriptionsAccordion({
    summaryLabel = "Explore Our Game Descriptions",
    subtitle,
    items,
}: ProductDescriptionsAccordionProps) {
    const validItems = items.filter(
        (item): item is { product: Product; titleOverride?: string } =>
            Boolean(item.product && item.product.description)
    );

    if (validItems.length === 0) return null;

    return (
        <section
            aria-label={summaryLabel}
            className="w-full max-w-5xl mx-auto mt-14"
        >
            <details className="group bg-[#1a0f0a]/90 border-2 border-[#8c6a1d] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.75)] overflow-hidden">
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer px-6 py-4 md:px-8 md:py-5 flex items-center justify-between gap-4 hover:bg-[#2a1b12]/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#fdf5d3]">
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                        <span className="font-cinzel text-lg md:text-xl font-bold text-[#f3e5ab] tracking-wide">
                            {summaryLabel}
                        </span>
                        {subtitle && (
                            <span className="font-lora text-sm italic text-[#d4af37]/90">
                                {subtitle}
                            </span>
                        )}
                    </div>
                    <span
                        aria-hidden="true"
                        className="text-[#d4af37] text-lg font-bold transition-transform duration-300 group-open:rotate-180 shrink-0"
                    >
                        ▾
                    </span>
                </summary>

                <div className="border-t border-[#8c6a1d]/40 px-6 py-6 md:px-8 md:py-8 space-y-8 bg-[#0a0502]/70">
                    {validItems.map(({ product, titleOverride }) => {
                        const rawTitle = titleOverride || product.title;
                        const attributedHeading = getProductDisplayTitle(rawTitle);
                        const fullHeading =
                            attributedHeading === rawTitle ||
                            attributedHeading.length > rawTitle.length
                                ? attributedHeading
                                : rawTitle;
                        const catalogEntry = getCatalogEntryByShopifyHandle(
                            product.handle
                        );
                        const pilotHref = catalogEntry?.hasDedicatedPage
                            ? `/products/${catalogEntry.slug}`
                            : null;
                        const pilotShortName =
                            catalogEntry?.displayTitle.split(":")[0] || rawTitle;

                        return (
                            <article
                                key={product.handle}
                                className="border-b border-[#8c6a1d]/30 last:border-b-0 pb-7 last:pb-0 space-y-3"
                            >
                                <h3 className="font-cinzel text-base md:text-lg font-bold text-[#f3e5ab] leading-snug tracking-wide">
                                    {fullHeading}
                                </h3>
                                <div className="text-[#f1e5d1]/90 text-sm md:text-[0.98rem] leading-relaxed font-lora space-y-3">
                                    {product
                                        .description!.split(/\\n\\n|\n\n/)
                                        .map((paragraph, pIdx) => (
                                            <p key={pIdx}>
                                                {paragraph
                                                    .split(/\\n|\n/)
                                                    .map((line, lIdx, arr) => (
                                                        <React.Fragment key={lIdx}>
                                                            {line}
                                                            {lIdx < arr.length - 1 && (
                                                                <br />
                                                            )}
                                                        </React.Fragment>
                                                    ))}
                                            </p>
                                        ))}
                                </div>
                                {pilotHref && (
                                    <div className="pt-1">
                                        <Link
                                            href={pilotHref}
                                            className="inline-block font-cinzel text-xs md:text-sm font-bold text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors"
                                        >
                                            View {pilotShortName} Product Details &rarr;
                                        </Link>
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>
            </details>
        </section>
    );
}

import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { ProductMediaPanel } from "@/components/shop/ProductMediaPanel";
import {
    ProductPurchasePanel,
    type PurchaseVariantOption,
} from "@/components/shop/ProductPurchasePanel";
import { RelatedResourcesStrip } from "@/components/marketing/RelatedResourcesStrip";
import {
    getImplementedCatalogEntries,
    getCatalogProductWithEntry,
} from "@/lib/shopify/catalog";
import { getVerifiedSnapshotProduct } from "@/lib/shopify/snapshot";
import { buildPageMetadata, SITE_URL } from "@/lib/seo/metadata";

export async function generateStaticParams() {
    return getImplementedCatalogEntries().map((entry) => ({
        handle: entry.slug,
    }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ handle: string }>;
}): Promise<Metadata> {
    const { handle } = await params;
    const record = getCatalogProductWithEntry(handle);

    if (!record || !record.entry.seo) {
        return {};
    }

    const { entry } = record;
    const seo = entry.seo!;
    return buildPageMetadata({
        title: seo.title,
        description: seo.description,
        canonicalUrl: `${SITE_URL}/products/${entry.slug}`,
        imageKey: seo.ogImageKey,
        type: "website",
    });
}

export default async function ProductPage({
    params,
}: {
    params: Promise<{ handle: string }>;
}) {
    const { handle } = await params;
    const record = getCatalogProductWithEntry(handle);

    if (!record) {
        notFound();
    }

    const { entry, product } = record;
    const snapshotLookup = getVerifiedSnapshotProduct(entry.shopifyHandle);
    const verifiedProduct = snapshotLookup.verified
        ? snapshotLookup.product
        : null;

    const canonicalUrl = `${SITE_URL}/products/${entry.slug}`;

    // Visible price and availability read from the same verified build-time Shopify snapshot
    // used for Offer structured data. Offline fallback omits unverified stock & Offer markup.
    const verifiedPrimaryVariant = verifiedProduct?.variants.find(
        (v) => v.id === product.id
    ) ?? verifiedProduct?.variants[0] ?? null;

    const displayPrice = verifiedPrimaryVariant
        ? verifiedPrimaryVariant.price
        : Number.parseFloat(product.price).toFixed(2);
    const displayCurrency = verifiedPrimaryVariant
        ? verifiedPrimaryVariant.currencyCode
        : "USD";

    const availabilityState: "in_stock" | "out_of_stock" | "unverified" =
        verifiedPrimaryVariant
            ? verifiedPrimaryVariant.availableForSale &&
              Boolean(verifiedProduct?.availableForSale)
                ? "in_stock"
                : "out_of_stock"
            : "unverified";

    const purchaseVariants: PurchaseVariantOption[] | undefined =
        product.variants && product.variants.length > 1
            ? product.variants.map((v) => {
                  const sv = verifiedProduct?.variants.find(
                      (item) => item.id === v.id
                  );
                  return {
                      id: v.id,
                      name: v.name,
                      price: sv
                          ? sv.price
                          : Number.parseFloat(v.price).toFixed(2),
                      currencyCode: sv ? sv.currencyCode : "USD",
                      availableForSale: sv ? sv.availableForSale : null,
                  };
              })
            : undefined;

    const priceRange =
        purchaseVariants && purchaseVariants.length > 1
            ? {
                  minPrice: verifiedProduct
                      ? verifiedProduct.minPrice
                      : Math.min(
                            ...purchaseVariants.map((v) =>
                                Number.parseFloat(v.price)
                            )
                        ).toFixed(2),
                  maxPrice: verifiedProduct
                      ? verifiedProduct.maxPrice
                      : Math.max(
                            ...purchaseVariants.map((v) =>
                                Number.parseFloat(v.price)
                            )
                        ).toFixed(2),
              }
            : undefined;

    const isDigitalProduct = verifiedProduct?.productType === "digital";

    // BreadcrumbList JSON-LD
    const breadcrumbStructuredData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: SITE_URL,
            },
            {
                "@type": "ListItem",
                position: 2,
                name: entry.portalLabel,
                item: `${SITE_URL}${entry.portalHref}`,
            },
            {
                "@type": "ListItem",
                position: 3,
                name: entry.displayTitle,
                item: canonicalUrl,
            },
        ],
    };

    // Product JSON-LD (Offer included ONLY when build-time Shopify snapshot is verified;
    // zero fabricated ratings, reviews, SKUs, GTINs, shipping, or return policies)
    const productStructuredData: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: entry.displayTitle,
        description: product.description || "",
        image: [`${SITE_URL}${product.image}`],
        url: canonicalUrl,
        category: product.category,
        brand: {
            "@type": "Brand",
            name: "Games For Thinkers",
        },
    };

    if (verifiedProduct && verifiedPrimaryVariant) {
        if (verifiedProduct.variants.length === 1) {
            productStructuredData.offers = {
                "@type": "Offer",
                url: canonicalUrl,
                priceCurrency: verifiedPrimaryVariant.currencyCode,
                price: verifiedPrimaryVariant.price,
                availability:
                    availabilityState === "in_stock"
                        ? "https://schema.org/InStock"
                        : "https://schema.org/OutOfStock",
                seller: {
                    "@type": "Organization",
                    name: "Accelerated Learning Foundation",
                },
            };
        }
        // Multi-variant products (e.g., Classroom Set with 6 game choices):
        // Intentionally omit Offer / AggregateOffer markup because Google Search Central
        // specifies AggregateOffer is not for product variants and full ProductGroup
        // cannot be truthfully represented without variant SKUs/URLs or misusing schema.org/size.
        // Truthful descriptive Product markup and BreadcrumbList remain intact.
    }

    const descriptionParagraphs = (product.description || "").split(
        /\\n\\n|\n\n/
    );

    return (
        <main className="relative w-full min-h-screen flex flex-col font-lora">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(breadcrumbStructuredData).replace(
                        /</g,
                        "\\u003c"
                    ),
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(productStructuredData).replace(
                        /</g,
                        "\\u003c"
                    ),
                }}
            />

            <Navbar />

            <div className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 py-8 md:py-12 z-10 relative">
                {/* Breadcrumb Navigation */}
                <nav
                    aria-label="Breadcrumb"
                    className="mb-6 inline-block max-w-full bg-[#1a0f0a]/80 border border-[#8c6a1d]/50 rounded-lg px-4 py-2 backdrop-blur-sm shadow-[0_4px_16px_rgba(0,0,0,0.65)] text-sm font-lora text-[#e6d6ad]/95"
                >
                    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <li>
                            <Link
                                href="/"
                                className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors"
                            >
                                Home
                            </Link>
                        </li>
                        <li aria-hidden="true" className="text-[#8c6a1d]">
                            /
                        </li>
                        <li>
                            <Link
                                href={entry.portalHref}
                                className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors"
                            >
                                {entry.portalLabel}
                            </Link>
                        </li>
                        <li aria-hidden="true" className="text-[#8c6a1d]">
                            /
                        </li>
                        <li
                            aria-current="page"
                            className="text-[#f3e5ab] font-semibold"
                        >
                            {entry.displayTitle}
                        </li>
                    </ol>
                </nav>

                {/* Primary Product Hero Card */}
                <section className="bg-[#1a0f0a]/92 border-2 border-[#8c6a1d] rounded-xl p-6 sm:p-8 lg:p-10 shadow-[0_10px_35px_rgba(0,0,0,0.85)]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        {/* Left Column: Product Photograph & Single Video Controls */}
                        <div className="lg:col-span-6">
                            <ProductMediaPanel
                                title={entry.displayTitle}
                                imageSrc={product.image}
                                detailsVideoUrl={entry.detailsVideoUrl}
                                howToPlayVideoUrl={entry.howToPlayVideoUrl}
                            />
                        </div>

                        {/* Right Column: Title, Author, Summary & Purchase Panel */}
                        <div className="lg:col-span-6 flex flex-col gap-4">
                            <div className="flex flex-wrap items-center gap-2">
                                <Link
                                    href={entry.portalHref}
                                    className="text-xs font-cinzel font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#2a1b12] border border-[#8c6a1d] text-[#d4af37] hover:border-[#d4af37] hover:text-white transition-colors"
                                >
                                    {entry.portalLabel}
                                </Link>
                                {isDigitalProduct && (
                                    <span className="text-xs font-cinzel font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0e2233]/85 border border-[#4a7ba7] text-[#d4e8fa]">
                                        Windows 10/11 Digital Download
                                    </span>
                                )}
                            </div>

                            <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#f3e5ab] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-tight">
                                {entry.displayTitle}
                            </h1>

                            {entry.authorAttribution && (
                                <p className="text-sm sm:text-base font-lora italic text-[#d4af37]">
                                    {entry.authorAttribution}
                                </p>
                            )}

                            {entry.shortSummary && (
                                <p className="text-[#f1e5d1]/95 text-base leading-relaxed">
                                    {entry.shortSummary}
                                </p>
                            )}

                            <ProductPurchasePanel
                                title={entry.displayTitle}
                                defaultMerchandiseId={product.id}
                                price={displayPrice}
                                currencyCode={displayCurrency}
                                priceRange={priceRange}
                                availabilityState={availabilityState}
                                variants={purchaseVariants}
                                requiresSelections={product.requiresSelections}
                                selections={product.selections}
                            />
                        </div>
                    </div>
                </section>

                {/* Full Educational Description (Static HTML, Character-for-Character Preserved) */}
                {product.description && (
                    <section
                        aria-labelledby="about-product-heading"
                        className="mt-10 bg-[#1a0f0a]/90 border-2 border-[#8c6a1d] rounded-xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.75)]"
                    >
                        <div className="bg-[#0a0502]/80 border-b border-[#8c6a1d]/40 px-6 py-4 sm:px-8">
                            <h2
                                id="about-product-heading"
                                className="font-cinzel text-xl sm:text-2xl font-bold text-[#f3e5ab] tracking-wide"
                            >
                                About {entry.displayTitle.split(":")[0]}
                            </h2>
                        </div>
                        <div className="px-6 py-6 sm:px-8 sm:py-8 bg-[#0a0502]/55">
                            <div className="max-w-4xl text-[#f1e5d1]/95 text-base sm:text-[1.05rem] leading-relaxed font-lora space-y-5">
                                {descriptionParagraphs.map((paragraph, pIdx) => (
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
                        </div>
                    </section>
                )}

                {/* Related Games (Links only to implemented product pages or existing portals) */}
                {entry.relatedGames && entry.relatedGames.length > 0 && (
                    <section
                        aria-labelledby="related-games-heading"
                        className="mt-10 bg-[#1a0f0a]/88 border-2 border-[#8c6a1d] rounded-xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.75)]"
                    >
                        <h2
                            id="related-games-heading"
                            className="font-cinzel text-xl sm:text-2xl font-bold text-[#f3e5ab] tracking-wide mb-5 text-center"
                        >
                            Related Games &amp; Bundles
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {entry.relatedGames.map((item) => (
                                <Link
                                    key={`${item.href}-${item.label}`}
                                    href={item.href}
                                    className="group block bg-[#0a0502]/70 border border-[#8c6a1d]/50 hover:border-[#d4af37] rounded-lg p-5 transition-colors"
                                >
                                    <div className="flex items-baseline justify-between gap-3 mb-1.5">
                                        <h3 className="font-cinzel text-base font-bold text-[#f3e5ab] group-hover:text-white transition-colors">
                                            {item.label}
                                        </h3>
                                        <span className="text-xs font-lora text-[#d4af37] shrink-0">
                                            {item.categoryLabel}
                                        </span>
                                    </div>
                                    <p className="text-sm text-[#f1e5d1]/85 leading-relaxed mb-2">
                                        {item.description}
                                    </p>
                                    <span className="text-xs font-cinzel font-bold text-[#d4af37] group-hover:text-white underline underline-offset-4 decoration-[#8c6a1d]">
                                        Explore {item.label.split(":")[0]} &rarr;
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Subject Portal & Research Links */}
                {entry.relatedResources &&
                    entry.relatedResources.length > 0 && (
                        <RelatedResourcesStrip
                            heading={`Explore ${entry.portalLabel} & Research Resources`}
                            links={entry.relatedResources}
                        />
                    )}
            </div>
        </main>
    );
}

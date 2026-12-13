"use client";

import React, { useState, useId } from "react";
import Link from "next/link";
import { AddToCartButton } from "./AddToCartButton";
import { useCart } from "@/features/cart/cart-context";
import type { ProductSelection } from "@/lib/shopify/productMap";

export type PurchaseVariantOption = {
    id: string;
    name: string;
    price: string;
    currencyCode: string;
    availableForSale: boolean | null; // null when build snapshot is unverified
};

interface ProductPurchasePanelProps {
    title: string;
    defaultMerchandiseId: string;
    price: string;
    currencyCode: string;
    /** Optional verified price range for multi-variant products (e.g., Classroom Set $299–$349) */
    priceRange?: {
        minPrice: string;
        maxPrice: string;
    };
    /**
     * "in_stock"      -> snapshot verified & availableForSale === true
     * "out_of_stock"  -> snapshot verified & availableForSale === false
     * "unverified"    -> offline fallback (omit stock claims; never claim OutOfStock)
     */
    availabilityState: "in_stock" | "out_of_stock" | "unverified";
    variants?: PurchaseVariantOption[];
    requiresSelections?: boolean;
    selections?: ProductSelection[];
}

export function ProductPurchasePanel({
    title,
    defaultMerchandiseId,
    price,
    currencyCode,
    priceRange,
    availabilityState,
    variants,
    requiresSelections,
    selections,
}: ProductPurchasePanelProps) {
    const controlId = useId();
    const { cartCount } = useCart();
    const [quantity, setQuantity] = useState<number | string>(1);

    const hasMultipleVariants = Boolean(variants && variants.length > 1);
    // For multi-variant products (e.g., Classroom Set), start unselected so the
    // visitor must explicitly choose a game before Add to Cart becomes active.
    const [selectedVariant, setSelectedVariant] =
        useState<PurchaseVariantOption | null>(null);

    const [selectedAttributes, setSelectedAttributes] = useState<
        { key: string; value: string }[]
    >(() =>
        requiresSelections && selections
            ? selections.map((s) => ({
                  key: s.name,
                  value: s.defaultOption || "",
              }))
            : []
    );

    const activeCurrency = selectedVariant
        ? selectedVariant.currencyCode
        : currencyCode;
    const activeMerchandiseId = selectedVariant
        ? selectedVariant.id
        : defaultMerchandiseId;

    const showPriceRange =
        hasMultipleVariants &&
        !selectedVariant &&
        priceRange &&
        priceRange.minPrice !== priceRange.maxPrice;

    const formattedPriceText = showPriceRange
        ? `$${priceRange.minPrice} – $${priceRange.maxPrice}`
        : `$${selectedVariant ? selectedVariant.price : price}`;

    const activeAvailability: "in_stock" | "out_of_stock" | "unverified" =
        selectedVariant
            ? selectedVariant.availableForSale === null
                ? "unverified"
                : selectedVariant.availableForSale
                  ? "in_stock"
                  : "out_of_stock"
            : availabilityState;

    const isUnavailable = activeAvailability === "out_of_stock";
    const missingRequiredVariant = hasMultipleVariants && !selectedVariant;
    const missingRequiredSelection = Boolean(
        requiresSelections && selectedAttributes.some((a) => !a.value)
    );
    const isPurchaseDisabled =
        missingRequiredVariant || missingRequiredSelection;

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        if (val === "") {
            setQuantity("");
            return;
        }
        const numVal = parseInt(val, 10);
        if (!isNaN(numVal) && numVal >= 1) {
            setQuantity(numVal);
        }
    };

    const handleBlur = () => {
        if (quantity === "" || (typeof quantity === "number" && quantity < 1)) {
            setQuantity(1);
        }
    };

    return (
        <div className="flex flex-col gap-5">
            {/* Price & Availability Row */}
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 border-y border-[#8c6a1d]/40 py-4">
                <div className="font-lora text-3xl font-bold text-[#d4af37] tracking-wide">
                    {formattedPriceText}{" "}
                    <span className="text-sm font-normal text-[#f1e5d1]/75 uppercase">
                        {activeCurrency}
                    </span>
                </div>

                {activeAvailability === "in_stock" && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-cinzel font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#1f3a22]/80 border border-[#3d7a44] text-[#d9f3dc]">
                        <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full bg-[#6ee787]"
                        />
                        In Stock
                    </span>
                )}

                {activeAvailability === "out_of_stock" && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-cinzel font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#3a1515]/85 border border-[#8c3232] text-[#f5c2c2]">
                        Currently Unavailable
                    </span>
                )}
            </div>

            {/* Required Variant Selector (e.g., Classroom Set 6 games) */}
            {hasMultipleVariants && variants && (
                <div className="flex flex-col bg-[#2a1b12] border border-[#8c6a1d] rounded-lg p-3">
                    <label
                        htmlFor={`${controlId}-variant`}
                        className="text-xs uppercase tracking-wider text-[#d4af37] font-bold mb-1.5"
                    >
                        Choose {title.split(":")[0]} Game
                    </label>
                    <select
                        id={`${controlId}-variant`}
                        className="bg-[#1a0f0a] text-[#f1e5d1] border border-[#d4af37]/50 rounded p-2 text-sm focus:outline-none focus:border-[#d4af37]"
                        value={selectedVariant?.id || ""}
                        onChange={(e) => {
                            const next = variants.find(
                                (v) => v.id === e.target.value
                            );
                            setSelectedVariant(next ?? null);
                        }}
                    >
                        <option value="" disabled>
                            Select a game...
                        </option>
                        {variants.map((v) => (
                            <option key={v.id} value={v.id}>
                                {v.name} — ${v.price}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {/* Required Custom Line-Item Selections (e.g., You Pick 3 Special) */}
            {requiresSelections && selections && (
                <div className="flex flex-col gap-3">
                    {selections.map((sel, idx) => (
                        <div
                            key={sel.name}
                            className="flex flex-col bg-[#2a1b12] border border-[#8c6a1d] rounded-lg p-3"
                        >
                            <label
                                htmlFor={`${controlId}-selection-${idx}`}
                                className="text-xs uppercase tracking-wider text-[#d4af37] font-bold mb-1.5"
                            >
                                {sel.name}
                            </label>
                            <select
                                id={`${controlId}-selection-${idx}`}
                                className="bg-[#1a0f0a] text-[#f1e5d1] border border-[#d4af37]/50 rounded p-2 text-sm focus:outline-none focus:border-[#d4af37]"
                                value={
                                    selectedAttributes.find(
                                        (a) => a.key === sel.name
                                    )?.value || ""
                                }
                                onChange={(e) => {
                                    setSelectedAttributes((prev) => {
                                        const next = [...prev];
                                        const i = next.findIndex(
                                            (a) => a.key === sel.name
                                        );
                                        if (i > -1) {
                                            next[i] = {
                                                ...next[i],
                                                value: e.target.value,
                                            };
                                        }
                                        return next;
                                    });
                                }}
                            >
                                <option value="" disabled>
                                    Select a game...
                                </option>
                                {sel.options.map((opt) => (
                                    <option key={opt} value={opt}>
                                        {opt}
                                    </option>
                                ))}
                            </select>
                        </div>
                    ))}
                </div>
            )}

            {/* Quantity & Add to Cart Row */}
            <div className="flex items-stretch gap-3 w-full">
                <div className="flex flex-col justify-center bg-[#2a1b12] border-2 border-[#8c6a1d] rounded-lg overflow-hidden shadow-inner focus-within:border-[#d4af37] transition-colors">
                    <label
                        htmlFor={`${controlId}-quantity`}
                        className="text-[0.65rem] uppercase tracking-wider text-[#d4af37] px-3 pt-1.5 font-bold text-center"
                    >
                        How Many
                    </label>
                    <input
                        id={`${controlId}-quantity`}
                        type="number"
                        min="1"
                        disabled={isUnavailable}
                        value={quantity}
                        onChange={handleQuantityChange}
                        onBlur={handleBlur}
                        className="w-24 bg-transparent text-[#fdf5d3] text-center font-bold text-xl focus:outline-none pb-1.5 disabled:opacity-50 [&::-webkit-outer-spin-button]:opacity-100 [&::-webkit-inner-spin-button]:opacity-100"
                    />
                </div>

                {isUnavailable ? (
                    <button
                        type="button"
                        disabled
                        className="flex-1 bg-[#2a1b12] text-gray-400 border border-[#3a2a20] font-cinzel font-bold text-lg md:text-xl py-3 px-5 rounded-lg cursor-not-allowed"
                    >
                        Currently Unavailable
                    </button>
                ) : (
                    <AddToCartButton
                        merchandiseId={activeMerchandiseId}
                        quantity={typeof quantity === "number" ? quantity : 1}
                        attributes={selectedAttributes.filter((a) => a.value)}
                        disabled={isPurchaseDisabled}
                        className="flex-1 font-cinzel text-lg md:text-xl py-3 px-5 rounded-lg"
                    />
                )}
            </div>

            {isPurchaseDisabled && !isUnavailable && (
                <p className="text-xs font-lora italic text-[#e6d6ad]/85">
                    {missingRequiredVariant
                        ? "Please select a game above to see exact pricing and add to cart."
                        : "Please select all three games above to add this bundle to your cart."}
                </p>
            )}

            {cartCount > 0 && (
                <div className="flex items-center justify-between bg-[#0a0502]/70 border border-[#8c6a1d]/50 rounded-lg px-4 py-2.5 text-sm">
                    <span className="text-[#f1e5d1]/90 font-lora">
                        {cartCount} {cartCount === 1 ? "item" : "items"} in your
                        cart
                    </span>
                    <Link
                        href="/cart"
                        className="font-cinzel font-bold text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors"
                    >
                        View Cart &rarr;
                    </Link>
                </div>
            )}
        </div>
    );
}

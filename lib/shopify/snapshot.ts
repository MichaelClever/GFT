import fs from "node:fs";
import path from "node:path";

export type SnapshotVariant = {
    id: string;
    title: string;
    price: string;
    currencyCode: string;
    availableForSale: boolean;
};

export type SnapshotProduct = {
    shopifyProductId: string;
    handle: string;
    shopifyTitle: string;
    productType: string | null;
    availableForSale: boolean;
    currencyCode: string;
    minPrice: string;
    maxPrice: string;
    variants: SnapshotVariant[];
};

export type PriceDiscrepancy = {
    handle: string;
    variantId: string;
    variantName: string;
    localPrice: string;
    shopifyPrice: string;
    currencyCode: string;
};

export type CurrencyMismatch = {
    variantId: string;
    handle: string;
    expectedCurrency: string;
    actualCurrency: string;
};

export type ShopifyCatalogSnapshot = {
    verified: boolean;
    generatedAt: string;
    requestedApiVersion: string;
    actualApiVersion: string | null;
    errorReason: string | null;
    missingVariantIds: string[];
    currencyMismatches?: CurrencyMismatch[];
    priceDiscrepancies: PriceDiscrepancy[];
    productsByHandle: Record<string, SnapshotProduct>;
};

const SNAPSHOT_FILE = path.join(
    process.cwd(),
    ".next",
    "cache",
    "shopify-catalog-snapshot.json"
);

// Reject any snapshot older than 30 minutes so a stale cached file can never
// be mistaken for freshly verified build-time Shopify data.
const MAX_SNAPSHOT_AGE_MS = 30 * 60 * 1000;

let cachedSnapshot: ShopifyCatalogSnapshot | null = null;

function makeUnverifiedSnapshot(errorReason: string): ShopifyCatalogSnapshot {
    return {
        verified: false,
        generatedAt: "",
        requestedApiVersion: "2026-10",
        actualApiVersion: null,
        errorReason,
        missingVariantIds: [],
        currencyMismatches: [],
        priceDiscrepancies: [],
        productsByHandle: {},
    };
}

/**
 * Reads the deterministic build-time Shopify catalog snapshot produced by
 * `scripts/fetch-shopify-snapshot.mjs`. Cached per Node worker process.
 * Rejects missing, malformed, or stale (> 30 min) snapshot files.
 */
export function getShopifyCatalogSnapshot(): ShopifyCatalogSnapshot {
    if (cachedSnapshot) {
        return cachedSnapshot;
    }

    try {
        const raw = fs.readFileSync(SNAPSHOT_FILE, "utf8");
        const parsed = JSON.parse(raw) as ShopifyCatalogSnapshot;
        if (typeof parsed?.verified === "boolean" && parsed.productsByHandle) {
            if (parsed.verified) {
                const generatedMs = Date.parse(parsed.generatedAt || "");
                const ageMs = Number.isFinite(generatedMs)
                    ? Date.now() - generatedMs
                    : Number.POSITIVE_INFINITY;

                if (ageMs < -60_000 || ageMs > MAX_SNAPSHOT_AGE_MS) {
                    cachedSnapshot = makeUnverifiedSnapshot(
                        "Build-time Shopify snapshot is stale or has an invalid timestamp"
                    );
                    return cachedSnapshot;
                }
            }

            cachedSnapshot = parsed;
            return cachedSnapshot;
        }
    } catch {
        // File missing or unreadable (e.g., local `next dev` before snapshot run)
    }

    cachedSnapshot = makeUnverifiedSnapshot(
        "Build-time Shopify snapshot file not found"
    );
    return cachedSnapshot;
}

export function getVerifiedSnapshotProduct(shopifyHandle: string): {
    verified: boolean;
    product: SnapshotProduct | null;
    requestedApiVersion: string;
    actualApiVersion: string | null;
} {
    const snapshot = getShopifyCatalogSnapshot();
    if (!snapshot.verified) {
        return {
            verified: false,
            product: null,
            requestedApiVersion: snapshot.requestedApiVersion,
            actualApiVersion: snapshot.actualApiVersion,
        };
    }

    const product = snapshot.productsByHandle[shopifyHandle] ?? null;
    return {
        verified: Boolean(product),
        product,
        requestedApiVersion: snapshot.requestedApiVersion,
        actualApiVersion: snapshot.actualApiVersion,
    };
}

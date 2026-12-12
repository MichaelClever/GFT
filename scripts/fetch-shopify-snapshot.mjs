import fs from "node:fs";
import path from "node:path";

/**
 * Read-only build-time Shopify catalog snapshot generator.
 * Runs once before `next build` so all Next.js static export workers share
 * one deterministic, freshly verified snapshot of prices, currencies, and availability.
 *
 * Strict validation is the default:
 *  - Any pre-existing snapshot file is removed at startup so stale data can never
 *    be mistaken for current verified data.
 *  - Network errors, HTTP errors, GraphQL errors, missing products/variants,
 *    handle mismatches, non-USD currency mismatches, or price discrepancies vs.
 *    `lib/shopify/productMap.ts` fail the build (exit code 1).
 *  - Offline fallback (`ALLOW_OFFLINE_SHOPIFY_FALLBACK=1`) is strictly blocked
 *    in production (`NODE_ENV=production` or `NEXT_PUBLIC_CHECKOUT_ENABLED=true`)
 *    and only handles connectivity/API unavailability during local development
 *    (never bypassing price/currency/variant data mismatches).
 *  - Inventory quantities (`quantityAvailable`) are intentionally NOT queried or used,
 *    per Games For Thinkers' confirmed fulfillment policy.
 */

const REQUESTED_API_VERSION = "2026-10";
const EXPECTED_CURRENCY = "USD";
const SNAPSHOT_RELATIVE_PATH = ".next/cache/shopify-catalog-snapshot.json";
const REQUEST_TIMEOUT_MS = 15000;

function loadEnv() {
    const envCache = { ...process.env };
    const envFiles = [".env", ".env.local", ".env.production"];
    for (const file of envFiles) {
        try {
            const content = fs.readFileSync(path.resolve(process.cwd(), file), "utf8");
            for (const line of content.split(/\r?\n/)) {
                const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
                if (match) {
                    const key = match[1];
                    const value = (match[2] || "").trim().replace(/^['"]|['"]$/g, "");
                    if (!(key in process.env)) {
                        envCache[key] = value;
                    }
                }
            }
        } catch {
            // Optional env file not present
        }
    }
    return envCache;
}

function formatPrice2(amount) {
    const num = Number.parseFloat(String(amount));
    if (!Number.isFinite(num) || num < 0) return null;
    return num.toFixed(2);
}

/**
 * Extracts local product handles, variant IDs, and prices from lib/shopify/productMap.ts
 * without requiring a TypeScript transpiler at prebuild time.
 */
function parseLocalProductMap() {
    const mapPath = path.resolve(process.cwd(), "lib/shopify/productMap.ts");
    const src = fs.readFileSync(mapPath, "utf8");

    const products = [];
    const productsBlockMatch = src.match(/export const products:\s*Product\[\]\s*=\s*\[([\s\S]*?)\n\];/);
    if (!productsBlockMatch) {
        throw new Error("Could not parse products array from lib/shopify/productMap.ts");
    }

    const block = productsBlockMatch[1];
    const entryMatches = block.matchAll(/\n  \{([\s\S]*?)\n  \}(?:,|\s*$)/g);

    for (const m of entryMatches) {
        const chunk = m[1];
        const idMatch = chunk.match(/id:\s*"(gid:\/\/shopify\/ProductVariant\/\d+)"/);
        const handleMatch = chunk.match(/handle:\s*"([^"]+)"/);
        const titleMatch = chunk.match(/title:\s*"([^"]+)"/);
        const priceMatch = chunk.match(/price:\s*"([^"]+)"/);

        if (!idMatch || !handleMatch || !priceMatch) continue;

        const variants = [];
        const variantsBlock = chunk.match(/variants:\s*\[([\s\S]*?)\]/);
        if (variantsBlock) {
            const vMatches = variantsBlock[1].matchAll(
                /\{\s*name:\s*"([^"]+)",\s*id:\s*"(gid:\/\/shopify\/ProductVariant\/\d+)",\s*price:\s*"([^"]+)"\s*\}/g
            );
            for (const vm of vMatches) {
                variants.push({
                    name: vm[1],
                    id: vm[2],
                    price: formatPrice2(vm[3]),
                });
            }
        } else {
            variants.push({
                name: "Default Title",
                id: idMatch[1],
                price: formatPrice2(priceMatch[1]),
            });
        }

        products.push({
            id: idMatch[1],
            handle: handleMatch[1],
            title: titleMatch ? titleMatch[1] : handleMatch[1],
            price: formatPrice2(priceMatch[1]),
            variants,
        });
    }

    if (products.length === 0) {
        throw new Error("Parsed 0 products from lib/shopify/productMap.ts");
    }

    return products;
}

function getSnapshotPath() {
    return path.resolve(process.cwd(), SNAPSHOT_RELATIVE_PATH);
}

function removeExistingSnapshot() {
    const outPath = getSnapshotPath();
    try {
        if (fs.existsSync(outPath)) {
            fs.unlinkSync(outPath);
        }
    } catch {
        // Ignore cleanup errors; subsequent write will overwrite
    }
}

function writeSnapshot(snapshot) {
    const outPath = getSnapshotPath();
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2) + "\n", "utf8");
}

async function fetchShopifyGraphQL(endpoint, token, query, variables = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const res = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Shopify-Storefront-Access-Token": token,
            },
            body: JSON.stringify({ query, variables }),
            signal: controller.signal,
        });

        const actualApiVersion =
            res.headers.get("x-shopify-api-version") ||
            res.headers.get("X-Shopify-API-Version") ||
            null;
        const deprecatedReason =
            res.headers.get("x-shopify-api-deprecated-reason") || null;

        if (!res.ok) {
            throw new Error(`Shopify Storefront API returned HTTP ${res.status}`);
        }

        const json = await res.json();
        if (json.errors && json.errors.length > 0) {
            const firstMsg = json.errors[0]?.message || "Unknown GraphQL error";
            throw new Error(`Shopify GraphQL error: ${firstMsg}`);
        }

        return { data: json.data, actualApiVersion, deprecatedReason };
    } finally {
        clearTimeout(timer);
    }
}

async function main() {
    // Always remove any previous snapshot before starting so stale data cannot survive a failed run.
    removeExistingSnapshot();

    const env = loadEnv();
    const isProductionContext =
        process.env.NODE_ENV === "production" ||
        env.NODE_ENV === "production" ||
        env.NEXT_PUBLIC_CHECKOUT_ENABLED === "true";

    const offlineRequested =
        env.ALLOW_OFFLINE_SHOPIFY_FALLBACK === "1" ||
        env.ALLOW_OFFLINE_SHOPIFY_FALLBACK === "true";

    const allowOfflineFallback = offlineRequested && !isProductionContext;

    if (offlineRequested && isProductionContext) {
        console.warn(
            "[WARN] ALLOW_OFFLINE_SHOPIFY_FALLBACK is ignored in production context; strict Shopify validation remains enforced."
        );
    }

    const domain = env.SHOPIFY_SNAPSHOT_DOMAIN_OVERRIDE || env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
    const token = env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

    const localProducts = parseLocalProductMap();
    const allLocalVariantIds = [
        ...new Set(localProducts.flatMap((p) => p.variants.map((v) => v.id))),
    ];

    /**
     * Handles connectivity / API availability failures.
     * Exits 1 in strict mode (default and always in production); writes explicit
     * `verified: false` fallback only when offline local dev mode is allowed.
     */
    const handleConnectivityFailure = (reason) => {
        const snapshot = {
            verified: false,
            generatedAt: new Date().toISOString(),
            requestedApiVersion: REQUESTED_API_VERSION,
            actualApiVersion: null,
            errorReason: reason,
            missingVariantIds: [],
            currencyMismatches: [],
            priceDiscrepancies: [],
            productsByHandle: {},
        };
        writeSnapshot(snapshot);

        if (allowOfflineFallback) {
            console.warn(
                `[WARN] Shopify catalog snapshot unavailable (${reason}). Proceeding with local offline fallback (Offer structured data will be omitted).`
            );
            process.exit(0);
        }

        console.error(`[ERROR] Shopify catalog snapshot verification failed: ${reason}`);
        console.error(
            `[ERROR] Refusing to publish unverified catalog data. For local non-production offline development only, set ALLOW_OFFLINE_SHOPIFY_FALLBACK=1.`
        );
        process.exit(1);
    };

    /**
     * Handles live catalog integrity errors (missing variants, handle mismatches,
     * currency mismatches, or price discrepancies vs. productMap.ts).
     * Always fails strictly (exit 1) so contradictory catalog data is never published.
     */
    const handleValidationFailure = (reason, details = {}) => {
        const snapshot = {
            verified: false,
            generatedAt: new Date().toISOString(),
            requestedApiVersion: REQUESTED_API_VERSION,
            actualApiVersion: details.actualApiVersion || null,
            errorReason: reason,
            missingVariantIds: details.missingVariantIds || [],
            currencyMismatches: details.currencyMismatches || [],
            priceDiscrepancies: details.priceDiscrepancies || [],
            productsByHandle: {},
        };
        writeSnapshot(snapshot);
        console.error(`[ERROR] Strict Shopify catalog validation failed: ${reason}`);
        process.exit(1);
    };

    if (!domain || !token) {
        handleConnectivityFailure("Missing Shopify Storefront domain or access token");
        return;
    }

    const endpoint = `https://${domain}/api/${REQUESTED_API_VERSION}/graphql.json`;

    const query = `
        query CatalogSnapshot($variantIds: [ID!]!) {
            nodes(ids: $variantIds) {
                ... on ProductVariant {
                    id
                    title
                    availableForSale
                    price {
                        amount
                        currencyCode
                    }
                    product {
                        id
                        handle
                        title
                        availableForSale
                        productType
                    }
                }
            }
        }
    `;

    let response;
    try {
        response = await fetchShopifyGraphQL(endpoint, token, query, {
            variantIds: allLocalVariantIds,
        });
    } catch (err) {
        const message =
            err instanceof Error ? err.message : "Network or API error";
        handleConnectivityFailure(message.replace(token, "[REDACTED]"));
        return;
    }

    const { data, actualApiVersion, deprecatedReason } = response;

    if (!data || !Array.isArray(data.nodes)) {
        handleConnectivityFailure("Incomplete Shopify GraphQL response: missing nodes array");
        return;
    }

    if (actualApiVersion && actualApiVersion !== REQUESTED_API_VERSION) {
        console.warn(
            `[WARN] Shopify API version mismatch: requested ${REQUESTED_API_VERSION}, actual response ${actualApiVersion}`
        );
    }
    if (deprecatedReason) {
        console.warn(`[WARN] Shopify API deprecation header: ${deprecatedReason}`);
    }

    const resolvedByVariantId = new Map();
    const missingVariantIds = [];
    const currencyMismatches = [];

    for (let i = 0; i < allLocalVariantIds.length; i++) {
        const requestedId = allLocalVariantIds[i];
        const node = data.nodes[i];
        if (
            !node ||
            node.id !== requestedId ||
            !node.product ||
            !node.product.id ||
            !node.product.handle ||
            !node.product.title ||
            !node.price ||
            typeof node.availableForSale !== "boolean" ||
            typeof node.product.availableForSale !== "boolean"
        ) {
            missingVariantIds.push(requestedId);
            continue;
        }

        const formattedPrice = formatPrice2(node.price.amount);
        if (formattedPrice === null || !node.price.currencyCode) {
            missingVariantIds.push(requestedId);
            continue;
        }

        if (node.price.currencyCode !== EXPECTED_CURRENCY) {
            currencyMismatches.push({
                variantId: requestedId,
                handle: node.product.handle,
                expectedCurrency: EXPECTED_CURRENCY,
                actualCurrency: node.price.currencyCode,
            });
        }

        resolvedByVariantId.set(requestedId, {
            id: node.id,
            title: node.title,
            availableForSale: node.availableForSale,
            price: formattedPrice,
            currencyCode: node.price.currencyCode,
            productId: node.product.id,
            productHandle: node.product.handle,
            productTitle: node.product.title,
            productAvailableForSale: node.product.availableForSale,
            productType: node.product.productType || null,
        });
    }

    if (missingVariantIds.length > 0) {
        handleValidationFailure(
            `Missing or incomplete Shopify product/variant node(s): ${missingVariantIds.join(", ")}`,
            { actualApiVersion, missingVariantIds }
        );
        return;
    }

    if (currencyMismatches.length > 0) {
        for (const cm of currencyMismatches) {
            console.error(
                `  - Currency mismatch for ${cm.handle} (${cm.variantId}): expected ${cm.expectedCurrency}, got ${cm.actualCurrency}`
            );
        }
        handleValidationFailure(
            `Detected ${currencyMismatches.length} currency mismatch(es); all catalog prices must be ${EXPECTED_CURRENCY}.`,
            { actualApiVersion, currencyMismatches }
        );
        return;
    }

    const productsByHandle = {};
    const priceDiscrepancies = [];
    const handleMismatches = [];

    for (const localProduct of localProducts) {
        const resolvedVariants = [];
        let shopifyProductMeta = null;

        for (const lv of localProduct.variants) {
            const rv = resolvedByVariantId.get(lv.id);
            if (!rv) {
                handleValidationFailure(
                    `Unresolved variant ${lv.id} for ${localProduct.handle}`,
                    { actualApiVersion, missingVariantIds: [lv.id] }
                );
                return;
            }
            if (rv.productHandle !== localProduct.handle) {
                handleMismatches.push(
                    `${lv.id}: productMap handle "${localProduct.handle}" != Shopify handle "${rv.productHandle}"`
                );
            }
            if (!shopifyProductMeta) {
                shopifyProductMeta = rv;
            }

            if (lv.price !== rv.price) {
                priceDiscrepancies.push({
                    handle: localProduct.handle,
                    variantId: lv.id,
                    variantName: lv.name,
                    localPrice: lv.price,
                    shopifyPrice: rv.price,
                    currencyCode: rv.currencyCode,
                });
            }

            resolvedVariants.push({
                id: rv.id,
                title: rv.title,
                price: rv.price,
                currencyCode: rv.currencyCode,
                availableForSale: rv.availableForSale,
            });
        }

        const numericPrices = resolvedVariants.map((v) => Number.parseFloat(v.price));
        const minPrice = Math.min(...numericPrices).toFixed(2);
        const maxPrice = Math.max(...numericPrices).toFixed(2);

        productsByHandle[localProduct.handle] = {
            shopifyProductId: shopifyProductMeta.productId,
            handle: shopifyProductMeta.productHandle,
            shopifyTitle: shopifyProductMeta.productTitle,
            productType: shopifyProductMeta.productType,
            availableForSale: shopifyProductMeta.productAvailableForSale,
            currencyCode: resolvedVariants[0].currencyCode,
            minPrice,
            maxPrice,
            variants: resolvedVariants,
        };
    }

    if (handleMismatches.length > 0) {
        handleValidationFailure(
            `Shopify product handle mismatch(es): ${handleMismatches.join("; ")}`,
            { actualApiVersion }
        );
        return;
    }

    if (priceDiscrepancies.length > 0) {
        for (const d of priceDiscrepancies) {
            console.error(
                `  - Price discrepancy on ${d.handle} (${d.variantName}): productMap=$${d.localPrice}, Shopify=$${d.shopifyPrice} ${d.currencyCode}`
            );
        }
        handleValidationFailure(
            `Detected ${priceDiscrepancies.length} price discrepancy(ies) between productMap.ts and live Shopify. Reconcile prices before publishing.`,
            { actualApiVersion, priceDiscrepancies }
        );
        return;
    }

    const snapshot = {
        verified: true,
        generatedAt: new Date().toISOString(),
        requestedApiVersion: REQUESTED_API_VERSION,
        actualApiVersion: actualApiVersion || REQUESTED_API_VERSION,
        errorReason: null,
        missingVariantIds: [],
        currencyMismatches: [],
        priceDiscrepancies: [],
        productsByHandle,
    };

    writeSnapshot(snapshot);

    console.log(
        `[INFO] Shopify catalog snapshot verified (${Object.keys(productsByHandle).length} products, ${allLocalVariantIds.length} variants, currency ${EXPECTED_CURRENCY}, requested API ${REQUESTED_API_VERSION}, actual API ${snapshot.actualApiVersion}).`
    );
    console.log(
        `[INFO] All ${allLocalVariantIds.length} local variant prices match live Shopify Storefront prices.`
    );
}

main();

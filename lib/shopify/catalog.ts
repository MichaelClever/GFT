import { Product, getProductByHandle } from "./productMap";
import type { OgImageKey } from "@/lib/seo/metadata";

export type RelatedProductLink = {
    label: string;
    href: string;
    description: string;
    categoryLabel: string;
};

export type CatalogEntry = {
    /** Short canonical website slug used at /products/<slug> */
    slug: string;
    /** Exact Shopify product handle in productMap.ts (unchanged) */
    shopifyHandle: string;
    /** Whether this product currently has a published dedicated page */
    hasDedicatedPage: boolean;
    /** Subject/specials portal where this product is featured */
    portalHref: string;
    portalLabel: string;
    /** Clean display title for the H1 & breadcrumbs */
    displayTitle: string;
    /** Verified author/inventor credit where applicable */
    authorAttribution?: string;
    /** Concise factual summary grounded strictly in existing repository copy */
    shortSummary?: string;
    /** Existing Vimeo URLs (reused unchanged from subject portals) */
    detailsVideoUrl?: string;
    howToPlayVideoUrl?: string;
    /** SEO & social preview metadata for dedicated pages */
    seo?: {
        title: string;
        description: string;
        ogImageKey: OgImageKey;
    };
    /** Related games and educational resources (never links to unimplemented /products/* routes) */
    relatedGames?: RelatedProductLink[];
    relatedResources?: {
        href: string;
        label: string;
        description?: string;
    }[];
};

/**
 * Reusable canonical slug mapping for the entire Games For Thinkers catalog.
 *
 * Phase 4B enables dedicated pages for the two approved pilot products only:
 *   - /products/equations
 *   - /products/wff-n-proof
 *
 * All remaining entries keep `hasDedicatedPage: false` until approved in Phase 4C.
 * The Complete Thinkers Library remains deferred pending owner reconciliation.
 */
export const CATALOG_ENTRIES: CatalogEntry[] = [
    {
        slug: "equations",
        shopifyHandle: "equations-the-game-of-creative-mathematics",
        hasDedicatedPage: true,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "EQUATIONS: The Game of Creative Mathematics",
        authorAttribution: "By Layman E. Allen (University of Michigan)",
        shortSummary:
            "The 1962 resource allocation mathematics board game covering elementary arithmetic through fractions, decimals, algebra, logarithms, and functions for families and classrooms.",
        detailsVideoUrl:
            "https://player.vimeo.com/video/1176696375?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        howToPlayVideoUrl:
            "https://player.vimeo.com/video/72991096?autoplay=1&muted=0",
        seo: {
            title: "EQUATIONS: The Game of Creative Mathematics | Games For Thinkers",
            description:
                "Buy EQUATIONS: The Game of Creative Mathematics, the classic resource allocation math board game covering arithmetic, fractions, algebra, and functions.",
            ogImageKey: "productEquations",
        },
        relatedGames: [
            {
                label: "WFF ’N PROOF: The Game of Modern Logic",
                href: "/products/wff-n-proof",
                description:
                    "The original 1961 21-level symbolic logic classic that introduced the resource allocation game format.",
                categoryLabel: "Logic Games",
            },
            {
                label: "ON-SETS: The Game of Set Theory",
                href: "/math",
                description:
                    "Explore union, intersection, complement, and set inclusion in our Math Games portal.",
                categoryLabel: "Math Games Portal",
            },
            {
                label: "The Real Numbers Game & Math Games Bundle",
                href: "/math",
                description:
                    "Find the 5-game pocket prelude to EQUATIONS, Classroom Sets, and bundled math savings in Math Games.",
                categoryLabel: "Math Games Portal",
            },
            {
                label: "7-Game Special & Bundles",
                href: "/specials",
                description:
                    "Save on multi-game assortments including the deluxe version of EQUATIONS with the Learning to Play DVD.",
                categoryLabel: "Bundles & Specials",
            },
        ],
        relatedResources: [
            {
                href: "/math",
                label: "Math Games Portal",
                description: "all 8 math games, software & bundles",
            },
            {
                href: "/research/summary-of-research",
                label: "Summary of Research",
                description: "historical classroom EQUATIONS studies",
            },
            {
                href: "/research/naked-math",
                label: "Naked Math",
                description: "essay on resource allocation math games",
            },
            {
                href: "/research/math-education-in-america",
                label: "Math Education in America",
            },
            {
                href: "/teachers",
                label: "Teachers & Classroom Sets",
                description: "36-student tournament kits & free demos",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    {
        slug: "wff-n-proof",
        shopifyHandle: "wff-n-proof-the-game-of-modern-logic",
        hasDedicatedPage: true,
        portalHref: "/logic",
        portalLabel: "Logic Games",
        displayTitle: "WFF ’N PROOF: The Game of Modern Logic",
        authorAttribution: "By Layman E. Allen (University of Michigan)",
        shortSummary:
            "The original 1961 classic featuring 21 progressive game levels that teach Well Formed Formulas, rules of inference, and logical proof for students, families, and adults.",
        detailsVideoUrl:
            "https://player.vimeo.com/video/1193778699?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        howToPlayVideoUrl:
            "https://player.vimeo.com/video/76226006?fl=pl&fe=cm&autoplay=1&muted=0",
        seo: {
            title: "WFF ’N PROOF: The Game of Modern Logic | Games For Thinkers",
            description:
                "Buy WFF ’N PROOF, the 1961 21-level modern logic board game teaching Well Formed Formulas, rules of inference, and symbolic proof for students and adults.",
            ogImageKey: "productWffNProof",
        },
        relatedGames: [
            {
                label: "EQUATIONS: The Game of Creative Mathematics",
                href: "/products/equations",
                description:
                    "The companion resource allocation math game adapted directly from the WFF ’N PROOF format in 1962.",
                categoryLabel: "Math Games",
            },
            {
                label: "WFF: The Beginners Game of Modern Logic",
                href: "/logic",
                description:
                    "Includes the first two speed games (Shake-a-WFF and Count-a-WFF) in our Logic Games portal.",
                categoryLabel: "Logic Games Portal",
            },
            {
                label: "TAC-TICKLE, QWIK-SANE & CONFIGURATIONS",
                href: "/logic",
                description:
                    "Explore pure strategy pocket kits, topological puzzles, and geometric solitaire challenges in Logic Games.",
                categoryLabel: "Logic Games Portal",
            },
            {
                label: "7-Game Special & You Pick 3",
                href: "/specials",
                description:
                    "Combine WFF ’N PROOF with other flagship Games For Thinkers titles at discounted bundle pricing.",
                categoryLabel: "Bundles & Specials",
            },
        ],
        relatedResources: [
            {
                href: "/logic",
                label: "Logic Games Portal",
                description: "all 5 logic, strategy & puzzle games",
            },
            {
                href: "/research/summary-of-research",
                label: "Summary of Research",
                description: "historical WFF ’N PROOF classroom studies",
            },
            {
                href: "/teachers",
                label: "Teachers & Classroom Sets",
                description: "36-student WFF ’N PROOF tournament kits",
            },
            {
                href: "/specials",
                label: "Bundles & Specials",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    // --- Remaining catalog entries mapped for Phase 4C expansion (hasDedicatedPage: false) ---
    {
        slug: "on-sets",
        shopifyHandle: "on-sets-the-game-of-set-theory",
        hasDedicatedPage: false,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "ON-SETS: The Game of Set Theory",
    },
    {
        slug: "on-words",
        shopifyHandle: "on-words-the-game-of-word-structures",
        hasDedicatedPage: false,
        portalHref: "/language",
        portalLabel: "Language Games",
        displayTitle: "ON-WORDS: The Game of Word Structures",
    },
    {
        slug: "linguishtik",
        shopifyHandle: "linguishtik-a-creative-language-game",
        hasDedicatedPage: false,
        portalHref: "/language",
        portalLabel: "Language Games",
        displayTitle: "LinguiSHTIK: A Creative Language Game",
    },
    {
        slug: "queries-n-theories",
        shopifyHandle: "queries-n-theories-the-game-of-science-and-language",
        hasDedicatedPage: false,
        portalHref: "/science",
        portalLabel: "Science Games",
        displayTitle: "QUERIES ’N THEORIES: The Game of Science and Language",
    },
    {
        slug: "the-propaganda-game",
        shopifyHandle: "the-propaganda-game",
        hasDedicatedPage: false,
        portalHref: "/social-studies",
        portalLabel: "Social Studies Games",
        displayTitle: "The Propaganda Game",
    },
    {
        slug: "wff",
        shopifyHandle: "wff-the-beginners-game-of-modern-logic",
        hasDedicatedPage: false,
        portalHref: "/logic",
        portalLabel: "Logic Games",
        displayTitle: "WFF: The Beginners Game of Modern Logic",
    },
    {
        slug: "real-numbers",
        shopifyHandle: "real-numbers",
        hasDedicatedPage: false,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "The Real Numbers Game",
    },
    {
        slug: "qwik-sane",
        shopifyHandle: "qwik-sane-an-intriguing-topological-puzzle",
        hasDedicatedPage: false,
        portalHref: "/logic",
        portalLabel: "Logic Games",
        displayTitle: "QWIK-SANE: An Intriguing Topological Puzzle",
    },
    {
        slug: "tac-tickle",
        shopifyHandle: "tac-tickle-a-challenging-game-of-pure-strategy",
        hasDedicatedPage: false,
        portalHref: "/logic",
        portalLabel: "Logic Games",
        displayTitle: "TAC-TICKLE: A Challenging Game of Pure Strategy",
    },
    {
        slug: "the-geometry-of-incidence",
        shopifyHandle: "the-geometry-of-incidence",
        hasDedicatedPage: false,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "The Geometry of Incidence",
    },
    {
        slug: "equations-mastery-collection-cd",
        shopifyHandle: "equations-mastery-collection-cd",
        hasDedicatedPage: false,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "EQUATIONS Mastery Collection CD (PC Only)",
    },
    {
        slug: "equations-mastery-collection-windows-digital-download",
        shopifyHandle: "equations-mastery-collection-windows-digital-download",
        hasDedicatedPage: false,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "EQUATIONS Mastery Collection - Windows Digital Download",
    },
    {
        slug: "classroom-set",
        shopifyHandle: "classroom-set",
        hasDedicatedPage: false,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "Classroom Set",
    },
    {
        slug: "7-game-special",
        shopifyHandle: "7-game-special",
        hasDedicatedPage: false,
        portalHref: "/specials",
        portalLabel: "Specials",
        displayTitle: "7-Game Special",
    },
    {
        // Deferred until Complete 13-Game vs 14-Item naming, Shopify checkout title & savings math are reconciled
        slug: "complete-thinkers-library",
        shopifyHandle: "complete-14-item-thinkers-library",
        hasDedicatedPage: false,
        portalHref: "/specials",
        portalLabel: "Specials",
        displayTitle: "Complete 13-Game Thinkers Library",
    },
    {
        slug: "you-pick-3-game-special",
        shopifyHandle: "you-pick-3-game-special",
        hasDedicatedPage: false,
        portalHref: "/specials",
        portalLabel: "Specials",
        displayTitle: "You Pick 3-Game Special",
    },
    {
        slug: "math-games-bundle",
        shopifyHandle: "math-games-bundle",
        hasDedicatedPage: false,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "Math Games Bundle",
    },
    {
        slug: "configurations",
        shopifyHandle: "configurations",
        hasDedicatedPage: false,
        portalHref: "/logic",
        portalLabel: "Logic Games",
        displayTitle: "Configurations",
    },
];

export function getImplementedCatalogEntries(): CatalogEntry[] {
    return CATALOG_ENTRIES.filter((entry) => entry.hasDedicatedPage);
}

export function getCatalogEntryBySlug(slug: string): CatalogEntry | undefined {
    return CATALOG_ENTRIES.find(
        (entry) => entry.slug === slug && entry.hasDedicatedPage
    );
}

export function getCatalogEntryByShopifyHandle(
    shopifyHandle: string
): CatalogEntry | undefined {
    return CATALOG_ENTRIES.find(
        (entry) => entry.shopifyHandle === shopifyHandle
    );
}

/**
 * Returns the canonical `/products/<slug>` path ONLY when the product has an
 * implemented dedicated page; returns `null` for all unimplemented products so
 * components never emit links to unpublished routes.
 */
export function getImplementedProductHrefByHandle(
    shopifyHandle: string
): string | null {
    const entry = getCatalogEntryByShopifyHandle(shopifyHandle);
    if (!entry || !entry.hasDedicatedPage) return null;
    return `/products/${entry.slug}`;
}

export function getCatalogProductWithEntry(slug: string): {
    entry: CatalogEntry;
    product: Product;
} | null {
    const entry = getCatalogEntryBySlug(slug);
    if (!entry) return null;
    const product = getProductByHandle(entry.shopifyHandle);
    if (!product) return null;
    return { entry, product };
}

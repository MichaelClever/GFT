import Link from "next/link";
import { products } from "@/lib/shopify/productMap";
import { getCatalogEntryByShopifyHandle } from "@/lib/shopify/catalog";

type CatalogEntryMeta = {
    summary: string;
    portalHref: string;
    portalLabel: string;
    secondaryHref?: string;
    secondaryLabel?: string;
};

const CATALOG_META: Record<string, CatalogEntryMeta> = {
    "equations-the-game-of-creative-mathematics": {
        summary:
            "Resource allocation math game exploring arithmetic, fractions, decimals, algebra, logarithms, and functions through strategic play.",
        portalHref: "/math",
        portalLabel: "Math Games",
    },
    "on-sets-the-game-of-set-theory": {
        summary:
            "Set theory resource allocation game covering union, intersection, complement, set identity, and set inclusion.",
        portalHref: "/math",
        portalLabel: "Math Games",
    },
    "on-words-the-game-of-word-structures": {
        summary:
            "Word structure game building spelling, vocabulary, and intersecting word networks with optional grammar, phonetics, and derivation constraints.",
        portalHref: "/language",
        portalLabel: "Language Games",
    },
    "linguishtik-a-creative-language-game": {
        summary:
            "Creative language resource allocation game focused on spelling, vocabulary, word functions, grammar, and sentence structure.",
        portalHref: "/language",
        portalLabel: "Language Games",
    },
    "queries-n-theories-the-game-of-science-and-language": {
        summary:
            "13-level scientific code-breaking game simulating the scientific method through transformational languages and critical queries.",
        portalHref: "/science",
        portalLabel: "Science Games",
    },
    "the-propaganda-game": {
        summary:
            "Social studies and media literacy game teaching players to identify persuasion techniques and faulty reasoning.",
        portalHref: "/social-studies",
        portalLabel: "Social Studies Games",
    },
    "wff-n-proof-the-game-of-modern-logic": {
        summary:
            "The original 1961 21-level modern logic classic covering Well Formed Formulas, rules of inference, and logical proof.",
        portalHref: "/logic",
        portalLabel: "Logic Games",
    },
    "wff-the-beginners-game-of-modern-logic": {
        summary:
            "Introductory two-game set featuring Shake-a-WFF and Count-a-WFF to teach Well Formed Formulas in symbolic logic.",
        portalHref: "/logic",
        portalLabel: "Logic Games",
    },
    "real-numbers": {
        summary:
            "Pocket-sized 5-game prelude to EQUATIONS introducing real, rational, irrational, integer, and natural numbers.",
        portalHref: "/math",
        portalLabel: "Math Games",
    },
    "qwik-sane-an-intriguing-topological-puzzle": {
        summary:
            "Solitaire topological puzzle by James R. O’Neil designed for concentrated, step-by-step reasoning.",
        portalHref: "/logic",
        portalLabel: "Logic Games",
    },
    "tac-tickle-a-challenging-game-of-pure-strategy": {
        summary:
            "Pocket-sized 16-game pure strategy kit by Harry D. Ruderman combining simple rules with deep tactical complexity.",
        portalHref: "/logic",
        portalLabel: "Logic Games",
    },
    "the-geometry-of-incidence": {
        summary:
            "Projective geometry book exploring fundamental concepts, theorems, and history—the inspiration for CONFIGURATIONS.",
        portalHref: "/math",
        portalLabel: "Math Games",
    },
    "equations-mastery-collection-cd": {
        summary:
            "PC Only CD edition containing the DIG Math Program and EQUATIONS Challenge Matches software anthology.",
        portalHref: "/math",
        portalLabel: "Math Games",
    },
    "equations-mastery-collection-windows-digital-download": {
        summary:
            "Downloadable Windows 10/11 edition of DIG Math and EQUATIONS Challenge Matches (digital download only; not compatible with macOS).",
        portalHref: "/math",
        portalLabel: "Math Games",
    },
    "classroom-set": {
        summary:
            "Tournament kit for up to 36 students (12 game sets, boards, timers, and manuals), available for EQUATIONS, ON-SETS, ON-WORDS, LinguiSHTIK, PROPAGANDA, or WFF ’N PROOF.",
        portalHref: "/math",
        portalLabel: "Math Games",
        secondaryHref: "/teachers",
        secondaryLabel: "Teachers",
    },
    "7-game-special": {
        summary:
            "Discounted assortment of seven flagship games: Deluxe EQUATIONS (with DVD), WFF ’N PROOF, ON-SETS, ON-WORDS, LinguiSHTIK, QUERIES ’N THEORIES, and The PROPAGANDA Game.",
        portalHref: "/specials",
        portalLabel: "Specials",
    },
    "complete-14-item-thinkers-library": {
        summary:
            "Complete 13-game library combining the seven flagship games, WFF, Real Numbers, EQUATIONS Mastery Collection software, CONFIGURATIONS, TAC-TICKLE, and QWIK-SANE.",
        portalHref: "/specials",
        portalLabel: "Specials",
    },
    "you-pick-3-game-special": {
        summary:
            "Build-your-own 3-game bundle allowing you to select any three featured titles from our core lineup.",
        portalHref: "/specials",
        portalLabel: "Specials",
    },
    "math-games-bundle": {
        summary:
            "Discounted math trio including Deluxe EQUATIONS (with DVD), ON-SETS: The Game of Set Theory, and The Real Numbers Game.",
        portalHref: "/math",
        portalLabel: "Math Games",
    },
    configurations: {
        summary:
            "Series of solitaire geometric puzzles based on Harold L. Dorwart’s book The Geometry of Incidence.",
        portalHref: "/logic",
        portalLabel: "Logic Games",
    },
};

const PORTAL_LINKS = [
    { href: "/math", label: "Math Games" },
    { href: "/logic", label: "Logic Games" },
    { href: "/language", label: "Language Games" },
    { href: "/science", label: "Science Games" },
    { href: "/social-studies", label: "Social Studies Games" },
    { href: "/specials", label: "Bundles & Specials" },
    { href: "/teachers", label: "Teachers" },
    { href: "/research", label: "Research Library" },
];

export function ShopCatalogDirectory() {
    return (
        <section
            aria-label="Catalog summaries and subject portals"
            className="w-full mt-14 space-y-6"
        >
            <details className="group bg-[#1a0f0a]/90 border-2 border-[#8c6a1d] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.75)] overflow-hidden">
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer px-6 py-4 md:px-8 md:py-5 flex items-center justify-between gap-4 hover:bg-[#2a1b12]/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#fdf5d3]">
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                        <span className="font-cinzel text-lg md:text-xl font-bold text-[#f3e5ab] tracking-wide">
                            Explore Catalog Summaries &amp; Subject Portals
                        </span>
                        <span className="font-lora text-sm italic text-[#d4af37]/90">
                            All {products.length} products with subject guides
                        </span>
                    </div>
                    <span
                        aria-hidden="true"
                        className="text-[#d4af37] text-lg font-bold transition-transform duration-300 group-open:rotate-180 shrink-0"
                    >
                        ▾
                    </span>
                </summary>

                <div className="border-t border-[#8c6a1d]/40 px-6 py-6 md:px-8 md:py-8 bg-[#0a0502]/70 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {products.map((product) => {
                            const meta = CATALOG_META[product.handle];
                            const catalogEntry = getCatalogEntryByShopifyHandle(
                                product.handle
                            );
                            const pilotHref = catalogEntry?.hasDedicatedPage
                                ? `/products/${catalogEntry.slug}`
                                : null;
                            const pilotShortName =
                                catalogEntry?.displayTitle.split(":")[0] ||
                                product.title;
                            return (
                                <article
                                    key={product.handle}
                                    className="border border-[#8c6a1d]/35 rounded-lg p-4 bg-[#1a0f0a]/60 space-y-2"
                                >
                                    <div className="flex items-baseline justify-between gap-3">
                                        <h3 className="font-cinzel text-sm md:text-base font-bold text-[#f3e5ab] leading-snug">
                                            {product.title}
                                        </h3>
                                        <span className="font-lora text-xs text-[#d4af37] shrink-0">
                                            {product.category}
                                        </span>
                                    </div>
                                    <p className="font-lora text-sm text-[#f1e5d1]/90 leading-relaxed">
                                        {meta?.summary}
                                    </p>
                                    {meta && (
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs md:text-sm font-cinzel">
                                            {pilotHref && (
                                                <Link
                                                    href={pilotHref}
                                                    className="text-[#f3e5ab] hover:text-white underline underline-offset-4 decoration-[#d4af37] font-bold transition-colors"
                                                >
                                                    View {pilotShortName} Product Details &rarr;
                                                </Link>
                                            )}
                                            <Link
                                                href={meta.portalHref}
                                                className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors"
                                            >
                                                View in {meta.portalLabel} &rarr;
                                            </Link>
                                            {meta.secondaryHref &&
                                                meta.secondaryLabel && (
                                                    <Link
                                                        href={meta.secondaryHref}
                                                        className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors"
                                                    >
                                                        {meta.secondaryLabel} &rarr;
                                                    </Link>
                                                )}
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                </div>
            </details>

            <nav
                aria-label="Browse by subject portal"
                className="bg-[#1a0f0a]/80 border border-[#8c6a1d]/60 rounded-xl px-6 py-5 text-center"
            >
                <h2 className="font-cinzel text-sm md:text-base font-bold uppercase tracking-wider text-[#f3e5ab] mb-3">
                    Browse by Subject Portal
                </h2>
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-lora text-sm md:text-base">
                    {PORTAL_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </nav>
        </section>
    );
}

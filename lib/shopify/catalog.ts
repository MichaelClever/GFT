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
 * Phase 4C implements 18 dedicated product pages (2 approved Phase 4B pilots +
 * 16 eligible catalog products).
 *
 * Two products remain intentionally deferred pending owner factual reconciliation:
 *   1. `complete-thinkers-library` (Shopify 14-item vs website 13-game title/contents & savings math)
 *   2. `equations-mastery-collection-cd` (title "PC Only" vs legacy description claiming Windows & Mac)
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
                label: "ON-SETS: The Game of Set Theory",
                href: "/products/on-sets",
                description:
                    "Resource allocation math game exploring union, intersection, complement, set identity, and set inclusion.",
                categoryLabel: "Math Games",
            },
            {
                label: "The Real Numbers Game",
                href: "/products/real-numbers",
                description:
                    "Pocket-sized 5-game prelude to EQUATIONS introducing real, rational, irrational, integer, and natural numbers.",
                categoryLabel: "Math Games",
            },
            {
                label: "Math Games Bundle",
                href: "/products/math-games-bundle",
                description:
                    "Save on Deluxe EQUATIONS (with Learning to Play DVD), ON-SETS, and The Real Numbers Game together.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "Classroom Set",
                href: "/products/classroom-set",
                description:
                    "36-student tournament kit with 12 game sets, boards, timers, and manuals available for EQUATIONS.",
                categoryLabel: "Classroom Sets",
            },
        ],
        relatedResources: [
            {
                href: "/math",
                label: "Math Games Portal",
                description: "all 8 math games, software & bundles",
            },
            {
                href: "/products/wff-n-proof",
                label: "WFF ’N PROOF",
                description: "the 1961 logic classic that inspired EQUATIONS",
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
                label: "WFF: The Beginners Game of Modern Logic",
                href: "/products/wff",
                description:
                    "Introductory two-game kit featuring Shake-a-WFF and Count-a-WFF to learn Well Formed Formulas.",
                categoryLabel: "Logic Games",
            },
            {
                label: "EQUATIONS: The Game of Creative Mathematics",
                href: "/products/equations",
                description:
                    "The companion resource allocation math game adapted directly from the WFF ’N PROOF format in 1962.",
                categoryLabel: "Math Games",
            },
            {
                label: "Classroom Set",
                href: "/products/classroom-set",
                description:
                    "36-student tournament box with 12 game sets, boards, timers, and manuals available for WFF ’N PROOF.",
                categoryLabel: "Classroom Sets",
            },
            {
                label: "7-Game Special",
                href: "/products/7-game-special",
                description:
                    "Discounted bundle featuring WFF ’N PROOF alongside six other flagship Games For Thinkers titles.",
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
                href: "/products/you-pick-3-game-special",
                label: "You Pick 3 Game Special",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    {
        slug: "on-sets",
        shopifyHandle: "on-sets-the-game-of-set-theory",
        hasDedicatedPage: true,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "ON-SETS: The Game of Set Theory",
        authorAttribution:
            "By Layman E. Allen (University of Michigan), Peter Kugel (M.I.T.) and Martin Owens (Mitre Corporation)",
        shortSummary:
            "A resource allocation board game exploring union, intersection, set difference, complement, set identity, set inclusion, and the null and universal sets.",
        detailsVideoUrl:
            "https://player.vimeo.com/video/1176706242?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        howToPlayVideoUrl:
            "https://player.vimeo.com/video/78000358?autoplay=1&muted=0",
        seo: {
            title: "ON-SETS: The Game of Set Theory | Games For Thinkers",
            description:
                "Buy ON-SETS: The Game of Set Theory, a resource allocation math board game exploring union, intersection, complement, set identity, and set inclusion.",
            ogImageKey: "productOnSets",
        },
        relatedGames: [
            {
                label: "EQUATIONS: The Game of Creative Mathematics",
                href: "/products/equations",
                description:
                    "Companion resource allocation math game covering arithmetic, fractions, decimals, algebra, and functions.",
                categoryLabel: "Math Games",
            },
            {
                label: "Math Games Bundle",
                href: "/products/math-games-bundle",
                description:
                    "Discounted math trio including Deluxe EQUATIONS (with DVD), ON-SETS, and The Real Numbers Game.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "Classroom Set",
                href: "/products/classroom-set",
                description:
                    "36-student tournament kit with 12 game sets, boards, timers, and manuals available for ON-SETS.",
                categoryLabel: "Classroom Sets",
            },
            {
                label: "7-Game Special",
                href: "/products/7-game-special",
                description:
                    "Seven flagship academic games including ON-SETS, EQUATIONS, and WFF ’N PROOF at discounted pricing.",
                categoryLabel: "Bundles & Specials",
            },
        ],
        relatedResources: [
            {
                href: "/math",
                label: "Math Games Portal",
                description: "all math games, software & bundles",
            },
            {
                href: "/research/summary-of-research",
                label: "Summary of Research",
            },
            {
                href: "/teachers",
                label: "Teachers & Classroom Sets",
            },
            {
                href: "/products/you-pick-3-game-special",
                label: "You Pick 3 Game Special",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    {
        slug: "real-numbers",
        shopifyHandle: "real-numbers",
        hasDedicatedPage: true,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "The Real Numbers Game",
        authorAttribution: "By Layman E. Allen (University of Michigan)",
        shortSummary:
            "A handy 5-game pocket kit designed as a prelude to EQUATIONS, exploring real, rational, irrational, integer, and natural numbers.",
        howToPlayVideoUrl:
            "https://player.vimeo.com/video/76225966?fl=tl&fe=ec&autoplay=1&muted=0",
        seo: {
            title: "The Real Numbers Game Pocket Math Kit | Games For Thinkers",
            description:
                "Buy The Real Numbers Game, a pocket-sized 5-game prelude to EQUATIONS introducing real, rational, irrational, integer, and natural numbers.",
            ogImageKey: "productRealNumbers",
        },
        relatedGames: [
            {
                label: "EQUATIONS: The Game of Creative Mathematics",
                href: "/products/equations",
                description:
                    "The flagship resource allocation math board game that The Real Numbers Game prepares players to enjoy.",
                categoryLabel: "Math Games",
            },
            {
                label: "Math Games Bundle",
                href: "/products/math-games-bundle",
                description:
                    "Includes Deluxe EQUATIONS (with DVD), ON-SETS, and The Real Numbers Game at a discounted bundle price.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "ON-SETS: The Game of Set Theory",
                href: "/products/on-sets",
                description:
                    "Explore union, intersection, set difference, and set inclusion in the companion set theory game.",
                categoryLabel: "Math Games",
            },
            {
                label: "WFF: The Beginners Game of Modern Logic",
                href: "/products/wff",
                description:
                    "Pocket-sized beginner logic kit introducing Well Formed Formulas through two fast-paced speed games.",
                categoryLabel: "Logic Games",
            },
        ],
        relatedResources: [
            {
                href: "/math",
                label: "Math Games Portal",
            },
            {
                href: "/research/naked-math",
                label: "Naked Math",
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
    {
        slug: "the-geometry-of-incidence",
        shopifyHandle: "the-geometry-of-incidence",
        hasDedicatedPage: true,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "The Geometry of Incidence",
        authorAttribution: "By Harold L. Dorwart",
        shortSummary:
            "A projective geometry book focusing on fundamental concepts, theorems, and historical perspective—the direct inspiration for the CONFIGURATIONS puzzle game.",
        seo: {
            title: "The Geometry of Incidence Book | Games For Thinkers",
            description:
                "Buy The Geometry of Incidence, the projective geometry book exploring fundamental theorems and history that inspired the CONFIGURATIONS puzzle game.",
            ogImageKey: "productGeometryOfIncidence",
        },
        relatedGames: [
            {
                label: "CONFIGURATIONS",
                href: "/products/configurations",
                description:
                    "The series of solitaire geometric puzzles directly based on Harold L. Dorwart’s The Geometry of Incidence.",
                categoryLabel: "Logic Games",
            },
            {
                label: "EQUATIONS: The Game of Creative Mathematics",
                href: "/products/equations",
                description:
                    "Flagship resource allocation mathematics board game spanning arithmetic through algebra and functions.",
                categoryLabel: "Math Games",
            },
            {
                label: "ON-SETS: The Game of Set Theory",
                href: "/products/on-sets",
                description:
                    "Strategic math game exploring foundational set theory concepts.",
                categoryLabel: "Math Games",
            },
            {
                label: "QWIK-SANE: An Intriguing Topological Puzzle",
                href: "/products/qwik-sane",
                description:
                    "Solitaire topological puzzle designed for concentrated, careful reasoning.",
                categoryLabel: "Logic Games",
            },
        ],
        relatedResources: [
            {
                href: "/math",
                label: "Math Games Portal",
            },
            {
                href: "/logic",
                label: "Logic Games Portal",
                description: "including CONFIGURATIONS",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    {
        // Deferred pending owner reconciliation of "PC Only" title vs legacy Windows/Mac description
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
        hasDedicatedPage: true,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "EQUATIONS Mastery Collection - Windows Digital Download",
        shortSummary:
            "Downloadable Windows 10 and Windows 11 edition of the DIG Math Program and EQUATIONS Challenge Matches software. Digital download only; no physical CD shipped; not compatible with macOS.",
        seo: {
            title: "EQUATIONS Mastery Collection Download | Games For Thinkers",
            description:
                "Buy the EQUATIONS Mastery Collection Windows 10/11 digital download with DIG Math and EQUATIONS Challenge Matches software. Not compatible with macOS.",
            ogImageKey: "productEquationsMasteryWindows",
        },
        relatedGames: [
            {
                label: "EQUATIONS: The Game of Creative Mathematics",
                href: "/products/equations",
                description:
                    "The physical resource allocation mathematics board game paired with the EQUATIONS Mastery software.",
                categoryLabel: "Math Games",
            },
            {
                label: "Math Games Bundle",
                href: "/products/math-games-bundle",
                description:
                    "Combine Deluxe EQUATIONS (with DVD), ON-SETS, and The Real Numbers Game in one discounted bundle.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "ON-SETS: The Game of Set Theory",
                href: "/products/on-sets",
                description:
                    "Strategic set theory board game covering union, intersection, complement, and set inclusion.",
                categoryLabel: "Math Games",
            },
            {
                label: "Classroom Set",
                href: "/products/classroom-set",
                description:
                    "36-student tournament kit for school and club EQUATIONS play.",
                categoryLabel: "Classroom Sets",
            },
        ],
        relatedResources: [
            {
                href: "/math",
                label: "Math Games Portal",
                description: "includes physical CD & board game editions",
            },
            {
                href: "/research/summary-of-research",
                label: "Summary of Research",
            },
            {
                href: "/research/online-games",
                label: "Online Games: What Do They Teach?",
            },
            {
                href: "/teachers",
                label: "Teachers & Classroom Sets",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    {
        slug: "wff",
        shopifyHandle: "wff-the-beginners-game-of-modern-logic",
        hasDedicatedPage: true,
        portalHref: "/logic",
        portalLabel: "Logic Games",
        displayTitle: "WFF: The Beginners Game of Modern Logic",
        authorAttribution: "By Layman E. Allen (University of Michigan)",
        shortSummary:
            "Includes the first two fast-paced speed games from the WFF ’N PROOF series—Shake-a-WFF and Count-a-WFF—to teach Well Formed Formulas in symbolic logic.",
        seo: {
            title: "WFF: The Beginners Game of Modern Logic | Games For Thinkers",
            description:
                "Buy WFF, the introductory two-game symbolic logic kit featuring Shake-a-WFF and Count-a-WFF to teach Well Formed Formulas to beginners and families.",
            ogImageKey: "productWff",
        },
        relatedGames: [
            {
                label: "WFF ’N PROOF: The Game of Modern Logic",
                href: "/products/wff-n-proof",
                description:
                    "The complete 21-level modern logic classic expanding from WFF recognition into rules of inference and proof.",
                categoryLabel: "Logic Games",
            },
            {
                label: "TAC-TICKLE: A Challenging Game of Pure Strategy",
                href: "/products/tac-tickle",
                description:
                    "Pocket-sized 16-game pure strategy kit with molded foam travel boards and cubes.",
                categoryLabel: "Logic Games",
            },
            {
                label: "QWIK-SANE: An Intriguing Topological Puzzle",
                href: "/products/qwik-sane",
                description:
                    "Pocket topological solitaire puzzle calling for concentrated, step-by-step reasoning.",
                categoryLabel: "Logic Games",
            },
            {
                label: "The Real Numbers Game",
                href: "/products/real-numbers",
                description:
                    "Pocket-sized 5-game math kit introducing real, rational, irrational, integer, and natural numbers.",
                categoryLabel: "Math Games",
            },
        ],
        relatedResources: [
            {
                href: "/logic",
                label: "Logic Games Portal",
            },
            {
                href: "/research/summary-of-research",
                label: "Summary of Research",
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
    {
        slug: "qwik-sane",
        shopifyHandle: "qwik-sane-an-intriguing-topological-puzzle",
        hasDedicatedPage: true,
        portalHref: "/logic",
        portalLabel: "Logic Games",
        displayTitle: "QWIK-SANE: An Intriguing Topological Puzzle",
        authorAttribution:
            "By James R. O’Neal (U.S. Treasury Dept, retired)",
        shortSummary:
            "A solitaire topological puzzle that is simple in design and theme yet requires concentrated reasoning and patience to solve in the specified manner.",
        howToPlayVideoUrl:
            "https://player.vimeo.com/video/76225965?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        seo: {
            title: "QWIK-SANE Topological Solitaire Puzzle | Games For Thinkers",
            description:
                "Buy QWIK-SANE, an intriguing topological solitaire puzzle designed for concentrated reasoning and step-by-step problem solving.",
            ogImageKey: "productQwikSane",
        },
        relatedGames: [
            {
                label: "TAC-TICKLE: A Challenging Game of Pure Strategy",
                href: "/products/tac-tickle",
                description:
                    "Pocket-sized 16-game pure strategy kit with molded travel boards and cubes.",
                categoryLabel: "Logic Games",
            },
            {
                label: "CONFIGURATIONS",
                href: "/products/configurations",
                description:
                    "Series of solitaire geometric puzzles based on Harold L. Dorwart’s The Geometry of Incidence.",
                categoryLabel: "Logic Games",
            },
            {
                label: "WFF ’N PROOF: The Game of Modern Logic",
                href: "/products/wff-n-proof",
                description:
                    "The original 1961 21-level modern logic classic teaching propositional logic and proof.",
                categoryLabel: "Logic Games",
            },
            {
                label: "WFF: The Beginners Game of Modern Logic",
                href: "/products/wff",
                description:
                    "Two fast-paced beginner speed games introducing Well Formed Formulas in symbolic logic.",
                categoryLabel: "Logic Games",
            },
        ],
        relatedResources: [
            {
                href: "/logic",
                label: "Logic Games Portal",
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
    {
        slug: "tac-tickle",
        shopifyHandle: "tac-tickle-a-challenging-game-of-pure-strategy",
        hasDedicatedPage: true,
        portalHref: "/logic",
        portalLabel: "Logic Games",
        displayTitle: "TAC-TICKLE: A Challenging Game of Pure Strategy",
        authorAttribution: "By Harry D. Ruderman (Hunter College)",
        shortSummary:
            "A pocket-sized 16-game pure strategy kit with molded foam playing boards, cubes, and directions—simple to learn yet deceptively deep in tactical play.",
        howToPlayVideoUrl:
            "https://player.vimeo.com/video/76225967?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        seo: {
            title: "TAC-TICKLE: Pure Strategy Pocket Game | Games For Thinkers",
            description:
                "Buy TAC-TICKLE, a pocket-sized 16-game pure strategy kit by Harry D. Ruderman with molded travel boards, cubes, and deceptively deep tactical play.",
            ogImageKey: "productTacTickle",
        },
        relatedGames: [
            {
                label: "QWIK-SANE: An Intriguing Topological Puzzle",
                href: "/products/qwik-sane",
                description:
                    "Solitaire topological puzzle calling for concentrated, step-by-step reasoning.",
                categoryLabel: "Logic Games",
            },
            {
                label: "CONFIGURATIONS",
                href: "/products/configurations",
                description:
                    "Solitaire geometric puzzles inspired by Harold L. Dorwart’s The Geometry of Incidence.",
                categoryLabel: "Logic Games",
            },
            {
                label: "WFF ’N PROOF: The Game of Modern Logic",
                href: "/products/wff-n-proof",
                description:
                    "The flagship 21-level modern logic board game by Layman E. Allen.",
                categoryLabel: "Logic Games",
            },
            {
                label: "WFF: The Beginners Game of Modern Logic",
                href: "/products/wff",
                description:
                    "Pocket-sized two-game introduction to symbolic logic Well Formed Formulas.",
                categoryLabel: "Logic Games",
            },
        ],
        relatedResources: [
            {
                href: "/logic",
                label: "Logic Games Portal",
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
    {
        slug: "configurations",
        shopifyHandle: "configurations",
        hasDedicatedPage: true,
        portalHref: "/logic",
        portalLabel: "Logic Games",
        displayTitle: "CONFIGURATIONS",
        authorAttribution:
            "Based on Harold L. Dorwart’s The Geometry of Incidence (Trinity College)",
        shortSummary:
            "A series of solitaire geometric puzzles grounded in projective geometry, rewarding careful reasoning with escalating geometric challenges.",
        howToPlayVideoUrl:
            "https://player.vimeo.com/video/76225920?fl=pl&fe=sh&autoplay=1&muted=0",
        seo: {
            title: "CONFIGURATIONS Geometric Solitaire Puzzles | Games For Thinkers",
            description:
                "Buy CONFIGURATIONS, a series of geometric solitaire puzzles based on Harold L. Dorwart’s The Geometry of Incidence for careful reasoning.",
            ogImageKey: "productConfigurations",
        },
        relatedGames: [
            {
                label: "The Geometry of Incidence",
                href: "/products/the-geometry-of-incidence",
                description:
                    "The companion projective geometry book by Harold L. Dorwart that inspired CONFIGURATIONS.",
                categoryLabel: "Math Games",
            },
            {
                label: "QWIK-SANE: An Intriguing Topological Puzzle",
                href: "/products/qwik-sane",
                description:
                    "Another solitaire puzzle from the Games For Thinkers logic line focused on topological reasoning.",
                categoryLabel: "Logic Games",
            },
            {
                label: "TAC-TICKLE: A Challenging Game of Pure Strategy",
                href: "/products/tac-tickle",
                description:
                    "Pocket-sized 16-game pure strategy travel kit by Harry D. Ruderman.",
                categoryLabel: "Logic Games",
            },
            {
                label: "WFF ’N PROOF: The Game of Modern Logic",
                href: "/products/wff-n-proof",
                description:
                    "The original 1961 21-level symbolic logic classic by Layman E. Allen.",
                categoryLabel: "Logic Games",
            },
        ],
        relatedResources: [
            {
                href: "/logic",
                label: "Logic Games Portal",
            },
            {
                href: "/math",
                label: "Math Games Portal",
                description: "including The Geometry of Incidence",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    {
        slug: "linguishtik",
        shopifyHandle: "linguishtik-a-creative-language-game",
        hasDedicatedPage: true,
        portalHref: "/language",
        portalLabel: "Language Games",
        displayTitle: "LinguiSHTIK: A Creative Language Game",
        authorAttribution:
            "By Robert W. Allen (Director National Academic Games Project)",
        shortSummary:
            "A multi-faceted resource allocation language game focused on spelling, vocabulary, word functions, modern and traditional grammar, and sentence structure.",
        detailsVideoUrl:
            "https://player.vimeo.com/video/1193793956?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        howToPlayVideoUrl:
            "https://player.vimeo.com/video/76225922?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        seo: {
            title: "LinguiSHTIK: A Creative Language Game | Games For Thinkers",
            description:
                "Buy LinguiSHTIK, the creative language board game building spelling, vocabulary, grammar, and sentence structure through evolving strategic play.",
            ogImageKey: "productLinguiShtik",
        },
        relatedGames: [
            {
                label: "ON-WORDS: The Game of Word Structures",
                href: "/products/on-words",
                description:
                    "Companion resource allocation language game exploring spelling, vocabulary, and intersecting word networks.",
                categoryLabel: "Language Games",
            },
            {
                label: "Classroom Set",
                href: "/products/classroom-set",
                description:
                    "36-student tournament box with 12 game sets, boards, timers, and manuals available for LinguiSHTIK.",
                categoryLabel: "Classroom Sets",
            },
            {
                label: "You Pick 3 Game Special",
                href: "/products/you-pick-3-game-special",
                description:
                    "Select LinguiSHTIK alongside any two other featured Games For Thinkers titles in a custom bundle.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "7-Game Special",
                href: "/products/7-game-special",
                description:
                    "Includes LinguiSHTIK, ON-WORDS, EQUATIONS, WFF ’N PROOF, ON-SETS, QUERIES ’N THEORIES, and Propaganda.",
                categoryLabel: "Bundles & Specials",
            },
        ],
        relatedResources: [
            {
                href: "/language",
                label: "Language Games Portal",
            },
            {
                href: "/teachers",
                label: "Teachers & Classroom Sets",
            },
            {
                href: "/research/summary-of-research",
                label: "Summary of Research",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    {
        slug: "on-words",
        shopifyHandle: "on-words-the-game-of-word-structures",
        hasDedicatedPage: true,
        portalHref: "/language",
        portalLabel: "Language Games",
        displayTitle: "ON-WORDS: The Game of Word Structures",
        authorAttribution:
            "By Professors Layman E. Allen and Frederick L. Goodman, and Doris Humphrey and Joan Ross (Research Associates, University of Michigan)",
        shortSummary:
            "A multi-level resource allocation word game building spelling, vocabulary, and intersecting word networks with optional grammar, phonetics, and derivation rules.",
        detailsVideoUrl:
            "https://player.vimeo.com/video/1193800361?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        howToPlayVideoUrl:
            "https://player.vimeo.com/video/78006062?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        seo: {
            title: "ON-WORDS: The Game of Word Structures | Games For Thinkers",
            description:
                "Buy ON-WORDS: The Game of Word Structures, an academic word board game building spelling, vocabulary, intersecting word networks, grammar, and phonetics.",
            ogImageKey: "productOnWords",
        },
        relatedGames: [
            {
                label: "LinguiSHTIK: A Creative Language Game",
                href: "/products/linguishtik",
                description:
                    "Companion creative language game centered on grammar, word functions, and sentence structure.",
                categoryLabel: "Language Games",
            },
            {
                label: "Classroom Set",
                href: "/products/classroom-set",
                description:
                    "36-student tournament kit with 12 game sets, boards, timers, and manuals available for ON-WORDS.",
                categoryLabel: "Classroom Sets",
            },
            {
                label: "You Pick 3 Game Special",
                href: "/products/you-pick-3-game-special",
                description:
                    "Pair ON-WORDS with any two other featured titles for a custom 3-game bundle.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "7-Game Special",
                href: "/products/7-game-special",
                description:
                    "All seven flagship Games For Thinkers titles together at discounted bundle pricing.",
                categoryLabel: "Bundles & Specials",
            },
        ],
        relatedResources: [
            {
                href: "/language",
                label: "Language Games Portal",
            },
            {
                href: "/teachers",
                label: "Teachers & Classroom Sets",
            },
            {
                href: "/research/games-gods-grades",
                label: "Games, Gods and Grades",
                description: "essay by co-author Fred Goodman",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    {
        slug: "queries-n-theories",
        shopifyHandle: "queries-n-theories-the-game-of-science-and-language",
        hasDedicatedPage: true,
        portalHref: "/science",
        portalLabel: "Science Games",
        displayTitle: "QUERIES ’N THEORIES: The Game of Science and Language",
        authorAttribution:
            "By Layman E. Allen, Joan Ross (University of Michigan) and Peter Krugel (M.I.T.)",
        shortSummary:
            "A 13-level scientific code-breaking board game where players construct transformational languages and design critical queries to simulate the scientific method.",
        detailsVideoUrl:
            "https://player.vimeo.com/video/1193810331?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        howToPlayVideoUrl:
            "https://player.vimeo.com/video/80637279?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        seo: {
            title: "QUERIES ’N THEORIES Science & Language | Games For Thinkers",
            description:
                "Buy QUERIES ’N THEORIES, the 13-level scientific code-breaking board game teaching hypothesis testing, transformational languages, and critical inquiry.",
            ogImageKey: "productQueriesNTheories",
        },
        relatedGames: [
            {
                label: "WFF ’N PROOF: The Game of Modern Logic",
                href: "/products/wff-n-proof",
                description:
                    "The original 1961 21-level modern logic board game covering Well Formed Formulas and logical proof.",
                categoryLabel: "Logic Games",
            },
            {
                label: "EQUATIONS: The Game of Creative Mathematics",
                href: "/products/equations",
                description:
                    "Flagship resource allocation math board game for strategic problem solving.",
                categoryLabel: "Math Games",
            },
            {
                label: "7-Game Special",
                href: "/products/7-game-special",
                description:
                    "Includes QUERIES ’N THEORIES alongside six other flagship Games For Thinkers titles.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "You Pick 3 Game Special",
                href: "/products/you-pick-3-game-special",
                description:
                    "Choose QUERIES ’N THEORIES with any two other featured thinking games.",
                categoryLabel: "Bundles & Specials",
            },
        ],
        relatedResources: [
            {
                href: "/science",
                label: "Science Games Portal",
            },
            {
                href: "/research/games-gods-grades",
                label: "Games, Gods and Grades",
                description: "essay exploring QUERIES ’N THEORIES and scientific method",
            },
            {
                href: "/play-online",
                label: "Play Online",
                description: "try Math Science Quest",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    {
        slug: "the-propaganda-game",
        shopifyHandle: "the-propaganda-game",
        hasDedicatedPage: true,
        portalHref: "/social-studies",
        portalLabel: "Social Studies Games",
        displayTitle: "The Propaganda Game",
        authorAttribution:
            "By Robert W. Allen (Director National Academic Games Project) and Lorne Greene (NBC, Paramount Studios)",
        shortSummary:
            "A lively social studies and media literacy board game based on George Henry Moulds’s Thinking Straighter, teaching players to identify persuasion techniques and faulty reasoning.",
        detailsVideoUrl:
            "https://player.vimeo.com/video/1193822541?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        howToPlayVideoUrl:
            "https://player.vimeo.com/video/78006063?share=copy&fl=sv&fe=ci&autoplay=1&muted=0",
        seo: {
            title: "The Propaganda Game Board Game | Games For Thinkers",
            description:
                "Buy The Propaganda Game physical board game to teach media literacy, critical thinking, and spotting persuasion techniques in politics, ads, and media.",
            ogImageKey: "productPropagandaGame",
        },
        relatedGames: [
            {
                label: "Classroom Set",
                href: "/products/classroom-set",
                description:
                    "36-student tournament kit with 12 game sets, boards, timers, and manuals available for The Propaganda Game.",
                categoryLabel: "Classroom Sets",
            },
            {
                label: "7-Game Special",
                href: "/products/7-game-special",
                description:
                    "Includes The Propaganda Game together with six other flagship academic board games.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "You Pick 3 Game Special",
                href: "/products/you-pick-3-game-special",
                description:
                    "Build a custom 3-game bundle including The Propaganda Game.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "WFF ’N PROOF: The Game of Modern Logic",
                href: "/products/wff-n-proof",
                description:
                    "Pair media literacy with formal propositional logic and careful reasoning.",
                categoryLabel: "Logic Games",
            },
        ],
        relatedResources: [
            {
                href: "/play-online",
                label: "Play The Propaganda Game Online",
                description: "free companion online edition",
            },
            {
                href: "/social-studies",
                label: "Social Studies Games Portal",
            },
            {
                href: "/teachers",
                label: "Teachers & Classroom Sets",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    {
        slug: "classroom-set",
        shopifyHandle: "classroom-set",
        hasDedicatedPage: true,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "Classroom Set",
        shortSummary:
            "Complete tournament kit for up to 36 students in one sturdy 12″ × 9″ × 5″ box—includes 12 sets of game cubes, game boards, timers, and manuals for your choice of six flagship games.",
        seo: {
            title: "36-Student Academic Games Classroom Set | Games For Thinkers",
            description:
                "Buy a 36-student Classroom Set with 12 game sets, boards, timers, and manuals for EQUATIONS, WFF ’N PROOF, ON-SETS, ON-WORDS, LinguiSHTIK, or Propaganda.",
            ogImageKey: "productClassroomSet",
        },
        relatedGames: [
            {
                label: "EQUATIONS: The Game of Creative Mathematics",
                href: "/products/equations",
                description:
                    "Individual edition of our centerpiece school tournament mathematics game.",
                categoryLabel: "Math Games",
            },
            {
                label: "WFF ’N PROOF: The Game of Modern Logic",
                href: "/products/wff-n-proof",
                description:
                    "Individual edition of the 21-level modern logic classic.",
                categoryLabel: "Logic Games",
            },
            {
                label: "The Propaganda Game",
                href: "/products/the-propaganda-game",
                description:
                    "Individual edition of the classroom media literacy and persuasion techniques game.",
                categoryLabel: "Social Studies",
            },
            {
                label: "7-Game Special",
                href: "/products/7-game-special",
                description:
                    "Sample all seven flagship academic games in a single discounted set.",
                categoryLabel: "Bundles & Specials",
            },
        ],
        relatedResources: [
            {
                href: "/teachers",
                label: "Teachers & Live Demonstrations",
                description: "instructional gaming videos & free live demos",
            },
            {
                href: "/research/summary-of-research",
                label: "Summary of Research",
                description: "historical classroom tournament studies",
            },
            {
                href: "/math",
                label: "Math Games Portal",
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
    {
        slug: "7-game-special",
        shopifyHandle: "7-game-special",
        hasDedicatedPage: true,
        portalHref: "/specials",
        portalLabel: "Specials",
        displayTitle: "7-Game Special",
        shortSummary:
            "Discounted assortment of all seven flagship Games For Thinkers titles—Deluxe EQUATIONS (with DVD), WFF ’N PROOF, ON-SETS, ON-WORDS, LinguiSHTIK, QUERIES ’N THEORIES, and The Propaganda Game.",
        seo: {
            title: "7-Game Special Academic Games Bundle | Games For Thinkers",
            description:
                "Buy the 7-Game Special bundle with Deluxe EQUATIONS (with DVD), WFF ’N PROOF, ON-SETS, ON-WORDS, LinguiSHTIK, QUERIES ’N THEORIES, and Propaganda.",
            ogImageKey: "product7GameSpecial",
        },
        relatedGames: [
            {
                label: "You Pick 3 Game Special",
                href: "/products/you-pick-3-game-special",
                description:
                    "Prefer a smaller set? Build your own custom 3-game bundle from our seven flagship titles.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "Math Games Bundle",
                href: "/products/math-games-bundle",
                description:
                    "Focused math trio featuring Deluxe EQUATIONS (with DVD), ON-SETS, and The Real Numbers Game.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "EQUATIONS: The Game of Creative Mathematics",
                href: "/products/equations",
                description:
                    "Explore full details and instructional videos for EQUATIONS.",
                categoryLabel: "Math Games",
            },
            {
                label: "WFF ’N PROOF: The Game of Modern Logic",
                href: "/products/wff-n-proof",
                description:
                    "Explore full details and instructional videos for WFF ’N PROOF.",
                categoryLabel: "Logic Games",
            },
        ],
        relatedResources: [
            {
                href: "/specials",
                label: "All Bundles & Specials",
            },
            {
                href: "/products/classroom-set",
                label: "Classroom Set",
                description: "36-student school tournament kits",
            },
            {
                href: "/teachers",
                label: "Teachers",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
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
        hasDedicatedPage: true,
        portalHref: "/specials",
        portalLabel: "Specials",
        displayTitle: "You Pick 3 Game Special",
        shortSummary:
            "Build your own discounted 3-game bundle by selecting any three featured titles below—mix different games or choose two or three copies of the same title.",
        seo: {
            title: "You Pick 3-Game Special Custom Bundle | Games For Thinkers",
            description:
                "Build your own 3-game academic board game bundle by choosing any three featured titles from EQUATIONS, WFF ’N PROOF, ON-SETS, LinguiSHTIK, and more.",
            ogImageKey: "productYouPick3",
        },
        relatedGames: [
            {
                label: "7-Game Special",
                href: "/products/7-game-special",
                description:
                    "Get all seven flagship games together—including Deluxe EQUATIONS with the Learning to Play DVD.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "Math Games Bundle",
                href: "/products/math-games-bundle",
                description:
                    "Discounted math trio combining Deluxe EQUATIONS (with DVD), ON-SETS, and The Real Numbers Game.",
                categoryLabel: "Bundles & Specials",
            },
            {
                label: "LinguiSHTIK: A Creative Language Game",
                href: "/products/linguishtik",
                description:
                    "Explore one of the seven selectable titles in the You Pick 3 bundle.",
                categoryLabel: "Language Games",
            },
            {
                label: "QUERIES ’N THEORIES",
                href: "/products/queries-n-theories",
                description:
                    "Explore the 13-level scientific code-breaking game available in the You Pick 3 bundle.",
                categoryLabel: "Science Games",
            },
        ],
        relatedResources: [
            {
                href: "/specials",
                label: "All Bundles & Specials",
            },
            {
                href: "/math",
                label: "Math Games Portal",
            },
            {
                href: "/logic",
                label: "Logic Games Portal",
            },
            {
                href: "/language",
                label: "Language Games Portal",
            },
            {
                href: "/shop",
                label: "Full Shop Catalog",
            },
        ],
    },
    {
        slug: "math-games-bundle",
        shopifyHandle: "math-games-bundle",
        hasDedicatedPage: true,
        portalHref: "/math",
        portalLabel: "Math Games",
        displayTitle: "Math Games Bundle",
        shortSummary:
            "Discounted mathematics bundle combining the deluxe version of EQUATIONS (with the Learning to Play EQUATIONS DVD), ON-SETS: The Game of Set Theory, and The Real Numbers Game.",
        seo: {
            title: "Math Games Bundle: EQUATIONS & ON-SETS | Games For Thinkers",
            description:
                "Buy the Math Games Bundle including Deluxe EQUATIONS (with Learning to Play DVD), ON-SETS: The Game of Set Theory, and The Real Numbers Game.",
            ogImageKey: "productMathGamesBundle",
        },
        relatedGames: [
            {
                label: "EQUATIONS: The Game of Creative Mathematics",
                href: "/products/equations",
                description:
                    "View full details and instructional videos for EQUATIONS.",
                categoryLabel: "Math Games",
            },
            {
                label: "ON-SETS: The Game of Set Theory",
                href: "/products/on-sets",
                description:
                    "View full details and instructional videos for ON-SETS.",
                categoryLabel: "Math Games",
            },
            {
                label: "The Real Numbers Game",
                href: "/products/real-numbers",
                description:
                    "View full details for the 5-game pocket prelude to EQUATIONS.",
                categoryLabel: "Math Games",
            },
            {
                label: "7-Game Special",
                href: "/products/7-game-special",
                description:
                    "Expand beyond math with all seven flagship Games For Thinkers titles in one discounted set.",
                categoryLabel: "Bundles & Specials",
            },
        ],
        relatedResources: [
            {
                href: "/math",
                label: "Math Games Portal",
            },
            {
                href: "/products/classroom-set",
                label: "Classroom Set",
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
 * implemented dedicated page; returns `null` for all unimplemented/deferred products
 * so components never emit links to unpublished routes.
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

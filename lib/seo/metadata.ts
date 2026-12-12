import type { Metadata } from "next";

export const SITE_URL = "https://gamesforthinkers.org";
export const SITE_NAME = "Games For Thinkers";

export const OG_IMAGES = {
    default: {
        url: "/og/default.jpg",
        width: 1200,
        height: 630,
        alt: "Games For Thinkers — Academic Games & Educational Board Games across Math, Logic, Language, Science, and Social Studies",
    },
    math: {
        url: "/og/math.jpg",
        width: 1200,
        height: 630,
        alt: "EQUATIONS, ON-SETS, and Real Numbers academic math board games by Games For Thinkers",
    },
    logic: {
        url: "/og/logic.jpg",
        width: 1200,
        height: 630,
        alt: "WFF ’N PROOF: The Game of Modern Logic and strategy board games by Games For Thinkers",
    },
    language: {
        url: "/og/language.jpg",
        width: 1200,
        height: 630,
        alt: "LinguiSHTIK board game preview for LinguiSHTIK and ON-WORDS academic language games by Games For Thinkers",
    },
    science: {
        url: "/og/science.jpg",
        width: 1200,
        height: 630,
        alt: "QUERIES ’N THEORIES: The Game of Science and Language by Games For Thinkers",
    },
    socialStudies: {
        url: "/og/social-studies.jpg",
        width: 1200,
        height: 630,
        alt: "The Propaganda Game media literacy and social studies board game by Games For Thinkers",
    },
    shop: {
        url: "/og/shop.jpg",
        width: 1200,
        height: 630,
        alt: "Shop Games For Thinkers academic and educational board games featuring the Complete 13-Game Thinkers Library",
    },
    specials: {
        url: "/og/specials.jpg",
        width: 1200,
        height: 630,
        alt: "Games For Thinkers Educational Game Bundles & Specials featuring the 7-Game Special",
    },
    teachers: {
        url: "/og/teachers.jpg",
        width: 1200,
        height: 630,
        alt: "Games For Thinkers 36-student EQUATIONS Classroom Set and academic games for teachers and classrooms",
    },
    playOnline: {
        url: "/og/play-online.jpg",
        width: 1200,
        height: 630,
        alt: "Online previews of The Propaganda Game and Math Science Quest at Games For Thinkers",
    },
    research: {
        url: "/og/research.jpg",
        width: 1200,
        height: 630,
        alt: "Games For Thinkers Research Library featuring five leather-bound research volumes on a wooden shelf",
    },
    productEquations: {
        url: "/og/products/equations.jpg",
        width: 1200,
        height: 630,
        alt: "EQUATIONS: The Game of Creative Mathematics board game box, instruction book, cubes, playing mats, and hourglass by Layman E. Allen",
    },
    productWffNProof: {
        url: "/og/products/wff-n-proof.jpg",
        width: 1200,
        height: 630,
        alt: "WFF ’N PROOF: The Game of Modern Logic box set, playing mats, dice, and hourglass by Layman E. Allen",
    },
} as const;

export type OgImageKey = keyof typeof OG_IMAGES;

interface PageMetadataOptions {
    title: string;
    description: string;
    canonicalUrl: string;
    imageKey: OgImageKey;
    type?: "website" | "article";
    authors?: string[];
}

export function buildPageMetadata({
    title,
    description,
    canonicalUrl,
    imageKey,
    type = "website",
    authors,
}: PageMetadataOptions): Metadata {
    const image = OG_IMAGES[imageKey];

    return {
        title,
        description,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title,
            description,
            url: canonicalUrl,
            siteName: SITE_NAME,
            locale: "en_US",
            type,
            images: [image],
            ...(type === "article" && authors ? { authors } : {}),
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image.url],
        },
    };
}

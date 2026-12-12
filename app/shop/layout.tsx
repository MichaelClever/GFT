import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
    title: "Shop Academic & Educational Board Games | Games For Thinkers",
    description:
        "Shop educational board games, pocket puzzle kits, 36-student Classroom Sets, multi-game bundles, and Windows EQUATIONS software for schools and families.",
    canonicalUrl: "https://gamesforthinkers.org/shop",
    imageKey: "shop",
    type: "website",
});

export default function ShopLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return children;
}

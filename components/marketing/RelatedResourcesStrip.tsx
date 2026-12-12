import Link from "next/link";

export interface RelatedResourceLink {
    href: string;
    label: string;
    description?: string;
}

interface RelatedResourcesStripProps {
    heading: string;
    links: RelatedResourceLink[];
}

export function RelatedResourcesStrip({
    heading,
    links,
}: RelatedResourcesStripProps) {
    return (
        <nav
            aria-label={heading}
            className="w-full max-w-5xl mx-auto mt-8 bg-[#1a0f0a]/80 border border-[#8c6a1d]/60 rounded-xl px-6 py-5 shadow-[0_6px_24px_rgba(0,0,0,0.65)]"
        >
            <h2 className="font-cinzel text-sm md:text-base font-bold uppercase tracking-wider text-[#f3e5ab] text-center mb-3">
                {heading}
            </h2>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2.5 font-lora text-sm md:text-[0.95rem]">
                {links.map((link) => (
                    <li key={link.href} className="text-center">
                        <Link
                            href={link.href}
                            className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors font-semibold"
                        >
                            {link.label}
                        </Link>
                        {link.description && (
                            <span className="text-[#f1e5d1]/80">
                                {" "}
                                &mdash; {link.description}
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    );
}

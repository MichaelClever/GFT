import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/marketing/HeroSection";
import { CardDeck } from "@/components/marketing/CardDeck";
import { GFTSearchWidget } from "@/components/marketing/GFTSearchWidget";
import { VideoGrid } from "@/components/marketing/VideoGrid";
import { SpecialsButton } from "@/components/marketing/SpecialsButton";
export const metadata: Metadata = {
    title: "Educational Board Games for Critical Thinking | Games For Thinkers",
    description: "Educational board games for math, logic, language, science and social studies, designed for students, teachers, homeschool families and thoughtful play.",
    alternates: {
        canonical: "https://gamesforthinkers.org/",
    },
    openGraph: {
        title: "Educational Board Games for Critical Thinking | Games For Thinkers",
        description: "Educational board games for math, logic, language, science and social studies, designed for students, teachers, homeschool families and thoughtful play.",
        url: "https://gamesforthinkers.org/",
        siteName: "Games For Thinkers",
        type: "website",
    },
    twitter: {
        card: "summary",
        title: "Educational Board Games for Critical Thinking | Games For Thinkers",
        description: "Educational board games for math, logic, language, science and social studies, designed for students, teachers, homeschool families and thoughtful play.",
    },
};


export default function Home() {
    return (
        <main className="relative w-full min-h-screen flex flex-col font-lora">
            {/* Background Image / Texture layers */}
            <div className="absolute inset-0 z-[-1] pointer-events-none overflow-hidden">
            </div>

            <Navbar />
            
            <HeroSection />
            <CardDeck />
            <SpecialsButton />

            {/* Attractive Black Divider */}
            <div className="w-full flex justify-center items-center py-6 px-4 opacity-80 max-w-[1000px] mx-auto mb-6">
                <div className="flex-1 h-[3px] bg-gradient-to-r from-transparent via-black to-black shadow-[0_0_12px_rgba(255,255,255,0.15)] rounded-full"></div>
                <div className="mx-6 text-black text-3xl drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]">✧</div>
                <div className="flex-1 h-[3px] bg-gradient-to-l from-transparent via-black to-black shadow-[0_0_12px_rgba(255,255,255,0.15)] rounded-full"></div>
            </div>

            {/* Concise Site Introduction & Semantic H1 */}
            <section className="w-full max-w-[1000px] mx-auto px-6 mb-10 z-10 relative">
                <div className="bg-[#1a0f0a]/85 border-2 border-[#8c6a1d] rounded-xl px-6 py-6 md:px-10 md:py-7 shadow-[0_8px_30px_rgba(0,0,0,0.75)] text-center">
                    <h1 className="font-cinzel-decorative text-2xl sm:text-3xl md:text-[2rem] font-bold text-[#f3e5ab] tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] mb-3">
                        Educational Board Games for Critical Thinking
                    </h1>
                    <div className="w-20 h-[2px] bg-[#d4af37] mx-auto opacity-75 mb-4"></div>
                    <p className="text-[#f1e5d1]/95 text-sm sm:text-base md:text-[1.05rem] leading-relaxed max-w-3xl mx-auto">
                        Published by the non-profit Accelerated Learning Foundation, Games For Thinkers creates educational board games for{" "}
                        <Link href="/math" className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors">mathematics</Link>,{" "}
                        <Link href="/logic" className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors">symbolic logic</Link>,{" "}
                        <Link href="/language" className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors">language arts</Link>,{" "}
                        <Link href="/science" className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors">scientific reasoning</Link>, and{" "}
                        <Link href="/social-studies" className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors">media literacy</Link>. Built for students,{" "}
                        <Link href="/teachers" className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors">classrooms</Link>, and families, classics such as EQUATIONS, WFF &rsquo;N PROOF, and The PROPAGANDA Game pair hands-on play with{" "}
                        <Link href="/research" className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors">classroom research</Link> and{" "}
                        <Link href="/play-online" className="text-[#d4af37] hover:text-white underline underline-offset-4 decoration-[#8c6a1d] transition-colors">free online games</Link>.
                    </p>
                </div>
            </section>

            <VideoGrid />
            
            {/* Attractive Divider */}
            <div className="w-full flex justify-center items-center py-8 px-4 opacity-80 max-w-[1000px] mx-auto">
                <div className="flex-1 h-[3px] bg-gradient-to-r from-transparent via-black to-black shadow-[0_0_12px_rgba(255,255,255,0.2)] rounded-full"></div>
                <div className="mx-6 text-black text-3xl drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]">✧</div>
                <div className="flex-1 h-[3px] bg-gradient-to-l from-transparent via-black to-black shadow-[0_0_12px_rgba(255,255,255,0.2)] rounded-full"></div>
            </div>

            <GFTSearchWidget />
        </main>
    );
}

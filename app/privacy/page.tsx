import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { ConsentPreferencesButton } from "@/components/analytics/ConsentPreferencesButton";

export const metadata: Metadata = {
    title: "Privacy Policy (Draft) | Games For Thinkers",
    description:
        "Learn how Games For Thinkers handles optional website analytics, shopping cart storage, consent preferences, external Shopify checkout, and embedded videos.",
    robots: {
        index: false,
        follow: true,
    },
    alternates: {
        canonical: "https://gamesforthinkers.org/privacy",
    },
    openGraph: {
        title: "Privacy Policy (Draft) | Games For Thinkers",
        description:
            "How Games For Thinkers handles optional website analytics, shopping cart storage, consent preferences, external Shopify checkout, and embedded videos.",
        url: "https://gamesforthinkers.org/privacy",
        siteName: "Games For Thinkers",
        type: "website",
    },
    twitter: {
        card: "summary",
        title: "Privacy Policy (Draft) | Games For Thinkers",
        description:
            "How Games For Thinkers handles optional website analytics, shopping cart storage, consent preferences, external Shopify checkout, and embedded videos.",
    },
};

export default function PrivacyPage() {
    return (
        <main className="relative w-full flex-1 flex flex-col font-lora">
            <Navbar />

            <div className="flex-1 w-full max-w-4xl mx-auto px-4 md:px-8 py-12">
                <article className="bg-[#1a0f0a]/90 border-[2px] border-[#8c6a1d] rounded-xl p-6 sm:p-10 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.85),inset_0_0_24px_rgba(0,0,0,0.75)] text-[#f1e5d1] space-y-8">
                    <header className="text-center border-b border-[#8c6a1d]/60 pb-6">
                        <h1 className="font-cinzel-decorative text-3xl sm:text-4xl md:text-5xl font-bold text-[#f3e5ab] mb-3 drop-shadow-md">
                            Privacy Policy
                        </h1>
                        <p className="text-sm md:text-base text-[#d4af37] italic">
                            Draft Notice — Pending Organization Owner Review &amp; Effective Date Confirmation
                        </p>
                    </header>

                    {/* Owner confirmation callout */}
                    <section
                        aria-label="Draft items requiring owner confirmation"
                        className="bg-[#2a1b12]/90 border border-[#d4af37]/60 rounded-lg p-5 space-y-2 text-sm md:text-base"
                    >
                        <h2 className="font-cinzel text-base md:text-lg font-bold text-[#f3e5ab]">
                            Draft Disclosures Requiring Owner Confirmation
                        </h2>
                        <p className="text-[#f1e5d1]/90 leading-relaxed">
                            Before removing the draft label, Games For Thinkers / Accelerated Learning Foundation should confirm and finalize the following organization-specific details:
                        </p>
                        <ul className="list-disc pl-5 space-y-1.5 text-[#f1e5d1]/90">
                            <li>
                                <strong>Official Effective Date &amp; Legal Review:</strong> Confirm the effective date and have the final policy reviewed for your specific legal and organizational needs.
                            </li>
                            <li>
                                <strong>Designated Privacy Contact:</strong> Confirm whether privacy inquiries should go to <code>info@gamesforthinkers.org</code>, <code>enswell@gmail.com</code>, or another address, and verify the mailing address and phone numbers.
                            </li>
                            <li>
                                <strong>Data Retention &amp; Deletion Requests:</strong> Confirm how long webinar registration emails, order records, and server/chat logs are retained and how visitors can request deletion or updates.
                            </li>
                            <li>
                                <strong>Children&apos;s Privacy Notice:</strong> Because Games For Thinkers serves students, educators, and families, confirm your organizational statement regarding visitors under 13 (or applicable age thresholds).
                            </li>
                        </ul>
                    </section>

                    <section className="space-y-3">
                        <h2 className="font-cinzel text-xl md:text-2xl font-bold text-[#f3e5ab]">
                            1. Overview
                        </h2>
                        <p className="leading-relaxed">
                            This page describes the technical data practices currently used on{" "}
                            <strong className="text-[#fdf5d3]">gamesforthinkers.org</strong>, published by the Accelerated Learning Foundation (&ldquo;Games For Thinkers&rdquo;). This draft summarizes our website analytics, browser storage, external store checkout, interactive forms, and embedded third-party videos.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="font-cinzel text-xl md:text-2xl font-bold text-[#f3e5ab]">
                            2. Optional Website Analytics (Google Analytics 4)
                        </h2>
                        <p className="leading-relaxed">
                            We use Google Analytics 4 (GA4) only when you explicitly choose to opt in via our analytics notice or the preferences dialog. Before you accept, the Google Analytics script is neither downloaded nor executed.
                        </p>
                        <ul className="list-disc pl-6 space-y-2 leading-relaxed">
                            <li>
                                <strong>Opt-In Consent &amp; Basic Consent Mode:</strong> Analytics storage starts denied by default. If you choose <em>Accept Analytics</em>, we enable <code>analytics_storage</code> only, while keeping advertising storage, ad user data, and ad personalization denied.
                            </li>
                            <li>
                                <strong>Information Collected When Accepted:</strong> Aggregate page views, page titles, sanitized URLs (preserving standard campaign attribution tags such as <code>utm_*</code> while stripping unrelated or sensitive query parameters), referring pages, and basic browser/device metrics. We do not intentionally transmit names, email addresses, phone numbers, or other direct personal identifiers to Google Analytics.
                            </li>
                            <li>
                                <strong>Production-Only Collection:</strong> Analytics is restricted to our production website (<code>gamesforthinkers.org</code>) and is disabled in development environments.
                            </li>
                            <li>
                                <strong>Withdrawing Consent:</strong> You may change or withdraw your analytics preference at any time. Rejecting or withdrawing consent stops further analytics collection and clears accessible first-party Google Analytics cookies (such as <code>_ga</code> and <code>_ga_*</code>).
                            </li>
                        </ul>
                        <div className="pt-2">
                            <ConsentPreferencesButton
                                variant="button"
                                label="Manage Analytics Preferences"
                            />
                        </div>
                    </section>

                    <section className="space-y-3">
                        <h2 className="font-cinzel text-xl md:text-2xl font-bold text-[#f3e5ab]">
                            3. Essential Functional Browser Storage
                        </h2>
                        <p className="leading-relaxed">
                            Our website stores a small amount of essential data in your browser&apos;s <code>localStorage</code> so core features work reliably:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 leading-relaxed">
                            <li>
                                <strong>Shopping Cart Identifier (<code>gft_shopify_cart_id</code>):</strong> Keeps track of items you add to your shopping cart between page visits. This functional storage is required for the shopping cart and is not affected by rejecting analytics.
                            </li>
                            <li>
                                <strong>Analytics Preference (<code>gft_analytics_consent_v1</code>):</strong> Remembers whether you accepted or rejected optional website analytics so we do not repeatedly ask on every page load.
                            </li>
                        </ul>
                    </section>

                    <section className="space-y-3">
                        <h2 className="font-cinzel text-xl md:text-2xl font-bold text-[#f3e5ab]">
                            4. External Shopify Storefront &amp; Checkout
                        </h2>
                        <p className="leading-relaxed">
                            Product cart management communicates with Shopify&apos;s Storefront API. When you click <em>Proceed to Checkout</em> from the cart page, your browser leaves{" "}
                            <code>gamesforthinkers.org</code> and navigates to Shopify&apos;s hosted checkout service to complete payment, shipping, tax calculation, and digital or physical fulfillment.
                        </p>
                        <p className="leading-relaxed">
                            Payment details, billing information, and shipping addresses are collected and processed directly on Shopify&apos;s platform subject to Shopify&apos;s privacy and security practices. <em>[Owner confirmation needed: insert any store-specific order fulfillment, tax-exempt/school purchase order, or retention details.]</em>
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="font-cinzel text-xl md:text-2xl font-bold text-[#f3e5ab]">
                            5. Third-Party Video Embeds
                        </h2>
                        <p className="leading-relaxed">
                            Certain pages embed educational and demonstration videos hosted by third-party providers:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 leading-relaxed">
                            <li>
                                <strong>YouTube:</strong> Embedded directly on the Home page (<code>youtube.com</code>).
                            </li>
                            <li>
                                <strong>Vimeo:</strong> Embedded on the Teachers page and opened on demand when you click video buttons on game cards (<code>player.vimeo.com</code>).
                            </li>
                        </ul>
                        <p className="leading-relaxed">
                            When a page containing an embedded video loads (or when you open a video modal), your browser connects directly to YouTube or Vimeo. Those providers may receive standard technical request information (such as your IP address and browser details) and may set their own cookies in accordance with their respective privacy policies.
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="font-cinzel text-xl md:text-2xl font-bold text-[#f3e5ab]">
                            6. Voluntary Forms &amp; Site Chat
                        </h2>
                        <ul className="list-disc pl-6 space-y-2 leading-relaxed">
                            <li>
                                <strong>Teacher Webinar Registration (<code>/sign-up</code>):</strong> If you choose to register for a live webinar, the name, email address, and preferred session date/time/timezone you submit are sent to our server to deliver a confirmation email to you and an internal registration notification to Games For Thinkers. <em>[Owner confirmation needed: confirm email/registration retention period.]</em>
                            </li>
                            <li>
                                <strong>GFT Guide Chat Box (Home Page):</strong> Questions submitted in the homepage search/chat box are sent to our <code>/api/gft-chat</code> backend endpoint to return answers about Games For Thinkers games and resources. Please avoid entering sensitive personal information into the chat box. <em>[Owner confirmation needed: confirm whether chat queries are logged and for how long.]</em>
                            </li>
                        </ul>
                    </section>

                    <section className="space-y-3 border-t border-[#8c6a1d]/60 pt-6">
                        <h2 className="font-cinzel text-xl md:text-2xl font-bold text-[#f3e5ab]">
                            7. Contact Information
                        </h2>
                        <p className="leading-relaxed">
                            For questions about this draft privacy notice or your data preferences, please contact the Accelerated Learning Foundation{" "}
                            <em>[Owner confirmation needed: verify preferred privacy contact details]</em>:
                        </p>
                        <address className="not-italic text-[#f1e5d1]/95 space-y-1">
                            <p>Accelerated Learning Foundation / Games For Thinkers</p>
                            <p>402 N. 3rd Street, Fairfield, Iowa 52556</p>
                            <p>
                                Email:{" "}
                                <a
                                    href="mailto:enswell@gmail.com"
                                    className="text-[#f3e5ab] underline underline-offset-4 decoration-[#d4af37] hover:text-white"
                                >
                                    enswell@gmail.com
                                </a>
                            </p>
                            <p>
                                Phone:{" "}
                                <a
                                    href="tel:641-954-5443"
                                    className="text-[#f3e5ab] hover:text-white"
                                >
                                    641-954-5443
                                </a>{" "}
                                /{" "}
                                <a
                                    href="tel:800-289-2377"
                                    className="text-[#f3e5ab] hover:text-white"
                                >
                                    800-289-2377
                                </a>
                            </p>
                        </address>
                    </section>
                </article>
            </div>
        </main>
    );
}

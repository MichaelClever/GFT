"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useConsent } from "./ConsentProvider";

const FOCUSABLE_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
].join(", ");

export function ConsentBanner() {
    const {
        status,
        isPreferencesOpen,
        acceptAnalytics,
        rejectAnalytics,
        closePreferences,
    } = useConsent();

    const dialogRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);
    const skipFocusRestoreRef = useRef(false);

    useEffect(() => {
        if (!isPreferencesOpen) return;

        previousFocusRef.current = document.activeElement as HTMLElement | null;
        skipFocusRestoreRef.current = false;

        // Lock background scroll and make background app shell inert so keyboard/screen-reader
        // focus cannot reach underlying controls while the modal is open.
        const previousBodyOverflow = document.body.style.overflow;
        const previousHtmlOverflow = document.documentElement.style.overflow;
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        const appShell = document.getElementById("gft-app-shell");
        if (appShell) {
            appShell.setAttribute("inert", "");
            appShell.setAttribute("aria-hidden", "true");
        }

        closeButtonRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                closePreferences();
                return;
            }

            if (event.key === "Tab" && dialogRef.current) {
                const focusable = Array.from(
                    dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
                ).filter((el) => el.offsetParent !== null);

                if (focusable.length === 0) {
                    event.preventDefault();
                    return;
                }

                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                const active = document.activeElement as HTMLElement | null;

                if (event.shiftKey) {
                    if (!active || active === first || !dialogRef.current.contains(active)) {
                        event.preventDefault();
                        last.focus();
                    }
                } else {
                    if (!active || active === last || !dialogRef.current.contains(active)) {
                        event.preventDefault();
                        first.focus();
                    }
                }
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousBodyOverflow;
            document.documentElement.style.overflow = previousHtmlOverflow;

            if (appShell) {
                appShell.removeAttribute("inert");
                appShell.removeAttribute("aria-hidden");
            }

            if (
                !skipFocusRestoreRef.current &&
                previousFocusRef.current &&
                document.contains(previousFocusRef.current)
            ) {
                previousFocusRef.current.focus();
            }
        };
    }, [isPreferencesOpen, closePreferences]);

    if (status === "loading") {
        return null;
    }

    if (isPreferencesOpen) {
        const statusLabel =
            status === "granted"
                ? "Accepted"
                : status === "denied"
                  ? "Rejected"
                  : "Not yet selected";

        return (
            <div
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-lora"
                onClick={closePreferences}
            >
                <div
                    ref={dialogRef}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="gft-consent-dialog-title"
                    aria-describedby="gft-consent-dialog-desc"
                    className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#1a0f0a] border-2 border-[#d4af37] rounded-xl p-6 md:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.9)] text-[#f1e5d1] relative"
                    onClick={(event) => event.stopPropagation()}
                >
                    <div className="flex items-start justify-between gap-4 mb-4">
                        <h2
                            id="gft-consent-dialog-title"
                            className="font-cinzel text-xl md:text-2xl font-bold text-[#f3e5ab] tracking-wide"
                        >
                            Analytics Preferences
                        </h2>
                        <button
                            ref={closeButtonRef}
                            type="button"
                            onClick={closePreferences}
                            aria-label="Close analytics preferences"
                            className="text-[#d4af37] hover:text-white border border-[#8c6a1d] hover:border-[#d4af37] rounded-md px-2.5 py-1 text-sm font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
                        >
                            Close
                        </button>
                    </div>

                    <p className="text-sm text-[#d4af37] mb-3">
                        Current preference:{" "}
                        <strong className="text-[#fdf5d3]">{statusLabel}</strong>
                    </p>

                    <div id="gft-consent-dialog-desc" className="space-y-3 text-sm md:text-[0.95rem] leading-relaxed text-[#f1e5d1]/95 mb-6">
                        <p>
                            Games For Thinkers uses optional Google Analytics 4 to understand aggregate page visits and improve educational resources. Analytics scripts do not load unless you opt in.
                        </p>
                        <p>
                            Advertising storage and ad personalization remain disabled. Choosing <strong>Reject Analytics</strong> stops any further analytics collection and clears accessible first-party Google Analytics cookies without affecting your shopping cart.
                        </p>
                        <p>
                            Read our{" "}
                            <Link
                                href="/privacy"
                                onClick={() => {
                                    skipFocusRestoreRef.current = true;
                                    closePreferences();
                                }}
                                className="text-[#f3e5ab] underline underline-offset-4 decoration-[#d4af37] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
                            >
                                Privacy Policy
                            </Link>{" "}
                            for details.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                            type="button"
                            onClick={rejectAnalytics}
                            className="w-full py-2.5 px-4 rounded-lg border-2 border-[#d4af37] bg-[#2a1b12] hover:bg-[#3a2518] text-[#fdf5d3] font-cinzel font-bold text-sm tracking-wide transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
                        >
                            Reject Analytics
                        </button>
                        <button
                            type="button"
                            onClick={acceptAnalytics}
                            className="w-full py-2.5 px-4 rounded-lg border-2 border-[#d4af37] bg-gradient-to-b from-[#d4af37] to-[#9b7420] hover:from-[#e6c352] hover:to-[#b58b29] text-[#1a0f0a] font-cinzel font-bold text-sm tracking-wide transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
                        >
                            Accept Analytics
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (status !== "undecided") {
        return null;
    }

    return (
        <aside
            role="region"
            aria-label="Analytics privacy notice"
            className="fixed bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 md:left-auto md:right-6 md:max-w-[460px] z-[95] bg-[#1a0f0a]/95 backdrop-blur-md border-2 border-[#d4af37] rounded-xl p-4 sm:p-5 shadow-[0_12px_40px_rgba(0,0,0,0.88)] text-[#f1e5d1] font-lora"
        >
            <h2 className="font-cinzel text-base sm:text-lg font-bold text-[#f3e5ab] mb-1.5 tracking-wide">
                Privacy &amp; Analytics
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-[#f1e5d1]/95 mb-4">
                With your permission, we use Google Analytics to measure aggregate site visits and improve Games For Thinkers. Analytics stays off unless you accept, advertising cookies stay disabled, and your shopping cart works either way.{" "}
                <Link
                    href="/privacy"
                    className="text-[#f3e5ab] underline underline-offset-4 decoration-[#d4af37] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
                >
                    Privacy Policy
                </Link>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                    type="button"
                    onClick={rejectAnalytics}
                    className="w-full py-2.5 px-4 rounded-lg border-2 border-[#d4af37] bg-[#2a1b12] hover:bg-[#3a2518] text-[#fdf5d3] font-cinzel font-bold text-xs sm:text-sm tracking-wide transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
                >
                    Reject Analytics
                </button>
                <button
                    type="button"
                    onClick={acceptAnalytics}
                    className="w-full py-2.5 px-4 rounded-lg border-2 border-[#d4af37] bg-gradient-to-b from-[#d4af37] to-[#9b7420] hover:from-[#e6c352] hover:to-[#b58b29] text-[#1a0f0a] font-cinzel font-bold text-xs sm:text-sm tracking-wide transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fdf5d3]"
                >
                    Accept Analytics
                </button>
            </div>
        </aside>
    );
}

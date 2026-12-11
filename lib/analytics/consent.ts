export type AnalyticsConsentChoice = "granted" | "denied";
export type AnalyticsConsentStatus = "loading" | "undecided" | AnalyticsConsentChoice;

export interface StoredConsentRecord {
    version: 1;
    analytics: AnalyticsConsentChoice;
    updatedAt: string;
}

export const CONSENT_STORAGE_KEY = "gft_analytics_consent_v1";

/**
 * First-party cookie name prefixes set by Google Analytics 4.
 * Used when clearing accessible cookies upon consent withdrawal.
 */
const GA_COOKIE_PREFIXES = ["_ga", "_gid", "_gat", "_gac_"] as const;

export function isValidConsentChoice(value: unknown): value is AnalyticsConsentChoice {
    return value === "granted" || value === "denied";
}

export function readStoredConsent(storage?: Pick<Storage, "getItem"> | null): AnalyticsConsentChoice | null {
    try {
        const target = storage ?? (typeof window !== "undefined" ? window.localStorage : null);
        if (!target) return null;

        const raw = target.getItem(CONSENT_STORAGE_KEY);
        if (!raw) return null;

        // Support either structured JSON or a plain string for forward/backward safety
        if (isValidConsentChoice(raw)) {
            return raw;
        }

        const parsed = JSON.parse(raw) as Partial<StoredConsentRecord>;
        if (parsed && parsed.version === 1 && isValidConsentChoice(parsed.analytics)) {
            return parsed.analytics;
        }
        return null;
    } catch {
        return null;
    }
}

export function writeStoredConsent(
    choice: AnalyticsConsentChoice,
    storage?: Pick<Storage, "setItem"> | null
): void {
    try {
        const target = storage ?? (typeof window !== "undefined" ? window.localStorage : null);
        if (!target) return;

        const record: StoredConsentRecord = {
            version: 1,
            analytics: choice,
            updatedAt: new Date().toISOString(),
        };
        target.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
        // Ignore storage errors (e.g., restricted private browsing modes)
    }
}

export function isGoogleAnalyticsCookieName(name: string): boolean {
    const trimmed = name.trim();
    if (!trimmed) return false;
    return GA_COOKIE_PREFIXES.some(
        (prefix) => trimmed === prefix || trimmed.startsWith(`${prefix}_`)
    );
}

/**
 * Returns candidate domain attributes for cookie deletion (host-only + parent domain variants).
 */
export function getCookieDeletionDomains(hostname: string): string[] {
    const normalized = hostname.trim().toLowerCase();
    if (!normalized || normalized === "localhost" || /^[\d.:]+$/.test(normalized)) {
        return [""];
    }

    const parts = normalized.split(".");
    const domains = new Set<string>([""]);
    domains.add(normalized);
    domains.add(`.${normalized}`);

    // Walk up registrable domain segments (e.g., sub.gamesforthinkers.org -> .gamesforthinkers.org)
    for (let i = 1; i < parts.length - 1; i++) {
        const suffix = parts.slice(i).join(".");
        domains.add(suffix);
        domains.add(`.${suffix}`);
    }

    return Array.from(domains);
}

/**
 * Deletes accessible first-party Google Analytics cookies across common path and domain combinations.
 * Does not touch Shopify cart localStorage or unrelated site cookies.
 */
export function clearGoogleAnalyticsCookies(
    doc?: Pick<Document, "cookie"> | null,
    hostname?: string
): string[] {
    const targetDoc = doc ?? (typeof document !== "undefined" ? document : null);
    if (!targetDoc) return [];

    const rawCookies = targetDoc.cookie;
    if (!rawCookies) return [];

    const cookieNames = rawCookies
        .split(";")
        .map((part) => part.split("=")[0]?.trim() ?? "")
        .filter((name) => isGoogleAnalyticsCookieName(name));

    if (cookieNames.length === 0) return [];

    const activeHostname =
        hostname ?? (typeof window !== "undefined" ? window.location.hostname : "");
    const domains = getCookieDeletionDomains(activeHostname);
    const paths = new Set<string>(["/"]);

    if (typeof window !== "undefined" && window.location.pathname) {
        paths.add(window.location.pathname);
    }

    const expiration = "Thu, 01 Jan 1970 00:00:00 GMT";

    for (const name of cookieNames) {
        for (const path of paths) {
            for (const domain of domains) {
                const domainAttr = domain ? `; domain=${domain}` : "";
                targetDoc.cookie = `${name}=; expires=${expiration}; Max-Age=0; path=${path}${domainAttr}; SameSite=Lax`;
            }
        }
    }

    return cookieNames;
}

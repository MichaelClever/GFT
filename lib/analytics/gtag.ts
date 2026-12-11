import { clearGoogleAnalyticsCookies } from "./consent";

export const GA_MEASUREMENT_ID =
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

/**
 * Explicit runtime allowlist of production hostnames permitted to load GA4
 * and transmit analytics telemetry. Development, localhost, IP addresses,
 * and preview hosts are unconditionally excluded.
 */
export const PRODUCTION_ANALYTICS_HOSTNAMES: ReadonlySet<string> = new Set([
    "gamesforthinkers.org",
]);

/**
 * Explicit allowlist of legitimate campaign attribution query parameters.
 * All other query parameters are stripped before sending page_location,
 * page_path, or page_referrer to prevent sensitive or PII parameters from
 * being transmitted to GA4.
 */
export const ALLOWED_CAMPAIGN_QUERY_PARAMS: ReadonlySet<string> = new Set([
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "utm_id",
    "utm_source_platform",
    "utm_creative_format",
    "utm_marketing_tactic",
    "gclid",
    "gbraid",
    "wbraid",
    "dclid",
    "msclkid",
    "fbclid",
]);

const OPAQUE_CLICK_ID_PARAMS: ReadonlySet<string> = new Set([
    "utm_id",
    "gclid",
    "gbraid",
    "wbraid",
    "dclid",
    "msclkid",
    "fbclid",
]);

const PII_OR_SENSITIVE_PARAM_KEY_PATTERN =
    /(email|e-mail|mail|name|first_?name|last_?name|full_?name|phone|tel|mobile|cell|address|street|zip|postal|ssn|dob|birth|password|passwd|secret|token|auth|session|user_?id|customer|account|cart_?id|checkout_?url|checkout_?token|shopify_?cart)/i;

const EMAIL_VALUE_PATTERN = /[^\s@]+@[^\s@]+\.[^\s@]+/i;
const PHONE_VALUE_PATTERN =
    /(?:^|[^\d])(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{3}\)|\d{3})[\s.-]?\d{3}[\s.-]?\d{4}(?:[^\d]|$)/;
const SHOPIFY_SENSITIVE_VALUE_PATTERN =
    /(gid:\/\/shopify\/(Cart|Checkout)\b|\/checkouts\/|\/cart\/c\/|myshopify\.com\/(cart\/c|checkouts))/i;
const SHOPIFY_SENSITIVE_PATH_PATTERN = /(\/checkouts\/|\/cart\/c\/)/i;

const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/i;
const GTAG_SCRIPT_ID = "gft-ga4-gtag-script";

export type GtagScriptState = "idle" | "loading" | "loaded" | "failed";

export interface GAEcommerceItem {
    item_id: string;
    item_name: string;
    affiliation?: string;
    coupon?: string;
    discount?: number;
    index?: number;
    item_brand?: string;
    item_category?: string;
    item_category2?: string;
    item_list_id?: string;
    item_list_name?: string;
    item_variant?: string;
    price?: number;
    quantity?: number;
}

export type GAEcommerceEventName =
    | "view_item_list"
    | "select_item"
    | "view_item"
    | "add_to_cart"
    | "remove_from_cart"
    | "view_cart"
    | "begin_checkout";

export interface GAEcommerceEventParams {
    currency: string;
    value: number;
    items: GAEcommerceItem[];
    coupon?: string;
    item_list_id?: string;
    item_list_name?: string;
}

export type GAEventParamValue =
    | string
    | number
    | boolean
    | undefined
    | GAEcommerceItem[];

export type GAEventParams = Record<string, GAEventParamValue>;

export interface PageViewInput {
    pathname: string;
    search?: string;
    title?: string;
    referrer?: string;
    origin?: string;
}

export interface SanitizedPageLocation {
    pagePath: string;
    pageLocation: string;
}

export type GtagCommand =
    | "consent"
    | "js"
    | "config"
    | "event"
    | "set";

export type GtagFunction = {
    (command: "set", params: Record<string, unknown>): void;
    (
        command: Exclude<GtagCommand, "set">,
        targetOrDate: string | Date,
        params?: Record<string, unknown>
    ): void;
};

export type ScriptLoaderFn = (measurementId: string) => Promise<boolean>;

export interface AnalyticsRuntimeOptions {
    measurementId?: string;
    hostname?: string;
    gtagFn?: GtagFunction;
    scriptLoader?: ScriptLoaderFn;
    consentGranted?: boolean;
}

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
        [key: `ga-disable-${string}`]: boolean | undefined;
    }
}

// Explicit, separate lifecycle state for script download vs. GA4 configuration vs. consent.
let scriptState: GtagScriptState = "idle";
let scriptLoadPromise: Promise<boolean> | null = null;
let isConfigured = false;
let isConsentGrantedInMemory = false;
let lastSentConsentState: "granted" | "denied" | null = null;
let lastAppliedGlobalKey: string | null = null;
let consentGeneration = 0;
let lastTrackedLocation: string | null = null;
let previousTrackedLocation: string | null = null;

export function getAnalyticsLifecycleState(): {
    scriptState: GtagScriptState;
    isConfigured: boolean;
    consentGranted: boolean;
    lastTrackedLocation: string | null;
    previousTrackedLocation: string | null;
} {
    return {
        scriptState,
        isConfigured,
        consentGranted: isConsentGrantedInMemory,
        lastTrackedLocation,
        previousTrackedLocation,
    };
}

export function isValidMeasurementId(measurementId: string = GA_MEASUREMENT_ID): boolean {
    return Boolean(measurementId && GA_MEASUREMENT_ID_PATTERN.test(measurementId.trim()));
}

export function isProductionAnalyticsHost(hostname?: string): boolean {
    const resolvedHostname =
        hostname ?? (typeof window !== "undefined" ? window.location.hostname : "");
    if (!resolvedHostname) return false;
    return PRODUCTION_ANALYTICS_HOSTNAMES.has(resolvedHostname.trim().toLowerCase());
}

export function canRunAnalytics(options?: {
    measurementId?: string;
    hostname?: string;
    consentGranted?: boolean;
}): boolean {
    const measurementId = options?.measurementId ?? GA_MEASUREMENT_ID;
    const consentGranted = options?.consentGranted ?? isConsentGrantedInMemory;
    return (
        consentGranted &&
        isValidMeasurementId(measurementId) &&
        isProductionAnalyticsHost(options?.hostname)
    );
}

function containsSensitiveString(value: string, allowOpaqueClickId: boolean = false): boolean {
    if (EMAIL_VALUE_PATTERN.test(value) || /^(mailto:|tel:)/i.test(value)) {
        return true;
    }
    if (SHOPIFY_SENSITIVE_VALUE_PATTERN.test(value)) {
        return true;
    }
    if (!allowOpaqueClickId && PHONE_VALUE_PATTERN.test(value)) {
        return true;
    }
    return false;
}

/**
 * Strips all non-allowlisted query parameters and drops any allowlisted campaign
 * parameter whose value appears to contain PII or Shopify checkout/cart tokens.
 */
export function sanitizeQueryString(rawSearch: string): string {
    if (!rawSearch) return "";

    const trimmed = rawSearch.startsWith("?") ? rawSearch.slice(1) : rawSearch;
    if (!trimmed) return "";

    const inputParams = new URLSearchParams(trimmed);
    const safeParams = new URLSearchParams();

    inputParams.forEach((rawValue, rawKey) => {
        const normalizedKey = rawKey.trim().toLowerCase();
        if (!ALLOWED_CAMPAIGN_QUERY_PARAMS.has(normalizedKey)) {
            return;
        }

        const value = rawValue.trim();
        if (!value || value.length > 200) {
            return;
        }

        if (containsSensitiveString(value, OPAQUE_CLICK_ID_PARAMS.has(normalizedKey))) {
            return;
        }

        safeParams.append(normalizedKey, value);
    });

    const serialized = safeParams.toString();
    return serialized ? `?${serialized}` : "";
}

function sanitizePathname(pathname: string): string {
    const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
    if (
        SHOPIFY_SENSITIVE_PATH_PATTERN.test(normalized) ||
        EMAIL_VALUE_PATTERN.test(normalized) ||
        SHOPIFY_SENSITIVE_VALUE_PATTERN.test(normalized)
    ) {
        return "/";
    }
    return normalized;
}

export function buildSanitizedPageLocation(
    pathname: string,
    rawSearch: string = "",
    origin?: string
): SanitizedPageLocation {
    const safePathname = sanitizePathname(pathname);
    const safeSearch = sanitizeQueryString(rawSearch);
    const pagePath = `${safePathname}${safeSearch}`;
    const resolvedOrigin =
        origin ??
        (typeof window !== "undefined" ? window.location.origin : "https://gamesforthinkers.org");

    return {
        pagePath,
        pageLocation: `${resolvedOrigin}${pagePath}`,
    };
}

/**
 * Sanitizes a referrer URL so sensitive query parameters and Shopify checkout/cart
 * URL tokens are never forwarded to GA4.
 */
export function sanitizeReferrerUrl(rawReferrer: string): string {
    if (!rawReferrer) return "";

    try {
        const parsed = new URL(rawReferrer);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
            return "";
        }

        // Redact Shopify checkout/cart tokenized paths down to origin only
        if (
            SHOPIFY_SENSITIVE_PATH_PATTERN.test(parsed.pathname) ||
            SHOPIFY_SENSITIVE_VALUE_PATTERN.test(rawReferrer) ||
            parsed.hostname.toLowerCase().endsWith(".myshopify.com")
        ) {
            return `${parsed.origin}/`;
        }

        if (EMAIL_VALUE_PATTERN.test(parsed.pathname)) {
            return `${parsed.origin}/`;
        }

        const safeSearch = sanitizeQueryString(parsed.search);
        return `${parsed.origin}${parsed.pathname}${safeSearch}`;
    } catch {
        return "";
    }
}

/**
 * Removes potentially sensitive keys, PII-like string values, or Shopify cart/checkout
 * tokens from custom event payloads.
 */
export function sanitizeEventParams(params?: GAEventParams): Record<string, unknown> {
    if (!params) return {};

    const sanitized: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(params)) {
        if (value === undefined) continue;
        if (PII_OR_SENSITIVE_PARAM_KEY_PATTERN.test(key)) continue;

        if (typeof value === "string") {
            if (containsSensitiveString(value, false)) {
                continue;
            }
            sanitized[key] = value;
        } else {
            sanitized[key] = value;
        }
    }

    return sanitized;
}

function ensureGtagStub(): GtagFunction | null {
    if (typeof window === "undefined") return null;

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
        // Must push `arguments` objects (not rest arrays) for gtag.js command queue compatibility
        window.gtag = function gtag() {
            // eslint-disable-next-line prefer-rest-params
            window.dataLayer?.push(arguments);
        };
    }

    return window.gtag as unknown as GtagFunction;
}

function defaultBrowserScriptLoader(measurementId: string): Promise<boolean> {
    if (typeof document === "undefined") {
        return Promise.resolve(false);
    }

    const existing = document.getElementById(GTAG_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing && scriptState === "loaded") {
        return Promise.resolve(true);
    }

    return new Promise<boolean>((resolve) => {
        if (existing) {
            existing.remove();
        }

        const script = document.createElement("script");
        script.id = GTAG_SCRIPT_ID;
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;

        script.onload = () => {
            resolve(true);
        };

        script.onerror = () => {
            // Clean up failed script node so subsequent recovery attempts can retry cleanly
            script.remove();
            resolve(false);
        };

        document.head.appendChild(script);
    });
}

/**
 * Downloads gtag.js only when consent is granted and host/ID checks pass.
 * Deduplicates concurrent downloads and allows clean retry after a failed load.
 */
export function ensureGtagScriptLoaded(options?: AnalyticsRuntimeOptions): Promise<boolean> {
    const measurementId = options?.measurementId ?? GA_MEASUREMENT_ID;
    const consentGranted = options?.consentGranted ?? isConsentGrantedInMemory;

    if (!canRunAnalytics({ measurementId, hostname: options?.hostname, consentGranted })) {
        return Promise.resolve(false);
    }

    if (scriptState === "loaded") {
        return Promise.resolve(true);
    }

    if (scriptState === "loading" && scriptLoadPromise) {
        return scriptLoadPromise;
    }

    scriptState = "loading";

    const loader: ScriptLoaderFn =
        options?.scriptLoader ??
        (options?.gtagFn ? () => Promise.resolve(true) : defaultBrowserScriptLoader);

    const pending = loader(measurementId)
        .then((loaded) => {
            scriptState = loaded ? "loaded" : "failed";
            scriptLoadPromise = null;
            return loaded;
        })
        .catch(() => {
            scriptState = "failed";
            scriptLoadPromise = null;
            return false;
        });

    scriptLoadPromise = pending;
    return pending;
}

function resolveInitialPageFields(page?: PageViewInput): {
    pagePath: string;
    pageLocation: string;
    pageTitle: string;
    pageReferrer: string;
} {
    const pathname =
        page?.pathname ??
        (typeof window !== "undefined" ? window.location.pathname : "/");
    const search =
        page?.search ??
        (typeof window !== "undefined" ? window.location.search : "");
    const origin =
        page?.origin ??
        (typeof window !== "undefined" ? window.location.origin : "https://gamesforthinkers.org");
    const title =
        page?.title ?? (typeof document !== "undefined" ? document.title : "");
    const rawReferrer =
        previousTrackedLocation ??
        page?.referrer ??
        (typeof document !== "undefined" ? document.referrer : "");

    const { pagePath, pageLocation } = buildSanitizedPageLocation(pathname, search, origin);
    const pageReferrer = sanitizeReferrerUrl(rawReferrer);

    return {
        pagePath,
        pageLocation,
        pageTitle: title,
        pageReferrer,
    };
}

/**
 * Sets sanitized page fields globally via `gtag("set", ...)`.
 *
 * Precedence note: `gtag("config", ...)` intentionally omits page_location,
 * page_path, page_title, and page_referrer so config-level values NEVER override
 * subsequent global `set` updates across SPA route transitions. As a result, all
 * automatic GA4 events (session_start, first_visit, user_engagement, scroll, etc.)
 * inherit sanitized global parameters without triggering extra page_view events.
 */
function applyGlobalSanitizedPageFields(
    gtag: GtagFunction,
    fields: {
        pagePath: string;
        pageLocation: string;
        pageTitle: string;
        pageReferrer: string;
    }
): void {
    const key = `${fields.pageLocation}|${fields.pageTitle}|${fields.pageReferrer}`;
    if (lastAppliedGlobalKey === key) {
        return;
    }
    gtag("set", {
        page_location: fields.pageLocation,
        page_path: fields.pagePath,
        page_title: fields.pageTitle,
        page_referrer: fields.pageReferrer,
    });
    lastAppliedGlobalKey = key;
}

/**
 * Ensures gtag.js is loaded and GA4 is initialized under Basic Consent Mode v2.
 *
 * Safety guarantees:
 * - Never downloads gtag.js or calls gtag() before consent is granted or off production host.
 * - Waits for gtag.js load completion before running `gtag("config", ...)`, then re-checks
 *   consent and generation so rapid Accept -> Withdraw before script load NEVER configures
 *   GA4 or transmits any delayed hits or cookieless pings.
 * - Executes `gtag("config", ...)` at most once per session.
 * - Keeps ad_storage, ad_user_data, and ad_personalization permanently denied.
 */
export async function initializeGoogleAnalytics(
    options?: AnalyticsRuntimeOptions,
    initialPage?: PageViewInput
): Promise<boolean> {
    const measurementId = options?.measurementId ?? GA_MEASUREMENT_ID;
    const consentGranted = options?.consentGranted ?? true;

    isConsentGrantedInMemory = consentGranted;
    const startGeneration = ++consentGeneration;

    if (!canRunAnalytics({ measurementId, hostname: options?.hostname, consentGranted })) {
        return false;
    }

    if (typeof window !== "undefined") {
        window[`ga-disable-${measurementId}`] = false;
    }

    // Prepare stub before loading gtag.js when using real browser transport
    if (!options?.gtagFn) {
        ensureGtagStub();
    }

    const loaded = await ensureGtagScriptLoaded({
        ...options,
        measurementId,
        consentGranted: true,
    });

    // Abort if script failed to load OR consent was withdrawn/superseded while script was loading
    if (
        !loaded ||
        !isConsentGrantedInMemory ||
        startGeneration !== consentGeneration ||
        !canRunAnalytics({
            measurementId,
            hostname: options?.hostname,
            consentGranted: isConsentGrantedInMemory,
        })
    ) {
        return false;
    }

    if (typeof window !== "undefined") {
        window[`ga-disable-${measurementId}`] = false;
    }

    const gtag = options?.gtagFn ?? ensureGtagStub();
    if (!gtag) return false;

    const initialFields = resolveInitialPageFields(initialPage);

    if (!isConfigured) {
        // Basic Consent Mode v2: establish denied defaults, then grant analytics_storage only.
        gtag("consent", "default", {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
        });

        gtag("consent", "update", {
            analytics_storage: "granted",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
        });

        // Apply sanitized page fields globally BEFORE js/config so automatic events
        // (first_visit, session_start, user_engagement, scroll) never read raw URL/referrer.
        applyGlobalSanitizedPageFields(gtag, initialFields);

        gtag("js", new Date());
        // Intentionally omit page_location/page_path/page_title/page_referrer from config
        // so config-level values do not override subsequent `gtag("set", ...)` route updates.
        gtag("config", measurementId, {
            send_page_view: false,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
        });

        isConfigured = true;
        lastSentConsentState = "granted";
    } else if (lastSentConsentState !== "granted") {
        // Re-acceptance in the same session after earlier withdrawal:
        // restore analytics_storage only (ads stay denied) and refresh sanitized global page fields.
        gtag("consent", "update", {
            analytics_storage: "granted",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
        });
        lastSentConsentState = "granted";
        applyGlobalSanitizedPageFields(gtag, initialFields);
    }

    return true;
}

/**
 * Immediately stops all subsequent analytics transmission without emitting cookieless pings,
 * marks in-memory consent denied, clears accessible first-party GA cookies, and resets
 * route tracking state so a future re-acceptance resumes cleanly.
 *
 * Kill-switch sequencing rationale:
 * Setting `window['ga-disable-' + measurementId] = true` FIRST immediately suppresses any
 * outgoing `/g/collect` network beacons (including `user_engagement` flush beacons or
 * cookieless consent-update pings). Calling `gtag("consent", "update", { all denied })`
 * afterward updates gtag.js's in-memory consent state without transmitting network pings.
 */
export function revokeGoogleAnalytics(options?: AnalyticsRuntimeOptions): void {
    const measurementId = options?.measurementId ?? GA_MEASUREMENT_ID;

    isConsentGrantedInMemory = false;
    consentGeneration += 1;
    lastTrackedLocation = null;
    previousTrackedLocation = null;
    lastAppliedGlobalKey = null;

    if (typeof window !== "undefined" && isValidMeasurementId(measurementId)) {
        window[`ga-disable-${measurementId}`] = true;
    }

    const gtag =
        options?.gtagFn ??
        (typeof window !== "undefined" && typeof window.gtag === "function"
            ? (window.gtag as unknown as GtagFunction)
            : null);

    if (isConfigured && gtag && lastSentConsentState !== "denied") {
        gtag("consent", "update", {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
        });
        lastSentConsentState = "denied";
    }

    clearGoogleAnalyticsCookies(undefined, options?.hostname);
}

/**
 * Updates global sanitized page fields and emits a single deduplicated GA4 `page_view`
 * event for meaningful route transitions. Must be called after `initializeGoogleAnalytics`
 * resolves true (or will await initialization automatically).
 */
export async function trackPageView(
    input: PageViewInput,
    options?: AnalyticsRuntimeOptions
): Promise<boolean> {
    const measurementId = options?.measurementId ?? GA_MEASUREMENT_ID;
    const effectiveConsent = options?.consentGranted ?? isConsentGrantedInMemory;

    if (!canRunAnalytics({
        measurementId,
        hostname: options?.hostname,
        consentGranted: effectiveConsent,
    })) {
        return false;
    }

    if (!isConfigured || scriptState !== "loaded" || lastSentConsentState !== "granted") {
        const started = await initializeGoogleAnalytics(
            { ...options, measurementId, consentGranted: effectiveConsent },
            input
        );
        if (!started) return false;
    }

    // Re-check consent after any async script load
    if (
        !isConsentGrantedInMemory ||
        !canRunAnalytics({
            measurementId,
            hostname: options?.hostname,
            consentGranted: isConsentGrantedInMemory,
        })
    ) {
        return false;
    }

    const fields = resolveInitialPageFields(input);

    // Prevent duplicate page_view events on re-renders, remounts, or non-meaningful stripped query changes
    if (lastTrackedLocation === fields.pageLocation) {
        return false;
    }

    const gtag = options?.gtagFn ?? ensureGtagStub();
    if (!gtag) return false;

    // Update global parameters BEFORE firing page_view so automatic events (user_engagement,
    // scroll, etc.) on this new SPA route inherit the sanitized URL, title, and referrer.
    applyGlobalSanitizedPageFields(gtag, fields);

    const payload: Record<string, unknown> = {
        page_path: fields.pagePath,
        page_location: fields.pageLocation,
        page_title: fields.pageTitle,
    };

    if (fields.pageReferrer) {
        payload.page_referrer = fields.pageReferrer;
    }

    gtag("event", "page_view", payload);

    previousTrackedLocation = fields.pageLocation;
    lastTrackedLocation = fields.pageLocation;
    return true;
}

/**
 * Reusable typed event helper for future site interactions.
 * Enforces consent, host allowlist, loaded/configured state, and PII/token scrubbing.
 */
export function trackEvent(
    eventName: string,
    params?: GAEventParams,
    options?: AnalyticsRuntimeOptions
): boolean {
    const measurementId = options?.measurementId ?? GA_MEASUREMENT_ID;
    const effectiveConsent = options?.consentGranted ?? isConsentGrantedInMemory;

    if (
        !eventName ||
        !isConfigured ||
        scriptState !== "loaded" ||
        !canRunAnalytics({
            measurementId,
            hostname: options?.hostname,
            consentGranted: effectiveConsent,
        })
    ) {
        return false;
    }

    const gtag = options?.gtagFn ?? ensureGtagStub();
    if (!gtag) return false;

    gtag("event", eventName, sanitizeEventParams(params));
    return true;
}

/**
 * Reusable typed GA4 e-commerce helper prepared for future Shopify integration.
 * Not invoked during Phase 1 (checkout and cart behavior remain unchanged).
 */
export function trackEcommerceEvent(
    eventName: GAEcommerceEventName,
    params: GAEcommerceEventParams,
    options?: AnalyticsRuntimeOptions
): boolean {
    return trackEvent(
        eventName,
        {
            currency: params.currency,
            value: params.value,
            items: params.items,
            coupon: params.coupon,
            item_list_id: params.item_list_id,
            item_list_name: params.item_list_name,
        },
        options
    );
}

/**
 * Resets internal module state for isolated automated tests only.
 */
export function __resetAnalyticsStateForTests(): void {
    scriptState = "idle";
    scriptLoadPromise = null;
    isConfigured = false;
    isConsentGrantedInMemory = false;
    lastSentConsentState = null;
    lastAppliedGlobalKey = null;
    consentGeneration = 0;
    lastTrackedLocation = null;
    previousTrackedLocation = null;
}

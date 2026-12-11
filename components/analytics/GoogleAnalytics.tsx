"use client";

import { Suspense, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useConsent } from "./ConsentProvider";
import {
    GA_MEASUREMENT_ID,
    isProductionAnalyticsHost,
    isValidMeasurementId,
    trackPageView,
} from "@/lib/analytics/gtag";

function GoogleAnalyticsTracker() {
    const { status } = useConsent();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const searchString = searchParams.toString();

    useEffect(() => {
        if (status !== "granted") {
            return;
        }

        if (!isValidMeasurementId(GA_MEASUREMENT_ID) || !isProductionAnalyticsHost()) {
            return;
        }

        let cancelled = false;

        // Wait one animation frame so React/Next.js commits updated <title> metadata
        // and React StrictMode double-invocations cancel cleanly without duplicate hits.
        const frameId = window.requestAnimationFrame(() => {
            void (async () => {
                if (cancelled) return;

                await trackPageView(
                    {
                        pathname: pathname || window.location.pathname,
                        search: searchString ? `?${searchString}` : "",
                        origin: window.location.origin,
                    },
                    {
                        measurementId: GA_MEASUREMENT_ID,
                        consentGranted: true,
                    }
                );
            })();
        });

        return () => {
            cancelled = true;
            window.cancelAnimationFrame(frameId);
        };
    }, [status, pathname, searchString]);

    return null;
}

export function GoogleAnalytics() {
    return (
        <Suspense fallback={null}>
            <GoogleAnalyticsTracker />
        </Suspense>
    );
}

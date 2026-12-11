"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
    AnalyticsConsentStatus,
    CONSENT_STORAGE_KEY,
    readStoredConsent,
    writeStoredConsent,
} from "@/lib/analytics/consent";
import { revokeGoogleAnalytics } from "@/lib/analytics/gtag";

interface ConsentContextValue {
    status: AnalyticsConsentStatus;
    isPreferencesOpen: boolean;
    acceptAnalytics: () => void;
    rejectAnalytics: () => void;
    openPreferences: () => void;
    closePreferences: () => void;
}

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

export function ConsentProvider({ children }: { children: React.ReactNode }) {
    const [status, setStatus] = useState<AnalyticsConsentStatus>("loading");
    const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

    useEffect(() => {
        const stored = readStoredConsent();
        setStatus(stored ?? "undecided");

        const handleStorage = (event: StorageEvent) => {
            if (event.key !== CONSENT_STORAGE_KEY) return;
            const next = readStoredConsent();
            if (next === "denied") {
                revokeGoogleAnalytics();
                setStatus("denied");
            } else if (next === "granted") {
                setStatus("granted");
            } else {
                revokeGoogleAnalytics();
                setStatus("undecided");
            }
        };

        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, []);

    const acceptAnalytics = useCallback(() => {
        writeStoredConsent("granted");
        setStatus("granted");
        setIsPreferencesOpen(false);
    }, []);

    const rejectAnalytics = useCallback(() => {
        writeStoredConsent("denied");
        revokeGoogleAnalytics();
        setStatus("denied");
        setIsPreferencesOpen(false);
    }, []);

    const openPreferences = useCallback(() => {
        setIsPreferencesOpen(true);
    }, []);

    const closePreferences = useCallback(() => {
        setIsPreferencesOpen(false);
    }, []);

    return (
        <ConsentContext.Provider
            value={{
                status,
                isPreferencesOpen,
                acceptAnalytics,
                rejectAnalytics,
                openPreferences,
                closePreferences,
            }}
        >
            {children}
        </ConsentContext.Provider>
    );
}

export function useConsent(): ConsentContextValue {
    const context = useContext(ConsentContext);
    if (!context) {
        throw new Error("useConsent must be used within a ConsentProvider");
    }
    return context;
}

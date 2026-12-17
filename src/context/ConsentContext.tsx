"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  ConsentPreferences,
  ConsentRecord,
  OptionalConsentCategory,
  ShopifySyncStatus,
} from "../lib/privacy/types";
import {
  cleanupOptionalCookies,
  createConsentRecord,
  detectGlobalPrivacyControl,
  getDefaultPreferences,
  isCategoryAllowed,
  persistConsent,
  readStoredConsent,
} from "../lib/privacy/consent";
import { syncShopifyCustomerPrivacy } from "../lib/privacy/shopifyPrivacy";

interface ConsentContextValue {
  isReady: boolean;
  consent: ConsentRecord | null;
  preferences: ConsentPreferences;
  hasSavedPreference: boolean;
  gpcActive: boolean;
  saleOfDataOptOut: boolean;
  isBannerVisible: boolean;
  isModalOpen: boolean;
  shopifySyncStatus: ShopifySyncStatus;
  openPreferences: (trigger?: HTMLElement | null) => void;
  closePreferences: () => void;
  acceptAllOptional: () => void;
  rejectAllOptional: () => void;
  savePreferences: (
    next: Partial<Pick<ConsentPreferences, OptionalConsentCategory>>,
    saleOfDataOptOut?: boolean
  ) => void;
  canTrack: (category: "essential" | OptionalConsentCategory) => boolean;
}

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [consent, setConsent] = useState<ConsentRecord | null>(null);
  const [gpcActive, setGpcActive] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [shopifySyncStatus, setShopifySyncStatus] = useState<ShopifySyncStatus>({ status: "idle" });
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const gpc = detectGlobalPrivacyControl();
    setGpcActive(gpc);
    const saved = readStoredConsent();
    if (saved) {
      const normalized = gpc
        ? {
            ...saved,
            gpcDetected: true,
            saleOfDataOptOut: true,
            categories: { ...saved.categories, advertising: false },
          }
        : saved;
      setConsent(normalized);
      if (!normalized.categories.analytics && !normalized.categories.advertising && !normalized.categories.preferences) {
        cleanupOptionalCookies();
      }
      void syncShopifyCustomerPrivacy(normalized, gpc).then(setShopifySyncStatus);
    }
    setIsReady(true);
  }, []);

  const applyRecord = useCallback(
    (record: ConsentRecord) => {
      persistConsent(record);
      setConsent(record);

      if (!record.categories.analytics || !record.categories.advertising || !record.categories.preferences) {
        cleanupOptionalCookies();
      }

      void syncShopifyCustomerPrivacy(record, gpcActive).then(setShopifySyncStatus);
    },
    [gpcActive]
  );

  const acceptAllOptional = useCallback(() => {
    const record = createConsentRecord(
      { preferences: true, analytics: true, advertising: !gpcActive },
      {
        gpcDetected: gpcActive,
        saleOfDataOptOut: gpcActive ? true : Boolean(consent?.saleOfDataOptOut),
      }
    );
    applyRecord(record);
    setIsModalOpen(false);
  }, [applyRecord, consent?.saleOfDataOptOut, gpcActive]);

  const rejectAllOptional = useCallback(() => {
    const record = createConsentRecord(
      { preferences: false, analytics: false, advertising: false },
      {
        gpcDetected: gpcActive,
        saleOfDataOptOut: gpcActive ? true : Boolean(consent?.saleOfDataOptOut),
      }
    );
    cleanupOptionalCookies();
    applyRecord(record);
    setIsModalOpen(false);
  }, [applyRecord, consent?.saleOfDataOptOut, gpcActive]);

  const savePreferences = useCallback(
    (
      next: Partial<Pick<ConsentPreferences, OptionalConsentCategory>>,
      saleOfDataOptOut?: boolean
    ) => {
      const record = createConsentRecord(next, {
        gpcDetected: gpcActive,
        saleOfDataOptOut: gpcActive ? true : (saleOfDataOptOut ?? Boolean(consent?.saleOfDataOptOut)),
      });
      applyRecord(record);
      setIsModalOpen(false);
    },
    [applyRecord, consent?.saleOfDataOptOut, gpcActive]
  );

  const openPreferences = useCallback((trigger?: HTMLElement | null) => {
    if (trigger) {
      returnFocusRef.current = trigger;
    } else if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      returnFocusRef.current = document.activeElement;
    }
    setIsModalOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setIsModalOpen(false);
    const trigger = returnFocusRef.current;
    returnFocusRef.current = null;
    if (trigger && typeof trigger.focus === "function") {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const canTrack = useCallback(
    (category: "essential" | OptionalConsentCategory) =>
      isCategoryAllowed(consent, category, gpcActive),
    [consent, gpcActive]
  );

  const preferences = consent?.categories ?? getDefaultPreferences();
  const hasSavedPreference = Boolean(consent);
  const saleOfDataOptOut = gpcActive || Boolean(consent?.saleOfDataOptOut);
  const isBannerVisible = isReady && !hasSavedPreference && !isModalOpen;

  return (
    <ConsentContext.Provider
      value={{
        isReady,
        consent,
        preferences,
        hasSavedPreference,
        gpcActive,
        saleOfDataOptOut,
        isBannerVisible,
        isModalOpen,
        shopifySyncStatus,
        openPreferences,
        closePreferences,
        acceptAllOptional,
        rejectAllOptional,
        savePreferences,
        canTrack,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent must be used within a ConsentProvider");
  }
  return ctx;
}

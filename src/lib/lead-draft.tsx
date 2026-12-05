"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type {
  CallbackPreference,
  Condition,
  PropertyType,
  Salutation,
  Timeline,
} from "./lead";

export type LeadDraft = {
  // Step 1 – Immobilientyp (also filled by the hero quick-start)
  propertyType?: PropertyType;
  // Step 2 – Eckdaten (plz also filled by the hero quick-start)
  plz?: string;
  city?: string;
  livingArea?: number;
  rentedUnits?: number;
  /** null = "Weiß ich gerade nicht" */
  annualNetRent?: number | null;
  condition?: Condition;
  // Step 3 – Zeitrahmen
  timeline?: Timeline;
  // Step 4 – Kontaktdaten
  salutation?: Salutation;
  fullName?: string;
  email?: string;
  phone?: string;
  callbackPreference?: CallbackPreference;
  notes?: string;
};

type LeadDraftContextValue = {
  draft: LeadDraft;
  updateDraft: (patch: LeadDraft) => void;
};

const LeadDraftContext = createContext<LeadDraftContextValue | null>(null);

export function LeadDraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<LeadDraft>({});

  const updateDraft = (patch: LeadDraft) => {
    setDraft((current) => ({ ...current, ...patch }));
  };

  return (
    <LeadDraftContext.Provider value={{ draft, updateDraft }}>
      {children}
    </LeadDraftContext.Provider>
  );
}

export function useLeadDraft(): LeadDraftContextValue {
  const context = useContext(LeadDraftContext);
  if (!context) {
    throw new Error("useLeadDraft must be used within a LeadDraftProvider");
  }
  return context;
}

"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { LeadPayload } from "./lead-schema";
import {
  clearLeads,
  deleteLead,
  getLeadsSnapshot,
  saveLead,
  subscribeLeads,
  type StoredLead,
} from "./lead-storage";

type DataContextValue = {
  /** Array of objects – every application this browser has saved. */
  data: StoredLead[];
  /** Adds one entry (persists to localStorage and updates `data`). */
  addData: (payload: LeadPayload) => StoredLead;
  /** Removes one entry by reference ID. */
  removeData: (referenceId: string) => void;
  /** Removes every entry. */
  clearData: () => void;
};

const DataContext = createContext<DataContextValue | null>(null);

/**
 * Shared `data` state (array of objects) for the lead funnel and the
 * viewer route. Initialised empty so server render and hydration agree;
 * after hydration it syncs from localStorage and follows every change
 * (funnel submissions, delete/clear actions, other tabs).
 */
export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StoredLead[]>([]);

  useEffect(() => subscribeLeads(() => setData(getLeadsSnapshot())), []);

  const value: DataContextValue = {
    data,
    addData: saveLead,
    removeData: deleteLead,
    clearData: clearLeads,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataContextValue {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}

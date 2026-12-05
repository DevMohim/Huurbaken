import type { LeadPayload } from "./lead-schema";

/**
 * Browser-local lead storage (demo).
 *
 * Applications are written to `localStorage` only – nothing is sent to a
 * server, so the data never leaves the device. The module doubles as a
 * tiny external store (`subscribeLeads` / `getLeadsSnapshot` /
 * `getServerLeadsSnapshot`) so views can read it with `useSyncExternalStore`
 * and hydrate from the server-rendered empty state.
 *
 * Demo limitations: storage is per-browser (no sync between devices) and
 * subject to the browser's ~5 MB quota; there is no server-side copy.
 */
export type StoredLead = {
  referenceId: string;
  createdAt: string;
  data: LeadPayload;
};

const STORAGE_KEY = "huurbaken_leads";

const listeners = new Set<() => void>();
let snapshot: StoredLead[] | null = null;

function createReferenceId(): string {
  const year = new Date().getFullYear();
  const bytes = new Uint8Array(3);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  )
    .join("")
    .toUpperCase();
  return `HB-${year}-${suffix}`;
}

function isStoredLead(value: unknown): value is StoredLead {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<StoredLead>;
  return (
    typeof candidate.referenceId === "string" &&
    typeof candidate.createdAt === "string" &&
    typeof candidate.data === "object" &&
    candidate.data !== null
  );
}

/** Raw read from localStorage; never throws. Malformed entries are skipped. */
function readLeads(): StoredLead[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isStoredLead) : [];
  } catch {
    return [];
  }
}

/** Persists the next list and notifies every subscriber. */
function publish(next: StoredLead[]): void {
  snapshot = next;
  for (const listener of listeners) listener();
}

/**
 * React store subscription (also reacts to cross-tab `storage` events).
 * The listener is invoked immediately so subscribers can sync their initial
 * state from a callback (not from an effect body).
 */
export function subscribeLeads(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      snapshot = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  listener();
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Client snapshot – cached so React's consistency check sees a stable ref. */
export function getLeadsSnapshot(): StoredLead[] {
  if (snapshot === null) snapshot = readLeads();
  return snapshot;
}

/** Appends a new lead and returns it (reference ID + timestamp). */
export function saveLead(data: LeadPayload): StoredLead {
  const lead: StoredLead = {
    referenceId: createReferenceId(),
    createdAt: new Date().toISOString(),
    data,
  };
  const leads = readLeads();
  leads.push(lead);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  publish(leads);
  return lead;
}

/** Removes one lead by reference ID. */
export function deleteLead(referenceId: string): void {
  const leads = readLeads().filter(
    (lead) => lead.referenceId !== referenceId,
  );
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  publish(leads);
}

/** Removes every stored lead. */
export function clearLeads(): void {
  window.localStorage.removeItem(STORAGE_KEY);
  publish([]);
}

import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { LeadPayload } from "./lead-schema";

/**
 * Small, replaceable data-access module for the demo.
 *
 * Leads are stored in a local JSON file that is git-ignored (see /data in
 * .gitignore) so no personal data can ever be committed. Swap this module
 * for a database integration in production – nothing else imports storage.
 *
 * Demo limitations: no rate limiting and no concurrent-write locking.
 */
export type StoredLead = {
  referenceId: string;
  createdAt: string;
  data: LeadPayload;
};

const dataDirectory = () => path.join(process.cwd(), "data");
const leadsFile = () => path.join(dataDirectory(), "leads.json");

function createReferenceId(): string {
  const year = new Date().getFullYear();
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `HB-${year}-${suffix}`;
}

export async function listLeads(): Promise<StoredLead[]> {
  try {
    const raw = await readFile(leadsFile(), "utf8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredLead[]) : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

export async function saveLead(data: LeadPayload): Promise<StoredLead> {
  const leads = await listLeads();
  const lead: StoredLead = {
    referenceId: createReferenceId(),
    createdAt: new Date().toISOString(),
    data,
  };
  leads.push(lead);
  await mkdir(dataDirectory(), { recursive: true });
  await writeFile(leadsFile(), JSON.stringify(leads, null, 2), "utf8");
  return lead;
}

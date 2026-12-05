import type { Metadata } from "next";
import { AdminLeadsView } from "@/components/AdminLeadsView";

export const metadata: Metadata = {
  title: "Gespeicherte Anfragen | Huurbaken",
};

/**
 * Demo page listing the applications saved in this browser's localStorage.
 * The component is client-side only – no server data is involved, so the
 * page needs no authentication (it can never show another visitor's data).
 */
export default function AdminLeadsPage() {
  return <AdminLeadsView />;
}

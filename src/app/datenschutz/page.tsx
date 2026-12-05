import type { Metadata } from "next";
import { DatenschutzView } from "@/components/legal";

export const metadata: Metadata = {
  title: "Datenschutz | Huurbaken",
};

export default function DatenschutzPage() {
  return <DatenschutzView />;
}

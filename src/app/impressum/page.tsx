import type { Metadata } from "next";
import { ImpressumView } from "@/components/legal";

export const metadata: Metadata = {
  title: "Impressum | Huurbaken",
};

export default function ImpressumPage() {
  return <ImpressumView />;
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LanguageProvider } from "@/lib/language-context";
import { LeadDraftProvider } from "@/lib/lead-draft";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Huurbaken – Immobilienankauf vermieteter Immobilien",
  description:
    "Unverbindliche Bewertung vermieteter Immobilien – diskret, provisionsfrei und ohne Umzug für Ihre Mieter.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <LanguageProvider>
          <LeadDraftProvider>{children}</LeadDraftProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

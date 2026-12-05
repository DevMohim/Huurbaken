import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cookies } from "next/headers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DataProvider } from "@/lib/data-context";
import { LanguageProvider } from "@/lib/language-context";
import { LeadDraftProvider } from "@/lib/lead-draft";
import { MotionProvider } from "@/lib/motion-provider";
import type { Locale } from "@/lib/translations";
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

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Read the persisted language choice so a refresh renders the same
  // language server-side (no flash) and <html lang> is correct.
  const cookieStore = await cookies();
  const locale: Locale =
    cookieStore.get("huurbaken_locale")?.value === "en" ? "en" : "de";

  return (
    <html lang={locale} className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <LanguageProvider initialLocale={locale}>
          <MotionProvider>
            <LeadDraftProvider>
              <DataProvider>
                <Header />
                {children}
                <Footer />
              </DataProvider>
            </LeadDraftProvider>
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

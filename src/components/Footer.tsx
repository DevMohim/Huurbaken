"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/language-context";

const SECTION_LINKS = [
  { key: "cta", href: "/#bewertung" },
  { key: "process", href: "/#ablauf" },
  { key: "benefits", href: "/#vorteile" },
  { key: "properties", href: "/#objekte" },
  { key: "faq", href: "/#faq" },
] as const;

/** Site footer with navigation, legal links and the demo disclaimer. */
export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] text-[#CBD5E1]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/logo-icon.png"
                alt=""
                width={396}
                height={303}
                className="h-9 w-auto"
              />
              <span className="text-lg font-bold tracking-tight text-white">
                Huurbaken
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              {t.footer.tagline}
            </p>
          </div>

          <nav aria-label={t.footer.navigation}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              {t.footer.navigation}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {SECTION_LINKS.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#94A3B8] transition-colors hover:text-white"
                  >
                    {t.nav[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.legal}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              {t.footer.legal}
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/impressum"
                  className="text-sm text-[#94A3B8] transition-colors hover:text-white"
                >
                  {t.legal.impressum.title}
                </Link>
              </li>
              <li>
                <Link
                  href="/datenschutz"
                  className="text-sm text-[#94A3B8] transition-colors hover:text-white"
                >
                  {t.legal.datenschutz.title}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-[#1E293B] pt-6">
          <p className="text-xs leading-relaxed text-[#94A3B8]">
            {t.footer.demoNote}
          </p>
          <p className="mt-2 text-xs text-[#64748B]">
            {t.footer.copyright.replace("{year}", String(year))}
          </p>
        </div>
      </div>
    </footer>
  );
}

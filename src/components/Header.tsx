"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { LanguageSwitch } from "./LanguageSwitch";

// Root-relative hashes so the links also work from non-home routes.
const NAV_LINKS = [
  { key: "process", href: "/#ablauf" },
  { key: "benefits", href: "/#vorteile" },
  { key: "properties", href: "/#objekte" },
  { key: "faq", href: "/#faq" },
] as const;

const CTA_CLASSES =
  "inline-flex items-center justify-center rounded-full bg-[#C2410C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412]";

export function Header() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    firstLinkRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-20">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo-icon.png"
            alt=""
            width={396}
            height={303}
            className="h-9 w-auto"
            priority
          />
          <span className="text-lg font-bold tracking-tight text-[#0F172A]">
            Huurbaken
          </span>
        </Link>

        <nav aria-label={t.nav.primary} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A] hover:underline hover:underline-offset-4 hover:decoration-[#C2410C]"
                >
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitch />
          <Link
            href="/#bewertung"
            className={`hidden sm:inline-flex ${CTA_CLASSES}`}
          >
            {t.nav.cta}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-md p-2 text-[#0F172A] transition-colors hover:bg-[#F1F5F9] md:hidden"
          >
            <span className="sr-only">
              {menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            </span>
            {menuOpen ? (
              <X aria-hidden="true" className="h-6 w-6" />
            ) : (
              <Menu aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-[#E2E8F0] bg-white md:hidden"
      >
        <nav aria-label={t.nav.primary}>
          <ul className="mx-auto max-w-6xl space-y-1 px-4 py-4 sm:px-6">
            {NAV_LINKS.map((link, index) => (
              <li key={link.key}>
                <Link
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-base font-medium text-[#334155] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                >
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
          <Link
            href="/#bewertung"
            onClick={() => setMenuOpen(false)}
            className={`${CTA_CLASSES} w-full`}
          >
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}

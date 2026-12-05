"use client";

import { useLanguage } from "@/lib/language-context";
import { locales } from "@/lib/translations";

export function LanguageSwitch() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex items-center rounded-full border border-[#E2E8F0] p-0.5"
    >
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
          className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase transition-colors ${
            locale === code
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/language-context";

type LegalSection = { heading: string; body: string };

function LegalLayout({
  title,
  sections,
}: {
  title: string;
  sections: LegalSection[];
}) {
  const { t } = useLanguage();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
        {title}
      </h1>
      <p className="mt-5 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] px-4 py-3 text-sm font-medium text-[#9A3412]">
        {t.legal.placeholderNotice}
      </p>
      {sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            {section.heading}
          </h2>
          <p className="mt-2 leading-relaxed text-[#475569]">
            {section.body}
          </p>
        </section>
      ))}
      <p className="mt-10">
        <Link
          href="/"
          className="text-sm font-medium text-[#C2410C] underline underline-offset-2"
        >
          {t.legal.backHome}
        </Link>
      </p>
    </main>
  );
}

export function ImpressumView() {
  const { t } = useLanguage();
  return (
    <LegalLayout
      title={t.legal.impressum.title}
      sections={t.legal.impressum.sections}
    />
  );
}

export function DatenschutzView() {
  const { t } = useLanguage();
  return (
    <LegalLayout
      title={t.legal.datenschutz.title}
      sections={t.legal.datenschutz.sections}
    />
  );
}

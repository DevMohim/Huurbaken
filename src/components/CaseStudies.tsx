"use client";

import { Info } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "./Reveal";

type CaseKey = "leipzig" | "bielefeld" | "kassel";

const CASE_KEYS: CaseKey[] = ["leipzig", "bielefeld", "kassel"];

/**
 * Demo case studies – every entry is explicitly marked as fictional
 * demo content (AGENTS.md: no invented case studies presented as real).
 */
export function CaseStudies() {
  const { t } = useLanguage();

  return (
    <section
      id="beispiele"
      aria-labelledby="cases-heading"
      className="bg-white"
    >
      <Reveal className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2
            id="cases-heading"
            className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {t.cases.title}
          </h2>
          <p className="mt-4 flex items-start gap-2 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] px-4 py-3 text-sm leading-relaxed text-[#9A3412]">
            <Info
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]"
            />
            {t.cases.note}
          </p>
        </div>

        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {CASE_KEYS.map((key) => {
            const item = t.cases.items[key];
            return (
              <li
                key={key}
                className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6"
              >
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                  <Info aria-hidden="true" className="h-3 w-3" />
                  {t.cases.badge}
                </span>
                <h3 className="mt-4 text-base font-semibold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.body}
                </p>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

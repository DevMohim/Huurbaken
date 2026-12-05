"use client";

import { Clock, FileText, Landmark, SearchCheck, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "./Reveal";

const STEP_ICONS: LucideIcon[] = [FileText, SearchCheck, Landmark];

/**
 * “So funktioniert’s” – three-step process (submit → review/offer →
 * notary & payment). Timelines are phrased as typical/indicative.
 */
export function ProcessSteps() {
  const { t } = useLanguage();

  return (
    <section id="ablauf" aria-labelledby="process-heading" className="bg-[#F8FAFC]">
      <Reveal className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2
            id="process-heading"
            className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {t.process.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
            {t.process.description}
          </p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {t.process.steps.map((step, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <li
                key={step.title}
                className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-2 select-none text-5xl font-bold text-[#F1F5F9]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative flex h-11 w-11 items-center justify-center rounded-lg bg-[#C2410C] text-white">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="relative mt-4 text-base font-semibold text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-[#475569]">
                  {step.body}
                </p>
                <p className="relative mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#475569]">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5 text-[#C2410C]" />
                  {step.timing}
                </p>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </section>
  );
}

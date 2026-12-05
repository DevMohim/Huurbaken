"use client";

import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "./Reveal";

type FaqKey =
  | "leases"
  | "free"
  | "renovation"
  | "payment"
  | "nextSteps"
  | "data";

const FAQ_KEYS: FaqKey[] = [
  "leases",
  "free",
  "renovation",
  "payment",
  "nextSteps",
  "data",
];

/**
 * FAQ accordion built on native <details>/<summary> – keyboard-operable
 * and announced correctly by screen readers without extra scripting.
 */
export function FaqSection() {
  const { t } = useLanguage();

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-[#F8FAFC]">
      <Reveal className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2
            id="faq-heading"
            className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {t.faq.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
            {t.faq.description}
          </p>
        </div>

        <div className="mt-8 max-w-3xl">
          {FAQ_KEYS.map((key) => {
            const item = t.faq.items[key];
            return (
              <details key={key} className="group border-b border-[#E2E8F0]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold text-[#0F172A] [&::-webkit-details-marker]:hidden sm:text-base">
                  {item.question}
                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#C2410C] transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="pb-5 pr-8 text-sm leading-relaxed text-[#475569]">
                  {item.answer}
                </p>
              </details>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

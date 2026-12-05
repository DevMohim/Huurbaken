"use client";

import { Check, X } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "./Reveal";

const ROW_KEYS = [
  "commission",
  "viewings",
  "condition",
  "tenants",
  "process",
  "timeline",
] as const;

/** Benefits/comparison: classic broker sale vs. direct sale. */
export function ComparisonSection() {
  const { t } = useLanguage();

  return (
    <section
      id="vorteile"
      aria-labelledby="comparison-heading"
      className="bg-white"
    >
      <Reveal className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2
            id="comparison-heading"
            className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {t.comparison.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
            {t.comparison.description}
          </p>
        </div>

        <div className="mt-8">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <caption className="sr-only">{t.comparison.tableCaption}</caption>
            <thead>
              <tr className="border-b-2 border-[#E2E8F0]">
                <th
                  scope="col"
                  className="py-3 pr-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] sm:pr-4"
                >
                  {t.comparison.columns.criteria}
                </th>
                <th
                  scope="col"
                  className="py-3 pr-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] sm:pr-4"
                >
                  {t.comparison.columns.broker}
                </th>
                <th
                  scope="col"
                  className="bg-[#FFF7ED] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-[#C2410C] sm:px-4"
                >
                  {t.comparison.columns.direct}
                </th>
              </tr>
            </thead>
            <tbody>
              {ROW_KEYS.map((key) => {
                const row = t.comparison.rows[key];
                return (
                  <tr key={key} className="border-b border-[#F1F5F9]">
                    <th
                      scope="row"
                      className="py-3 pr-3 align-top font-medium text-[#0F172A] sm:pr-4"
                    >
                      {row.label}
                    </th>
                    <td className="py-3 pr-3 align-top text-[#64748B] sm:pr-4">
                      <span className="flex items-start gap-2">
                        <X
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]"
                        />
                        {row.broker}
                      </span>
                    </td>
                    <td className="bg-[#FFF7ED] px-3 py-3 align-top font-medium text-[#0F172A] sm:px-4">
                      <span className="flex items-start gap-2">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]"
                          strokeWidth={3}
                        />
                        {row.direct}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-4 text-xs leading-relaxed text-[#64748B]">
            {t.comparison.disclaimer}
          </p>
        </div>
      </Reveal>
    </section>
  );
}

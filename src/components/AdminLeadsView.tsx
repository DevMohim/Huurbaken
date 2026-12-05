"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { LanguageSwitch } from "./LanguageSwitch";
import { useData } from "@/lib/data-context";
import { localeTag, summarizeLead } from "@/lib/format";
import { useLanguage } from "@/lib/language-context";

/**
 * Viewer route for the `data` array held in DataProvider (array of
 * objects, persisted to this browser's localStorage). The data never
 * leaves the device, so no access control is required – the page can
 * only ever show what the current browser saved.
 */
export function AdminLeadsView() {
  const { t, locale } = useLanguage();
  const { data, removeData, clearData } = useData();
  const sortedLeads = useMemo(() => data.slice().reverse(), [data]);
  const tag = localeTag(locale);

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          {t.admin.title}
        </h1>
        <LanguageSwitch />
      </div>

      <div className="mt-4 space-y-2">
        <p className="rounded-lg border border-[#FED7AA] bg-[#FFF7ED] px-4 py-3 text-sm font-medium text-[#9A3412]">
          {t.admin.warning}
        </p>
        <p className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#475569]">
          {t.admin.localNote}
        </p>
      </div>

      <section className="mt-6">
        {sortedLeads.length === 0 ? (
          <p className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-6 text-sm text-[#475569]">
            {t.admin.empty}
          </p>
        ) : (
          <>
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={clearData}
                className="inline-flex h-[38px] items-center gap-2 rounded-full border border-[#FECACA] bg-white px-5 text-sm font-semibold text-[#B91C1C] transition-colors hover:bg-[#FEF2F2]"
              >
                <Trash2 aria-hidden="true" className="h-4 w-4" />
                {t.admin.clearAll}
              </button>
            </div>
            <ul className="space-y-4">
              {sortedLeads.map((lead) => {
                const rows = summarizeLead(lead.data, locale, t);
                const received = new Intl.DateTimeFormat(tag, {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(new Date(lead.createdAt));
                return (
                  <li
                    key={lead.referenceId}
                    className="rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5"
                  >
                    <header className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <code className="text-sm font-bold text-[#0F172A]">
                          {lead.referenceId}
                        </code>
                        <time
                          dateTime={lead.createdAt}
                          className="text-xs text-[#64748B]"
                        >
                          {t.fields.received}: {received}
                        </time>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeData(lead.referenceId)}
                        aria-label={`${t.admin.delete}: ${lead.referenceId}`}
                        className="inline-flex h-[34px] items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 text-xs font-semibold text-[#64748B] transition-colors hover:border-[#FECACA] hover:text-[#B91C1C]"
                      >
                        <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                        {t.admin.delete}
                      </button>
                    </header>
                    <dl className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                      {rows.map((row) => (
                        <div
                          key={row.key}
                          className="flex items-baseline justify-between gap-3 border-b border-[#F1F5F9] pb-1.5 text-sm"
                        >
                          <dt className="text-[#64748B]">
                            {t.fields[row.key]}
                          </dt>
                          <dd className="break-all text-right font-medium text-[#0F172A]">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>

      <p className="mt-8">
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

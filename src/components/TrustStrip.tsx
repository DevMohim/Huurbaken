"use client";

import {
  BadgePercent,
  EyeOff,
  Paintbrush,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";

type TrustKey = "commission" | "viewings" | "condition" | "leases";

const TRUST_KEYS: TrustKey[] = ["commission", "viewings", "condition", "leases"];

const TRUST_ICONS: Record<TrustKey, LucideIcon> = {
  commission: BadgePercent,
  viewings: EyeOff,
  condition: Paintbrush,
  leases: ShieldCheck,
};

/**
 * Compact trust/benefit strip between hero and funnel: deep navy band with
 * one icon chip per benefit (AGENTS.md benefit list).
 */
export function TrustStrip() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="trust-heading" className="bg-[#0F172A]">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <h2 id="trust-heading" className="sr-only">
          {t.trust.ariaLabel}
        </h2>
        <motion.ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_KEYS.map((key, index) => {
            const Icon = TRUST_ICONS[key];
            const { title, sub } = t.trust.items[key];
            return (
              <motion.li
                key={key}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  ease: "easeOut",
                  delay: index * 0.06,
                }}
                className="flex min-w-0 items-start gap-3"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C2410C] text-white"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-white">
                    {title}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-[#94A3B8]">
                    {sub}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}

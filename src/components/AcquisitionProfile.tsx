"use client";

import {
  Building2,
  Home,
  Layers,
  Store,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "./Reveal";

type ItemKey =
  | "rentedFlats"
  | "multiFamily"
  | "portfolios"
  | "maintenance"
  | "complexTenancies"
  | "mixedUse";

const ITEM_KEYS: ItemKey[] = [
  "rentedFlats",
  "multiFamily",
  "portfolios",
  "maintenance",
  "complexTenancies",
  "mixedUse",
];

const ITEM_ICONS: Record<ItemKey, LucideIcon> = {
  rentedFlats: Home,
  multiFamily: Building2,
  portfolios: Layers,
  maintenance: Wrench,
  complexTenancies: Users,
  mixedUse: Store,
};

/** Acquisition profile: which tenanted properties we purchase. */
export function AcquisitionProfile() {
  const { t } = useLanguage();

  return (
    <section
      id="objekte"
      aria-labelledby="acquisition-heading"
      className="bg-[#F8FAFC]"
    >
      <Reveal className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2
            id="acquisition-heading"
            className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {t.acquisition.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
            {t.acquisition.description}
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEM_KEYS.map((key) => {
            const item = t.acquisition.items[key];
            const Icon = ITEM_ICONS[key];
            return (
              <li
                key={key}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFEDD5] text-[#C2410C]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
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

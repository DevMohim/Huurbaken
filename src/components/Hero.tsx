"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { Anchor, ArrowRight, Check, ChevronDown } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { FacadeIllustration } from "@/components/FacadeIllustration";
import { useLeadDraft } from "@/lib/lead-draft";
import { propertyTypes } from "@/lib/lead";
import { useLanguage } from "@/lib/language-context";
import type { Translations } from "@/lib/translations";

function createQuickStartSchema(t: Translations) {
  return z.object({
    plz: z
      .string()
      .min(1, t.hero.form.errors.plzRequired)
      .regex(/^\d{5}$/, t.hero.form.errors.plzInvalid),
    propertyType: z.enum(propertyTypes),
  });
}

const FIELD_CLASSES =
  "w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0F172A]";

export function Hero() {
  const { t } = useLanguage();
  const { updateDraft } = useLeadDraft();
  const [submitted, setSubmitted] = useState(false);

  const schema = useMemo(() => createQuickStartSchema(t), [t]);
  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const plzField = register("plz", {
    setValueAs: (value) =>
      String(value ?? "")
        .replace(/[^0-9]/g, "")
        .slice(0, 5),
  });

  const onSubmit = (data: FormValues) => {
    updateDraft({ plz: data.plz, propertyType: data.propertyType });
    setSubmitted(true);
    const target = document.getElementById("funnel");
    if (target) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="bewertung"
      aria-labelledby="hero-heading"
      className="bg-[#F8FAFC]"
    >
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid gap-y-8 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-12">
          {/* Copy */}
          <div className="lg:col-start-1 lg:row-start-1 lg:self-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#475569]">
              <Anchor aria-hidden="true" className="h-3.5 w-3.5 text-[#C2410C]" />
              {t.hero.badge}
            </span>

            <h1
              id="hero-heading"
              className="mt-5 text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl sm:leading-[1.08]"
            >
              {t.hero.heading}
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#475569]">
              {t.hero.description}
            </p>

            <ul className="mt-7 space-y-3.5">
              {t.hero.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFEDD5] text-[#C2410C]">
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                      strokeWidth={3}
                    />
                  </span>
                  <span className="font-medium text-[#0F172A]">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick-start form */}
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] sm:p-6 lg:col-span-2 lg:col-start-1 lg:row-start-2"
          >
            <h2 className="text-base font-semibold text-[#0F172A] sm:text-lg">
              {t.hero.form.title}
            </h2>

            <div className="mt-4 grid gap-4 md:grid-cols-[10rem_minmax(0,1fr)_auto] md:items-end">
              <div>
                <label
                  htmlFor="hero-plz"
                  className="mb-1.5 block text-sm font-medium text-[#0F172A]"
                >
                  {t.hero.form.plzLabel}
                </label>
                <input
                  {...plzField}
                  id="hero-plz"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  required
                  placeholder={t.hero.form.plzPlaceholder}
                  aria-invalid={errors.plz ? true : undefined}
                  aria-describedby={errors.plz ? "hero-plz-error" : undefined}
                  onChange={(event) => {
                    event.target.value = event.target.value
                      .replace(/[^0-9]/g, "")
                      .slice(0, 5);
                    plzField.onChange(event);
                  }}
                  className={`${FIELD_CLASSES} ${
                    errors.plz ? "border-[#DC2626]" : "border-[#CBD5E1]"
                  }`}
                />
                {errors.plz && (
                  <p
                    id="hero-plz-error"
                    role="alert"
                    className="mt-1.5 text-sm text-[#B91C1C]"
                  >
                    {errors.plz.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="hero-type"
                  className="mb-1.5 block text-sm font-medium text-[#0F172A]"
                >
                  {t.hero.form.typeLabel}
                </label>
                <div className="relative">
                  <select
                    {...register("propertyType")}
                    id="hero-type"
                    required
                    aria-invalid={errors.propertyType ? true : undefined}
                    aria-describedby={
                      errors.propertyType ? "hero-type-error" : undefined
                    }
                    className={`${FIELD_CLASSES} appearance-none pr-10 ${
                      errors.propertyType
                        ? "border-[#DC2626]"
                        : "border-[#CBD5E1]"
                    }`}
                  >
                    <option value="">{t.hero.form.typePlaceholder}</option>
                    {propertyTypes.map((type) => (
                      <option key={type} value={type}>
                        {t.propertyTypes[type]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  />
                </div>
                {errors.propertyType && (
                  <p
                    id="hero-type-error"
                    role="alert"
                    className="mt-1.5 text-sm text-[#B91C1C]"
                  >
                    {t.hero.form.errors.typeRequired}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C2410C] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] md:w-auto"
              >
                {t.hero.form.submit}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <p
              role={submitted ? "status" : undefined}
              className="mt-3 flex items-center gap-2 text-xs text-[#64748B]"
            >
              {submitted && (
                <Check
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-[#C2410C]"
                  strokeWidth={3}
                />
              )}
              {submitted ? t.hero.form.status : t.hero.form.note}
            </p>
          </form>

          {/* Visual */}
          <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:col-start-2 lg:row-start-1 lg:self-center">
            <FacadeIllustration />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 shadow-[0_1px_3px_rgba(15,23,42,0.08)]">
              <Image
                src="/logo-icon.png"
                alt=""
                width={396}
                height={303}
                className="h-5 w-auto"
              />
              <span className="text-xs font-semibold text-[#0F172A]">
                {t.hero.visualCaption}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

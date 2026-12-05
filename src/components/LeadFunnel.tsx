"use client";

import { useMemo, useState, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  Building,
  Building2,
  Check,
  Home,
  Store,
  type LucideIcon,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useLeadDraft } from "@/lib/lead-draft";
import { propertyTypes, type PropertyType } from "@/lib/lead";
import { useLanguage } from "@/lib/language-context";

const TOTAL_STEPS = 4;
const STEP_KEYS = ["type", "details", "timeline", "contact"] as const;

const TYPE_ICONS: Record<PropertyType, LucideIcon> = {
  eigentumswohnung: Building2,
  mehrfamilienhaus: Building,
  einfamilienhaus: Home,
  wohngeschaeftshaus: Store,
};

const stepOneSchema = z.object({
  propertyType: z.enum(propertyTypes),
});

type StepOneValues = z.infer<typeof stepOneSchema>;

type StepOneProps = {
  defaultPropertyType?: PropertyType;
  onContinue: (propertyType: PropertyType) => void;
};

function StepOne({ defaultPropertyType, onContinue }: StepOneProps) {
  const { t } = useLanguage();
  const values = useMemo(
    () =>
      defaultPropertyType ? { propertyType: defaultPropertyType } : undefined,
    [defaultPropertyType],
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StepOneValues>({
    resolver: zodResolver(stepOneSchema),
    values,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit((data) => onContinue(data.propertyType))}
    >
      <h3
        id="step1-heading"
        className="text-lg font-semibold text-[#0F172A] sm:text-xl"
      >
        {t.funnel.step1.heading}
      </h3>

      <div
        role="radiogroup"
        aria-labelledby="step1-heading"
        aria-describedby={errors.propertyType ? "step1-error" : undefined}
        className="mt-4 grid gap-4 sm:grid-cols-2"
      >
        {propertyTypes.map((type) => {
          const Icon = TYPE_ICONS[type];
          return (
            <label
              key={type}
              className="relative flex cursor-pointer items-start gap-3.5 rounded-xl border-2 border-[#E2E8F0] bg-white p-4 transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] has-[:checked]:border-[#C2410C] has-[:checked]:bg-[#FFF7ED] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#C2410C]"
            >
              <input
                type="radio"
                value={type}
                className="peer sr-only"
                {...register("propertyType")}
              />
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#0F172A] transition-colors peer-checked:bg-[#C2410C] peer-checked:text-white">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="flex-1 pt-3 text-sm font-semibold leading-snug text-[#0F172A]">
                {t.propertyTypes[type]}
              </span>
              <span
                aria-hidden="true"
                className="mt-1.5 hidden h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C2410C] text-white peer-checked:flex"
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            </label>
          );
        })}
      </div>

      {errors.propertyType && (
        <p
          id="step1-error"
          role="alert"
          className="mt-3 text-sm text-[#B91C1C]"
        >
          {t.funnel.step1.error}
        </p>
      )}

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          className="inline-flex h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C2410C] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] sm:w-auto"
        >
          {t.funnel.step1.continue}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

export function LeadFunnel() {
  const { t } = useLanguage();
  const { draft, updateDraft } = useLeadDraft();
  const [currentStep, setCurrentStep] = useState(1);
  const [confirmed, setConfirmed] = useState(false);

  function handleStepOneContinue(propertyType: PropertyType) {
    updateDraft({ propertyType });
    if (renderStep(currentStep + 1)) {
      setCurrentStep((step) => step + 1);
      setConfirmed(false);
    } else {
      setConfirmed(true);
    }
  }

  const renderStep = (step: number): ReactNode => {
    switch (step) {
      case 1:
        return (
          <StepOne
            key="step-1"
            defaultPropertyType={draft.propertyType}
            onContinue={handleStepOneContinue}
          />
        );
      // Steps 2–4 (Eckdaten, Zeitrahmen, Kontaktdaten) follow in later work;
      // renderStep returns null for them, so Continue confirms inline until then.
      default:
        return null;
    }
  };

  return (
    <section
      id="funnel"
      aria-labelledby="funnel-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] sm:p-8">
          <div className="max-w-2xl">
            <h2
              id="funnel-heading"
              className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              {t.funnel.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
              {t.funnel.description}
            </p>
          </div>

          {/* Progress indicator */}
          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              {t.funnel.stepOf
                .replace("{current}", String(currentStep))
                .replace("{total}", String(TOTAL_STEPS))}
            </p>
            <ol
              aria-label={t.funnel.progressLabel}
              className="mt-3 flex items-center"
            >
              {STEP_KEYS.map((key, index) => {
                const number = index + 1;
                const isCurrent = number === currentStep;
                const isComplete = number < currentStep;
                return (
                  <li
                    key={key}
                    aria-current={isCurrent ? "step" : undefined}
                    className="flex min-w-0 flex-1 items-center gap-2 last:flex-none"
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
                        isCurrent
                          ? "border-[#C2410C] bg-[#C2410C] text-white"
                          : isComplete
                            ? "border-[#0F172A] bg-[#0F172A] text-white"
                            : "border-[#E2E8F0] bg-white text-[#94A3B8]"
                      }`}
                    >
                      {isComplete ? (
                        <>
                          <Check
                            aria-hidden="true"
                            className="h-4 w-4"
                            strokeWidth={3}
                          />
                          <span className="sr-only">{number}</span>
                        </>
                      ) : (
                        number
                      )}
                    </span>
                    <span
                      className={`sr-only text-xs sm:not-sr-only ${
                        isCurrent
                          ? "font-semibold text-[#0F172A]"
                          : "font-medium text-[#64748B]"
                      }`}
                    >
                      {t.funnel.steps[key]}
                    </span>
                    {index < STEP_KEYS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={`h-px min-w-4 flex-1 ${
                          number < currentStep
                            ? "bg-[#0F172A]"
                            : "bg-[#E2E8F0]"
                        }`}
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Step content */}
          <div className="mt-8 border-t border-[#E2E8F0] pt-8">
            {renderStep(currentStep)}
            {confirmed && (
              <p
                role="status"
                className="mt-4 flex items-center gap-2 text-sm font-medium text-[#0F172A]"
              >
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#C2410C]"
                  strokeWidth={3}
                />
                {t.funnel.status}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

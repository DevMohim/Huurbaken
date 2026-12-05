"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { useLeadDraft, type LeadDraft } from "@/lib/lead-draft";
import { useData } from "@/lib/data-context";
import { summarizeLead } from "@/lib/format";
import { leadPayloadSchema, type LeadPayload } from "@/lib/lead-schema";
import { StepOne } from "./lead-funnel/StepOne";
import { StepTwo, stepTwoToDraft, type StepTwoValues } from "./lead-funnel/StepTwo";
import {
  StepThree,
  stepThreeToDraft,
  type StepThreeValues,
} from "./lead-funnel/StepThree";
import {
  StepFour,
  stepFourToDraft,
  type StepFourValues,
} from "./lead-funnel/StepFour";

const TOTAL_STEPS = 4;
const STEP_KEYS = ["type", "details", "timeline", "contact"] as const;

type Confirmation = {
  referenceId: string;
  createdAt: string;
  payload: LeadPayload;
};

function buildPayload(
  draft: LeadDraft,
  values: StepFourValues,
): LeadPayload | null {
  const { propertyType, plz, city, livingArea, rentedUnits, condition, timeline } =
    draft;
  if (
    !propertyType ||
    !plz ||
    !city ||
    livingArea === undefined ||
    rentedUnits === undefined ||
    draft.annualNetRent === undefined ||
    !condition ||
    !timeline ||
    !values.privacyConsent
  ) {
    return null;
  }
  const stepFour = stepFourToDraft(values);
  return {
    propertyType,
    plz,
    city,
    livingArea,
    rentedUnits,
    annualNetRent: draft.annualNetRent,
    condition,
    timeline,
    salutation: values.salutation,
    fullName: stepFour.fullName ?? values.fullName,
    email: stepFour.email ?? values.email,
    phone: stepFour.phone ?? values.phone,
    callbackPreference: values.callbackPreference,
    ...(stepFour.notes ? { notes: stepFour.notes } : {}),
    privacyConsent: values.privacyConsent,
  };
}

function ConfirmationView({ confirmation }: { confirmation: Confirmation }) {
  const { t, locale } = useLanguage();
  const rows = summarizeLead(confirmation.payload, locale, t);
  const date = new Intl.DateTimeFormat(
    locale === "de" ? "de-DE" : "en-GB",
    { dateStyle: "medium", timeStyle: "short" },
  ).format(new Date(confirmation.createdAt));
  const callbackWindowText =
    t.funnel.confirmation.callbackWindow[
      confirmation.payload.callbackPreference
    ];

  return (
    <div className="rounded-xl border border-[#FED7AA] bg-[#FFF7ED] p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 480,
            damping: 22,
            delay: 0.12,
          }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C2410C] text-white"
        >
          <Check className="h-5 w-5" strokeWidth={3} />
        </motion.span>
        <h3 className="text-lg font-semibold text-[#0F172A] sm:text-xl">
          {t.funnel.confirmation.heading}
        </h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[#475569]">
        {t.funnel.confirmation.note.replace("{name}", () =>
          confirmation.payload.fullName,
        )}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          {t.fields.reference}
        </span>
        <code className="text-sm font-bold text-[#0F172A]">
          {confirmation.referenceId}
        </code>
        <span className="ml-auto text-xs text-[#64748B]">
          {t.fields.received}:{" "}
          <time dateTime={confirmation.createdAt}>{date}</time>
        </span>
      </div>

      <div className="mt-3 flex items-start gap-3 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3">
        <Clock
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]"
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            {t.funnel.confirmation.callbackWindowLabel}
          </p>
          <p className="mt-0.5 text-sm font-medium text-[#0F172A]">
            {callbackWindowText}
          </p>
        </div>
      </div>

      <h4 className="mt-5 text-sm font-semibold text-[#0F172A]">
        {t.funnel.confirmation.summaryTitle}
      </h4>
      <dl className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {rows.map((row) => (
          <div
            key={row.key}
            className="flex items-baseline justify-between gap-3 border-b border-[#F1F5F9] pb-1.5 text-sm"
          >
            <dt className="text-[#64748B]">{t.fields[row.key]}</dt>
            <dd className="text-right font-medium text-[#0F172A]">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-5">
        <Link
          href="/admin/leads"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2410C] underline underline-offset-2"
        >
          {t.funnel.confirmation.viewAll}
        </Link>
      </p>
    </div>
  );
}

export function LeadFunnel() {
  const { t } = useLanguage();
  const { draft, updateDraft } = useLeadDraft();
  const { addData } = useData();
  const [currentStep, setCurrentStep] = useState(1);
  // 1 = forward, -1 = back – gives the step transition a direction so
  // users can see where the flow is moving (orientation).
  const [direction, setDirection] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  const advance = () => {
    setSubmitError(null);
    setDirection(1);
    setCurrentStep((step) => step + 1);
  };

  const goBack = () => {
    setSubmitError(null);
    setDirection(-1);
    setCurrentStep((step) => step - 1);
  };

  function submitLead(values: StepFourValues) {
    const payload = buildPayload(draft, values);
    if (!payload) {
      setSubmitError(t.funnel.errors.incomplete);
      return;
    }
    // Final full-payload validation (replaces the former server-side pass).
    const parsed = leadPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      setSubmitError(t.funnel.errors.validation);
      return;
    }
    try {
      const lead = addData(parsed.data);
      setSubmitError(null);
      setDirection(1);
      setConfirmation({
        referenceId: lead.referenceId,
        createdAt: lead.createdAt,
        payload: parsed.data,
      });
    } catch {
      // localStorage unavailable (private mode) or quota exceeded.
      setSubmitError(t.funnel.errors.storage);
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <StepOne
            key="step-1"
            defaultPropertyType={draft.propertyType}
            onContinue={(propertyType) => {
              updateDraft({ propertyType });
              advance();
            }}
          />
        );
      case 2:
        return (
          <StepTwo
            key="step-2"
            draft={draft}
            onContinue={(values: StepTwoValues) => {
              updateDraft(stepTwoToDraft(values));
              advance();
            }}
            onBack={(values: StepTwoValues) => {
              updateDraft(stepTwoToDraft(values));
              goBack();
            }}
          />
        );
      case 3:
        return (
          <StepThree
            key="step-3"
            draft={draft}
            onContinue={(values: StepThreeValues) => {
              updateDraft(stepThreeToDraft(values));
              advance();
            }}
            onBack={(values: StepThreeValues) => {
              updateDraft(stepThreeToDraft(values));
              goBack();
            }}
          />
        );
      case 4:
        return (
          <StepFour
            key="step-4"
            draft={draft}
            onContinue={submitLead}
            onBack={(values: StepFourValues) => {
              updateDraft(stepFourToDraft(values));
              goBack();
            }}
          />
        );
      default:
        return null;
    }
  };

  // After a successful submission every step shows as complete.
  const progressStep = confirmation ? TOTAL_STEPS + 1 : currentStep;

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
                .replace("{current}", String(Math.min(currentStep, TOTAL_STEPS)))
                .replace("{total}", String(TOTAL_STEPS))}
            </p>
            <ol
              aria-label={t.funnel.progressLabel}
              className="mt-3 flex items-center"
            >
              {STEP_KEYS.map((key, index) => {
                const number = index + 1;
                const isCurrent = number === progressStep;
                const isComplete = number < progressStep;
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
                          number < progressStep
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
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={confirmation ? "confirmation" : `step-${currentStep}`}
                initial={{ opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -28 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                {confirmation ? (
                  <ConfirmationView confirmation={confirmation} />
                ) : (
                  renderStep()
                )}
              </motion.div>
            </AnimatePresence>
            {submitError && (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#B91C1C]"
              >
                {submitError}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

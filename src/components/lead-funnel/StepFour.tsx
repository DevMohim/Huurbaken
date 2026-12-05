"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  callbackPreferences,
  salutations,
} from "@/lib/lead";
import type { LeadDraft } from "@/lib/lead-draft";
import { useLanguage } from "@/lib/language-context";
import { emailSchema, phoneSchema } from "@/lib/lead-schema";
import {
  FIELD_CLASSES,
  FieldError,
  StepFooter,
  fieldBorder,
} from "./common";

const stepFourSchema = z.object({
  salutation: z.enum(salutations),
  fullName: z.string().trim().min(2),
  email: emailSchema,
  phone: phoneSchema,
  callbackPreference: z.enum(callbackPreferences),
  notes: z.string().max(2000),
  privacyConsent: z.boolean(),
});

export type StepFourValues = z.infer<typeof stepFourSchema>;

export function stepFourToDraft(values: StepFourValues): LeadDraft {
  return {
    salutation: values.salutation,
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    callbackPreference: values.callbackPreference,
    notes: values.notes.trim() || undefined,
  };
}

type StepFourProps = {
  draft: LeadDraft;
  onContinue: (values: StepFourValues) => void;
  onBack: (values: StepFourValues) => void;
};

export function StepFour({
  draft,
  onContinue,
  onBack,
}: StepFourProps) {
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    getValues,
    setError,
    formState: { errors },
  } = useForm<StepFourValues>({
    resolver: zodResolver(stepFourSchema),
    defaultValues: {
      salutation: draft.salutation,
      fullName: draft.fullName ?? "",
      email: draft.email ?? "",
      phone: draft.phone ?? "",
      callbackPreference: draft.callbackPreference,
      notes: draft.notes ?? "",
      privacyConsent: false,
    },
  });

  const onSubmit = (values: StepFourValues) => {
    if (!values.privacyConsent) {
      setError("privacyConsent", {
        type: "manual",
        message: t.funnel.step4.errors.consent,
      });
      return;
    }
    onContinue(values);
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <h3
        id="step4-heading"
        className="text-lg font-semibold text-[#0F172A] sm:text-xl"
      >
        {t.funnel.step4.heading}
      </h3>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <span
            id="step4-salutation-label"
            className="mb-1.5 block text-sm font-medium text-[#0F172A]"
          >
            {t.funnel.step4.salutationLabel}
          </span>
          <div
            role="radiogroup"
            aria-labelledby="step4-salutation-label"
            aria-describedby={
              errors.salutation ? "step4-salutation-error" : undefined
            }
            className="flex flex-wrap gap-2"
          >
            {salutations.map((salutation) => (
              <label key={salutation} className="cursor-pointer">
                <input
                  type="radio"
                  value={salutation}
                  className="peer sr-only"
                  {...register("salutation")}
                />
                <span className="inline-flex h-[42px] items-center rounded-full border-2 border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#0F172A] transition-colors peer-checked:border-[#C2410C] peer-checked:bg-[#FFF7ED] peer-checked:text-[#C2410C] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#C2410C]">
                  {t.salutations[salutation]}
                </span>
              </label>
            ))}
          </div>
          {errors.salutation && (
            <FieldError
              id="step4-salutation-error"
              message={t.funnel.step4.errors.salutation}
            />
          )}
        </div>

        <div>
          <label
            htmlFor="step4-name"
            className="mb-1.5 block text-sm font-medium text-[#0F172A]"
          >
            {t.funnel.step4.nameLabel}
          </label>
          <input
            {...register("fullName")}
            id="step4-name"
            type="text"
            autoComplete="name"
            required
            placeholder={t.funnel.step4.namePlaceholder}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={
              errors.fullName ? "step4-name-error" : undefined
            }
            className={`${FIELD_CLASSES} ${fieldBorder(Boolean(errors.fullName))}`}
          />
          {errors.fullName && (
            <FieldError
              id="step4-name-error"
              message={t.funnel.step4.errors.name}
            />
          )}
        </div>

        <div>
          <label
            htmlFor="step4-email"
            className="mb-1.5 block text-sm font-medium text-[#0F172A]"
          >
            {t.funnel.step4.emailLabel}
          </label>
          <input
            {...register("email")}
            id="step4-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder={t.funnel.step4.emailPlaceholder}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={
              errors.email ? "step4-email-error" : undefined
            }
            className={`${FIELD_CLASSES} ${fieldBorder(Boolean(errors.email))}`}
          />
          {errors.email && (
            <FieldError
              id="step4-email-error"
              message={t.funnel.step4.errors.email}
            />
          )}
        </div>

        <div>
          <label
            htmlFor="step4-phone"
            className="mb-1.5 block text-sm font-medium text-[#0F172A]"
          >
            {t.funnel.step4.phoneLabel}
          </label>
          <input
            {...register("phone")}
            id="step4-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder={t.funnel.step4.phonePlaceholder}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={
              errors.phone ? "step4-phone-error" : undefined
            }
            className={`${FIELD_CLASSES} ${fieldBorder(Boolean(errors.phone))}`}
          />
          {errors.phone && (
            <FieldError
              id="step4-phone-error"
              message={t.funnel.step4.errors.phone}
            />
          )}
        </div>

        <div>
          <span
            id="step4-callback-label"
            className="mb-1.5 block text-sm font-medium text-[#0F172A]"
          >
            {t.funnel.step4.callbackLabel}
          </span>
          <div
            role="radiogroup"
            aria-labelledby="step4-callback-label"
            aria-describedby={
              errors.callbackPreference ? "step4-callback-error" : undefined
            }
            className="flex flex-wrap gap-2"
          >
            {callbackPreferences.map((preference) => (
              <label key={preference} className="cursor-pointer">
                <input
                  type="radio"
                  value={preference}
                  className="peer sr-only"
                  {...register("callbackPreference")}
                />
                <span className="inline-flex h-[42px] items-center rounded-full border-2 border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#0F172A] transition-colors peer-checked:border-[#C2410C] peer-checked:bg-[#FFF7ED] peer-checked:text-[#C2410C] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#C2410C]">
                  {t.callbacks[preference]}
                </span>
              </label>
            ))}
          </div>
          {errors.callbackPreference && (
            <FieldError
              id="step4-callback-error"
              message={t.funnel.step4.errors.callback}
            />
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="step4-notes"
            className="mb-1.5 block text-sm font-medium text-[#0F172A]"
          >
            {t.funnel.step4.notesLabel}
          </label>
          <textarea
            {...register("notes")}
            id="step4-notes"
            rows={3}
            maxLength={2000}
            placeholder={t.funnel.step4.notesPlaceholder}
            aria-invalid={errors.notes ? true : undefined}
            aria-describedby={errors.notes ? "step4-notes-error" : undefined}
            className={`${FIELD_CLASSES} resize-y ${fieldBorder(
              Boolean(errors.notes),
            )}`}
          />
          {errors.notes && (
            <FieldError
              id="step4-notes-error"
              message={t.funnel.step4.errors.notes}
            />
          )}
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors has-[:checked]:border-[#C2410C] has-[:checked]:bg-[#FFF7ED] sm:col-span-2">
          <label
            htmlFor="step4-consent"
            className="flex cursor-pointer items-start gap-3"
          >
            <input
              id="step4-consent"
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#CBD5E1] accent-[#C2410C]"
              aria-describedby={
                errors.privacyConsent ? "step4-consent-error" : undefined
              }
              {...register("privacyConsent")}
            />
            <span className="text-sm leading-relaxed text-[#334155]">
              {t.funnel.step4.consentLabel}{" "}
              <Link
                href="/datenschutz"
                className="font-medium text-[#C2410C] underline underline-offset-2"
              >
                {t.funnel.step4.privacyLink}
              </Link>
            </span>
          </label>
          {errors.privacyConsent && (
            <FieldError
              id="step4-consent-error"
              message={t.funnel.step4.errors.consent}
            />
          )}
        </div>
      </div>

      <StepFooter
        backLabel={t.funnel.back}
        onBack={() => onBack(getValues())}
        submitLabel={t.funnel.step4.submit}
      />
    </form>
  );
}

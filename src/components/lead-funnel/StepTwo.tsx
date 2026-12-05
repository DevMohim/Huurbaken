"use client";

import type { ChangeEvent } from "react";
import { Check, Hammer, Sparkles, Gem, type LucideIcon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useWatch, useForm } from "react-hook-form";
import { z } from "zod";
import { conditions, type Condition } from "@/lib/lead";
import type { LeadDraft } from "@/lib/lead-draft";
import { useLanguage } from "@/lib/language-context";
import {
  FIELD_CLASSES,
  FieldError,
  StepFooter,
  fieldBorder,
  TILE_CHECK,
  TILE_CLASSES,
  TILE_ICON_BOX,
} from "./common";

const CONDITION_ICONS: Record<Condition, LucideIcon> = {
  sanierungsbeduerftig: Hammer,
  gepflegt: Sparkles,
  neuwertig: Gem,
};

const stepTwoSchema = z.object({
  plz: z.string().regex(/^\d{5}$/),
  city: z.string().trim().min(1),
  livingArea: z.number().min(10).max(20000),
  rentedUnits: z.number().int().min(1).max(1000),
  annualNetRent: z.number().min(0).nullable(),
  annualNetRentUnknown: z.boolean(),
  condition: z.enum(conditions),
});

export type StepTwoValues = z.infer<typeof stepTwoSchema>;

export function stepTwoToDraft(values: StepTwoValues): LeadDraft {
  const rent = values.annualNetRentUnknown
    ? null
    : typeof values.annualNetRent === "number" &&
        !Number.isNaN(values.annualNetRent)
      ? values.annualNetRent
      : undefined;
  return {
    plz: values.plz,
    city: values.city,
    livingArea: Number.isNaN(values.livingArea) ? undefined : values.livingArea,
    rentedUnits: Number.isNaN(values.rentedUnits)
      ? undefined
      : values.rentedUnits,
    annualNetRent: rent,
    condition: values.condition,
  };
}

type StepTwoProps = {
  draft: LeadDraft;
  onContinue: (values: StepTwoValues) => void;
  onBack: (values: StepTwoValues) => void;
};

export function StepTwo({ draft, onContinue, onBack }: StepTwoProps) {
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    clearErrors,
    control,
    setError,
    formState: { errors },
  } = useForm<StepTwoValues>({
    resolver: zodResolver(stepTwoSchema),
    defaultValues: {
      plz: draft.plz ?? "",
      city: draft.city ?? "",
      livingArea: draft.livingArea,
      rentedUnits: draft.rentedUnits,
      annualNetRent: draft.annualNetRent,
      annualNetRentUnknown: draft.annualNetRent === null,
      condition: draft.condition,
    },
  });

  const rentUnknown = useWatch({ control, name: "annualNetRentUnknown" });

  const plzField = register("plz");

  const handleUnknownChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setValue("annualNetRent", null);
      clearErrors("annualNetRent");
    }
  };

  const onSubmit = (values: StepTwoValues) => {
    if (!values.annualNetRentUnknown && values.annualNetRent === null) {
      setError("annualNetRent", {
        type: "manual",
        message: t.funnel.step2.errors.rent,
      });
      return;
    }
    onContinue(values);
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <h3
        id="step2-heading"
        className="text-lg font-semibold text-[#0F172A] sm:text-xl"
      >
        {t.funnel.step2.heading}
      </h3>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="step2-plz"
            className="mb-1.5 block text-sm font-medium text-[#0F172A]"
          >
            {t.fields.plz}
          </label>
          <input
            {...plzField}
            id="step2-plz"
            type="text"
            inputMode="numeric"
            maxLength={5}
            autoComplete="postal-code"
            required
            placeholder={t.hero.form.plzPlaceholder}
            aria-invalid={errors.plz ? true : undefined}
            aria-describedby={errors.plz ? "step2-plz-error" : undefined}
            onChange={(event) => {
              event.target.value = event.target.value
                .replace(/[^0-9]/g, "")
                .slice(0, 5);
              plzField.onChange(event);
            }}
            className={`${FIELD_CLASSES} ${fieldBorder(Boolean(errors.plz))}`}
          />
          {errors.plz && (
            <FieldError id="step2-plz-error" message={t.funnel.step2.errors.plz} />
          )}
        </div>

        <div>
          <label
            htmlFor="step2-city"
            className="mb-1.5 block text-sm font-medium text-[#0F172A]"
          >
            {t.funnel.step2.cityLabel}
          </label>
          <input
            {...register("city")}
            id="step2-city"
            type="text"
            autoComplete="address-level2"
            required
            placeholder={t.funnel.step2.cityPlaceholder}
            aria-invalid={errors.city ? true : undefined}
            aria-describedby={errors.city ? "step2-city-error" : undefined}
            className={`${FIELD_CLASSES} ${fieldBorder(Boolean(errors.city))}`}
          />
          {errors.city && (
            <FieldError
              id="step2-city-error"
              message={t.funnel.step2.errors.city}
            />
          )}
        </div>

        <div>
          <label
            htmlFor="step2-area"
            className="mb-1.5 block text-sm font-medium text-[#0F172A]"
          >
            {t.funnel.step2.areaLabel}
          </label>
          <div className="relative">
            <input
              {...register("livingArea", { valueAsNumber: true })}
              id="step2-area"
              type="number"
              inputMode="decimal"
              min={10}
              max={20000}
              step="any"
              required
              placeholder={t.funnel.step2.areaPlaceholder}
              aria-invalid={errors.livingArea ? true : undefined}
              aria-describedby={
                errors.livingArea ? "step2-area-error" : undefined
              }
              className={`${FIELD_CLASSES} pr-11 ${fieldBorder(
                Boolean(errors.livingArea),
              )}`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm font-medium text-[#94A3B8]"
            >
              m²
            </span>
          </div>
          {errors.livingArea && (
            <FieldError
              id="step2-area-error"
              message={t.funnel.step2.errors.area}
            />
          )}
        </div>

        <div>
          <label
            htmlFor="step2-units"
            className="mb-1.5 block text-sm font-medium text-[#0F172A]"
          >
            {t.funnel.step2.unitsLabel}
          </label>
          <input
            {...register("rentedUnits", { valueAsNumber: true })}
            id="step2-units"
            type="number"
            inputMode="numeric"
            min={1}
            max={1000}
            step={1}
            required
            placeholder={t.funnel.step2.unitsPlaceholder}
            aria-invalid={errors.rentedUnits ? true : undefined}
            aria-describedby={
              errors.rentedUnits ? "step2-units-error" : undefined
            }
            className={`${FIELD_CLASSES} ${fieldBorder(
              Boolean(errors.rentedUnits),
            )}`}
          />
          {errors.rentedUnits && (
            <FieldError
              id="step2-units-error"
              message={t.funnel.step2.errors.units}
            />
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="step2-rent"
            className="mb-1.5 block text-sm font-medium text-[#0F172A]"
          >
            {t.funnel.step2.rentLabel}
          </label>
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm font-medium text-[#94A3B8]"
            >
              €
            </span>
            <input
              {...register("annualNetRent", { valueAsNumber: true })}
              id="step2-rent"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              readOnly={rentUnknown}
              placeholder={t.funnel.step2.rentPlaceholder}
              aria-invalid={errors.annualNetRent ? true : undefined}
              aria-describedby={
                errors.annualNetRent ? "step2-rent-error" : undefined
              }
              className={`${FIELD_CLASSES} pl-9 ${fieldBorder(
                Boolean(errors.annualNetRent),
              )} ${rentUnknown ? "opacity-50" : ""}`}
            />
          </div>
          {errors.annualNetRent && (
            <FieldError
              id="step2-rent-error"
              message={t.funnel.step2.errors.rent}
            />
          )}
          <label
            htmlFor="step2-rent-unknown"
            className="mt-3 inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#E2E8F0] bg-white px-4 py-2 text-sm font-semibold text-[#334155] transition-colors hover:border-[#CBD5E1] has-[:checked]:border-[#C2410C] has-[:checked]:bg-[#FFF7ED] has-[:checked]:text-[#C2410C] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#C2410C]"
          >
            <input
              id="step2-rent-unknown"
              type="checkbox"
              className="peer sr-only"
              {...register("annualNetRentUnknown", {
                onChange: handleUnknownChange,
              })}
            />
            <span
              aria-hidden="true"
              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[#CBD5E1] bg-white text-transparent transition-colors peer-checked:border-[#C2410C] peer-checked:bg-[#C2410C] peer-checked:text-white"
            >
              <Check className="h-2.5 w-2.5" strokeWidth={4} />
            </span>
            {t.funnel.step2.rentUnknown}
          </label>
        </div>

        <div className="sm:col-span-2">
          <fieldset
            aria-describedby={
              errors.condition ? "step2-condition-error" : undefined
            }
          >
            <legend className="mb-2 text-sm font-medium text-[#0F172A]">
              {t.funnel.step2.conditionLabel}
            </legend>
            {/* md: not sm: – at 640–767px three columns squeeze the long
                German labels (e.g. „Sanierungsbedürftig“) into ~80px. */}
            <div className="grid gap-3 md:grid-cols-3">
              {conditions.map((condition) => {
                const Icon = CONDITION_ICONS[condition];
                return (
                  <label key={condition} className={TILE_CLASSES}>
                    <input
                      type="radio"
                      value={condition}
                      className="peer sr-only"
                      {...register("condition")}
                    />
                    <span className={TILE_ICON_BOX}>
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="flex-1 pt-3 text-sm font-semibold leading-snug text-[#0F172A]">
                      {t.conditions[condition]}
                    </span>
                    <span aria-hidden="true" className={TILE_CHECK}>
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          {errors.condition && (
            <FieldError
              id="step2-condition-error"
              message={t.funnel.step2.errors.condition}
            />
          )}
        </div>
      </div>

      <StepFooter
        backLabel={t.funnel.back}
        onBack={() => onBack(getValues())}
        submitLabel={t.funnel.next}
      />
    </form>
  );
}

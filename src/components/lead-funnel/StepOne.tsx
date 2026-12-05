"use client";

import { useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building,
  Building2,
  Check,
  Home,
  Store,
  type LucideIcon,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { propertyTypes, type PropertyType } from "@/lib/lead";
import { useLanguage } from "@/lib/language-context";
import {
  FieldError,
  StepFooter,
  TILE_CHECK,
  TILE_CLASSES,
  TILE_ICON_BOX,
} from "./common";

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

export function StepOne({ defaultPropertyType, onContinue }: StepOneProps) {
  const { t } = useLanguage();

  // `values` stays in sync with the draft so a property type chosen in the
  // hero quick-start appears pre-selected here.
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
            <label key={type} className={TILE_CLASSES}>
              <input
                type="radio"
                value={type}
                className="peer sr-only"
                {...register("propertyType")}
              />
              <span className={TILE_ICON_BOX}>
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="flex-1 pt-3 text-sm font-semibold leading-snug text-[#0F172A]">
                {t.propertyTypes[type]}
              </span>
              <span aria-hidden="true" className={TILE_CHECK}>
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            </label>
          );
        })}
      </div>

      {errors.propertyType && (
        <FieldError id="step1-error" message={t.funnel.step1.error} />
      )}

      <StepFooter submitLabel={t.funnel.next} />
    </form>
  );
}

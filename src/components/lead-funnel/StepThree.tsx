"use client";

import {
  CalendarDays,
  CalendarRange,
  Check,
  Euro,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { timelines, type Timeline } from "@/lib/lead";
import type { LeadDraft } from "@/lib/lead-draft";
import { useLanguage } from "@/lib/language-context";
import {
  FieldError,
  StepFooter,
  TILE_CHECK,
  TILE_CLASSES,
  TILE_ICON_BOX,
} from "./common";

const TIMELINE_ICONS: Record<Timeline, LucideIcon> = {
  asap: Zap,
  oneToThree: CalendarDays,
  threeToSix: CalendarRange,
  priceOnly: Euro,
};

const stepThreeSchema = z.object({
  timeline: z.enum(timelines),
});

export type StepThreeValues = z.infer<typeof stepThreeSchema>;

export function stepThreeToDraft(values: StepThreeValues): LeadDraft {
  return { timeline: values.timeline };
}

type StepThreeProps = {
  draft: LeadDraft;
  onContinue: (values: StepThreeValues) => void;
  onBack: (values: StepThreeValues) => void;
};

export function StepThree({ draft, onContinue, onBack }: StepThreeProps) {
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<StepThreeValues>({
    resolver: zodResolver(stepThreeSchema),
    defaultValues: {
      timeline: draft.timeline,
    },
  });

  return (
    <form noValidate onSubmit={handleSubmit(onContinue)}>
      <h3
        id="step3-heading"
        className="text-lg font-semibold text-[#0F172A] sm:text-xl"
      >
        {t.funnel.step3.heading}
      </h3>

      <div
        role="radiogroup"
        aria-labelledby="step3-heading"
        aria-describedby={errors.timeline ? "step3-error" : undefined}
        className="mt-4 grid gap-4 sm:grid-cols-2"
      >
        {timelines.map((timeline) => {
          const Icon = TIMELINE_ICONS[timeline];
          return (
            <label key={timeline} className={TILE_CLASSES}>
              <input
                type="radio"
                value={timeline}
                className="peer sr-only"
                {...register("timeline")}
              />
              <span className={TILE_ICON_BOX}>
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="flex-1 min-w-0 pt-0.5">
                <span className="block text-sm font-semibold leading-snug text-[#0F172A]">
                  {t.timelines[timeline]}
                </span>
                <span className="mt-1 block text-xs leading-snug text-[#64748B]">
                  {t.funnel.step3.subs[timeline]}
                </span>
              </span>
              <span aria-hidden="true" className={TILE_CHECK}>
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            </label>
          );
        })}
      </div>

      {errors.timeline && (
        <FieldError id="step3-error" message={t.funnel.step3.errors.timeline} />
      )}

      <StepFooter
        backLabel={t.funnel.back}
        onBack={() => onBack(getValues())}
        submitLabel={t.funnel.next}
      />
    </form>
  );
}

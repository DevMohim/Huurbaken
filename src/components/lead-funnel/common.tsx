"use client";

import { ChevronLeft } from "lucide-react";

// text-base (16px) on mobile keeps iOS from auto-zooming on focus and
// gives a taller touch target; sm: restores the compact 14px desktop size.
export const FIELD_CLASSES =
  "w-full rounded-lg border px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0F172A] sm:text-sm";

export function fieldBorder(isInvalid: boolean): string {
  return isInvalid ? "border-[#DC2626]" : "border-[#CBD5E1]";
}

export function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm text-[#B91C1C]">
      {message}
    </p>
  );
}

/** Selectable card used by steps 1–3 (label wraps a visually hidden radio). */
export const TILE_CLASSES =
  "relative flex cursor-pointer items-start gap-3.5 rounded-xl border-2 border-[#E2E8F0] bg-white p-4 transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] has-[:checked]:border-[#C2410C] has-[:checked]:bg-[#FFF7ED] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#C2410C]";

export const TILE_ICON_BOX =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#0F172A] transition-colors peer-checked:bg-[#C2410C] peer-checked:text-white";

export const TILE_CHECK =
  "mt-1.5 hidden h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C2410C] text-white peer-checked:flex";

type StepFooterProps = {
  submitLabel: string;
  submitting?: boolean;
  backLabel?: string;
  onBack?: () => void;
};

export function StepFooter({
  submitLabel,
  submitting = false,
  backLabel,
  onBack,
}: StepFooterProps) {
  return (
    <div
      // Stacked on mobile: Back first, primary action last (thumb-reachable)
      // and visual order matches tab order.
      className={`mt-6 flex flex-col gap-3 sm:flex-row sm:items-center ${
        onBack ? "sm:justify-between" : "sm:justify-end"
      }`}
    >
      {onBack && backLabel && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-6 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
        >
          <ChevronLeft aria-hidden="true" className="h-4 w-4" />
          {backLabel}
        </button>
      )}
      <button
        type="submit"
        disabled={submitting}
        aria-busy={submitting}
        className="inline-flex h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C2410C] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {submitLabel}
      </button>
    </div>
  );
}

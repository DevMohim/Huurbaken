import type { LeadPayload } from "./lead-schema";
import type { Locale, Translations } from "./translations";

export type SummaryRow = {
  key: keyof Translations["fields"];
  value: string;
};

export function localeTag(locale: Locale): string {
  return locale === "de" ? "de-DE" : "en-GB";
}

/**
 * Localized label/value summary of a submitted lead – used by both the
 * on-page confirmation and the /admin/leads inspection view.
 */
export function summarizeLead(
  data: LeadPayload,
  locale: Locale,
  t: Translations,
): SummaryRow[] {
  const tag = localeTag(locale);
  const numberFormat = new Intl.NumberFormat(tag, {
    maximumFractionDigits: 0,
  });
  const currencyFormat = new Intl.NumberFormat(tag, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });

  const rows: SummaryRow[] = [
    { key: "propertyType", value: t.propertyTypes[data.propertyType] },
    { key: "plz", value: data.plz },
    { key: "city", value: data.city },
    { key: "area", value: `${numberFormat.format(data.livingArea)} m²` },
    { key: "units", value: numberFormat.format(data.rentedUnits) },
    {
      key: "rent",
      value:
        data.annualNetRent === null
          ? t.funnel.confirmation.unknown
          : currencyFormat.format(data.annualNetRent),
    },
    { key: "condition", value: t.conditions[data.condition] },
    { key: "timeline", value: t.timelines[data.timeline] },
    {
      key: "name",
      value: `${t.salutations[data.salutation]} ${data.fullName}`,
    },
    { key: "email", value: data.email },
    { key: "phone", value: data.phone },
    { key: "callback", value: t.callbacks[data.callbackPreference] },
  ];

  if (data.notes) {
    rows.push({ key: "notes", value: data.notes });
  }
  rows.push({ key: "consent", value: t.funnel.confirmation.consentGiven });

  return rows;
}

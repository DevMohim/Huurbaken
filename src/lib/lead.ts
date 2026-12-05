export const propertyTypes = [
  "eigentumswohnung",
  "mehrfamilienhaus",
  "einfamilienhaus",
  "wohngeschaeftshaus",
] as const;

export type PropertyType = (typeof propertyTypes)[number];

export const conditions = [
  "sanierungsbeduerftig",
  "gepflegt",
  "neuwertig",
] as const;

export type Condition = (typeof conditions)[number];

export const timelines = ["asap", "oneToThree", "threeToSix", "priceOnly"] as const;

export type Timeline = (typeof timelines)[number];

export const salutations = ["herr", "frau", "divers"] as const;

export type Salutation = (typeof salutations)[number];

export const callbackPreferences = ["phone", "email", "either"] as const;

export type CallbackPreference = (typeof callbackPreferences)[number];

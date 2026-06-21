export const locales = ["so", "en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "so";

export const localeNames: Record<Locale, string> = {
  so: "Soomaali",
  en: "English",
  ar: "العربية",
};

export const localeDirection: Record<Locale, "ltr" | "rtl"> = {
  so: "ltr",
  en: "ltr",
  ar: "rtl",
};

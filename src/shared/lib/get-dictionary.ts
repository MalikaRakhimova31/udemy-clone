import type { Locale } from "@/shared/config/i18n";

const dictionaries = {
  en: () => import("@/shared/locales/en.json").then((m) => m.default),
  ru: () => import("@/shared/locales/ru.json").then((m) => m.default),
  uz: () => import("@/shared/locales/uz.json").then((m) => m.default),
} as const;

export type Dictionary = Awaited<
  ReturnType<(typeof dictionaries)[keyof typeof dictionaries]>
>;

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const loader = (dictionaries as any)[locale] || dictionaries.en;
  return loader();
}

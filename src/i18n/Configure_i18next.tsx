"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import ja from "./resources/ja.json";
import en from "./resources/en.json";

export const defaultNS = "translation";
export const resources = {
  ja: {
    translation: ja,
  },
  en: {
    translation: en,
  },
} as const;

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    supportedLngs: ["ja", "en"],
    detection: {
      order: ["localStorage", "navigator"],
    },
    fallbackLng: "ja",
    ns: [defaultNS],
    defaultNS: defaultNS,
    fallbackNS: defaultNS,
    interpolation: {
      escapeValue: false,
    },
    resources: resources,
  });

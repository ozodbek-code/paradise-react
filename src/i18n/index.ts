import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ru from "./locales/ru.json";
import uz from "./locales/uz.json";

export const LANGUAGES = ["en", "ru", "uz"] as const;
export type Language = (typeof LANGUAGES)[number];

const STORAGE_KEY = "lang";
const DEFAULT_LANGUAGE: Language = "en";

const isLanguage = (value: unknown): value is Language =>
  LANGUAGES.includes(value as Language);

const readSavedLanguage = (): Language => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isLanguage(saved) ? saved : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
};

/** Keep <html lang> and the saved choice in step with the active language */
i18n.on("languageChanged", (lng: string) => {
  document.documentElement.lang = lng;
  try {
    localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // storage can be unavailable (private mode); the choice then lasts for this visit
  }
});

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ru: { translation: ru },
    uz: { translation: uz },
  },
  lng: readSavedLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: [...LANGUAGES],
  // React already escapes text, so values such as product names stay as they are
  interpolation: { escapeValue: false },
  returnNull: false,
  // resources are bundled, so set up synchronously and skip Suspense
  initImmediate: false,
  react: { useSuspense: false },
});

export default i18n;

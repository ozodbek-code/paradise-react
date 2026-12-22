import { useTranslation } from "react-i18next";
import { LANGUAGES, Language } from "../../../i18n";

/** Each language's name in its own language, shown as a tooltip */
const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  ru: "Русский",
  uz: "Oʻzbekcha",
};

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage ?? i18n.language;

  return (
    <div className="lang-switcher" role="group" aria-label={t("language.label")}>
      {LANGUAGES.map((lng) => (
        <button
          key={lng}
          type="button"
          className="lang-option"
          lang={lng}
          title={LANGUAGE_NAMES[lng]}
          aria-pressed={current === lng}
          onClick={() => {
            i18n.changeLanguage(lng).catch((err) => console.log(err));
          }}
        >
          {lng.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

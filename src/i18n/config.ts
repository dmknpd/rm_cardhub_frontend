import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Cookies from "js-cookie";

import enTranslations from "./locales/en/common.json";
import esTranslations from "./locales/es/common.json";
import frTranslations from "./locales/fr/common.json";

const lang = Cookies.get("lang") || "en";

const resources = {
  en: {
    common: enTranslations,
  },
  es: {
    common: esTranslations,
  },
  fr: {
    common: frTranslations,
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: lang,
  fallbackLng: "en",
  defaultNS: "common",
  ns: ["common"],
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

export default i18n;

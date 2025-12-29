import { useTranslation } from "react-i18next";
import Cookies from "js-cookie";

export function useI18n(namespace: string = "common") {
  const { t, i18n } = useTranslation(namespace);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    Cookies.set("lang", lang);
  };

  return {
    t,
    i18n,
    changeLanguage,
    currentLanguage: i18n.language,
  };
}

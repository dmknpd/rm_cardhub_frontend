import { useI18n } from "../../hooks/i18n/useI18n";

export const Welcome = () => {
  const { t } = useI18n();
  return (
    <div className="flex flex-1 items-center justify-center py-20 xl:py-38 text-center">
      <h1 className="text-3xl font-bold">
        {t("welcome")}
        <span className="text-accent">{t("siteName")}!</span>
      </h1>
    </div>
  );
};

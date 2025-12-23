import { useI18n } from "../../hooks/i18n/useI18n";

export interface NotFoundMessageProps {
  entity?: string;
}

export const NotFoundMessage = ({ entity = "Page" }: NotFoundMessageProps) => {
  const { t } = useI18n();

  return (
    <h2 className="text-xl sm:text-2xl font-semibold text-center">
      {entity} {t("errors.notFound")}
    </h2>
  );
};

import { useI18n } from "../../../../hooks/i18n/useI18n";
import { CreateEpisodeForm } from "../../../molecules/card/episode/CreateEpisodeForm";
import { ActionModal } from "../../ActionModal";

export const CreateEpisodeModal = () => {
  const { t } = useI18n();

  return (
    <div>
      <ActionModal
        title={t("episodes.createEpisode")}
        variant="accent"
        ActionComponent={CreateEpisodeForm}
      />
    </div>
  );
};

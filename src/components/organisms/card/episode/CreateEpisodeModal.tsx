import { CreateEpisodeForm } from "../../../molecules/card/episode/CreateEpisodeForm";
import { ActionModal } from "../../ActionModal";

export const CreateEpisodeModal = () => {
  return (
    <div>
      <ActionModal
        title="Create Episode"
        variant="accent"
        ActionComponent={CreateEpisodeForm}
      />
    </div>
  );
};

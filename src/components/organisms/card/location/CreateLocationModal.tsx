import { CreateLocationForm } from "../../../molecules/card/location/CreateLocationForm";
import { ActionModal } from "../../ActionModal";

export const CreateLocationModal = () => {
  return (
    <div>
      <ActionModal
        title="Create Location"
        variant="accent"
        ActionComponent={CreateLocationForm}
      />
    </div>
  );
};

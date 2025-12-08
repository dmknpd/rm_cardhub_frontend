import { CreateLocationForm } from "../../../molecules/card/location/CreateLocationForm";
import { ActionModal } from "../../ActionModal";

export const CreateLocationModal = () => {
  return (
    <ActionModal
      title="Create Location"
      variant="accent"
      ActionComponent={CreateLocationForm}
    />
  );
};

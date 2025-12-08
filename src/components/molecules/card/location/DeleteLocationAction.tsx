import { useState } from "react";
import toast from "react-hot-toast";
import { useDeleteLocationMutation } from "../../../../services/api/card/location/location.api";
import { FormContainer } from "../../FormContainer";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { Button } from "../../../atoms/Button";
import type { Location } from "../../../../types/card/card.type";
import type { CloseModalProp } from "../../Modal";

interface DeleteLocationActionProps extends CloseModalProp {
  location: Location;
}

export const DeleteLocationAction = ({
  location,
  closeModal,
}: DeleteLocationActionProps) => {
  const [error, setError] = useState<string | null>(null);
  const [deleteLocation, { isLoading }] = useDeleteLocationMutation();

  const handleDelete = async () => {
    try {
      await deleteLocation(location.id).unwrap();

      closeModal();
      toast.success(`Location "${location.name}" deleted successfully!`);
    } catch (error) {
      if (typeof error === "object" && error && "data" in error) {
        const err = error as { data?: { message?: string } };
        setError(err.data?.message ?? "Unknown error");
      } else {
        setError("Unexpected error");
      }
    }
  };

  return (
    <FormContainer
      title={`Delete "${location.name}" Location?`}
      isLoading={isLoading}
    >
      <div className="mb-6">{error && <ErrorMessage message={error} />}</div>

      <div className="flex justify-between gap-10">
        <div className="w-full">
          <Button variant="neutral" onClick={closeModal}>
            Cancel
          </Button>
        </div>
        <div className="w-full">
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </div>
    </FormContainer>
  );
};

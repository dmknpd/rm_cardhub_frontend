import { useState } from "react";
import toast from "react-hot-toast";
import { useDeleteLocationMutation } from "../../../../services/api/card/location/location.api";
import { FormContainer } from "../../FormContainer";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { Button } from "../../../atoms/Button";

interface DeleteLocationActionProps {
  locationId: number;
  closeModal: () => void;
}

export const DeleteLocationAction = ({
  locationId,
  closeModal,
}: DeleteLocationActionProps) => {
  const [error, setError] = useState<string | null>(null);
  const [deleteLocation, { isLoading }] = useDeleteLocationMutation();

  const handleDelete = async () => {
    try {
      await deleteLocation(locationId).unwrap();

      closeModal();
      toast.success("Location deleted successfully!");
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
    <FormContainer title={`Delete Location?`} isLoading={isLoading}>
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

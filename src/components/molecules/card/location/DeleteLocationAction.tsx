import { useState } from "react";
import toast from "react-hot-toast";
import { useDeleteLocationMutation } from "../../../../services/api/card/location/location.api";
import { FormContainer } from "../../FormContainer";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { Button } from "../../../atoms/Button";
import type { Location } from "../../../../types/card/card.type";
import type { CloseModalProp } from "../../Modal";
import { useI18n } from "../../../../hooks/i18n/useI18n";

interface DeleteLocationActionProps extends CloseModalProp {
  location: Location;
}

export const DeleteLocationAction = ({
  location,
  closeModal,
}: DeleteLocationActionProps) => {
  const { t } = useI18n();

  const [error, setError] = useState<string | null>(null);
  const [deleteLocation, { isLoading }] = useDeleteLocationMutation();

  const handleDelete = async () => {
    try {
      await deleteLocation(location.id).unwrap();

      closeModal();
      toast.success(
        t("locations.deletedSuccessfully", { name: location.name })
      );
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
      title={t("locations.delete", { name: location.name })}
      isLoading={isLoading}
    >
      <div className="mb-6">{error && <ErrorMessage message={error} />}</div>

      <div className="flex justify-between gap-10">
        <div className="w-full">
          <Button variant="neutral" onClick={closeModal}>
            {t("common.cancel")}
          </Button>
        </div>
        <div className="w-full">
          <Button variant="danger" onClick={handleDelete}>
            {t("common.delete")}
          </Button>
        </div>
      </div>
    </FormContainer>
  );
};

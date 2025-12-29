import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { handleApiFormError } from "../../../utils/handleApiFormError";
import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import toast from "react-hot-toast";
import type { CloseModalProp } from "../Modal";
import { useSetCardLocationMutation } from "../../../services/api/card/card.api";
import {
  setCardLocationSchema,
  type SetCardLocationFormData,
} from "../../../services/validation/card/set-card-location.schema";
import type { Location } from "../../../types/card/card.type";
import { LocationAutocomplete } from "./location/LocationAutoComplete";
import { isNothingChanged } from "../../../utils/isNothingChanged";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface SetCardLocationFormProps extends CloseModalProp {
  cardId: number;
  location?: Location;
}

export const SetCardLocationForm = ({
  cardId,
  location,
  closeModal,
}: SetCardLocationFormProps) => {
  const [setCardLocation, { isLoading }] = useSetCardLocationMutation();

  const { t } = useI18n();

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SetCardLocationFormData>({
    resolver: zodResolver(setCardLocationSchema),
    defaultValues: { locationId: location?.id },
  });

  const onSubmit = async (cardLocationData: SetCardLocationFormData) => {
    const nothingChanged = isNothingChanged(
      { locationId: location?.id },
      cardLocationData
    );

    if (nothingChanged) {
      closeModal();
      return;
    }

    try {
      await setCardLocation({
        id: cardId,
        data: cardLocationData,
      }).unwrap();

      closeModal();
      toast.success(t("cards.locationUpdatedSuccessfully"));
    } catch (error) {
      handleApiFormError<SetCardLocationFormData>(error, setError);
    }
  };

  return (
    <FormContainer title={t("locations.setLocation")} isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <LocationAutocomplete
          control={control}
          name="locationId"
          initialLocation={location}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>{t("common.set")}</Button>
        </div>
      </form>
    </FormContainer>
  );
};

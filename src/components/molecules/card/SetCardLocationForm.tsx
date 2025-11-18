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

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SetCardLocationFormData>({
    resolver: zodResolver(setCardLocationSchema),
    defaultValues: { locationId: location?.id },
  });

  const onSubmit = async (cardLocationData: SetCardLocationFormData) => {
    console.log(cardLocationData);
    // const nothingChanged = isNothingChanged({ location.id }, cardLocationData);

    // if (nothingChanged) {
    //   closeModal();
    //   return;
    // }

    try {
      const { data } = await setCardLocation({
        id: cardId,
        locationId: cardLocationData.locationId,
      }).unwrap();
      console.log(data);
      closeModal();
      toast.success("Card Location updated successfully!");
    } catch (error) {
      handleApiFormError<SetCardLocationFormData>(error, setError);
    }
  };

  return (
    <FormContainer title="Set Card Location" isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <LocationAutocomplete
          error={errors.locationId}
          {...register("locationId", { valueAsNumber: true })}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>Set</Button>
        </div>
      </form>
    </FormContainer>
  );
};

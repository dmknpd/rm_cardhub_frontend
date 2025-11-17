import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../../utils/handleApiFormError";
import type { Location } from "../../../../types/card/card.type";
import { isNothingChanged } from "../../../../utils/isNothingChanged";
import {
  locationSchema,
  type LocationFormData,
} from "../../../../services/validation/card/location/location.schema";
import { useUpdateLocationMutation } from "../../../../services/api/card/location/location.api";
import { LocationForm } from "./LocationForm";
import type { CloseModalProp } from "../../Modal";

interface EditLocationFormProps extends CloseModalProp {
  location: Location;
}

export const EditLocationForm = ({
  location,
  closeModal,
}: EditLocationFormProps) => {
  const [updateEpisode, { isLoading }] = useUpdateLocationMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LocationFormData>({
    resolver: zodResolver(locationSchema),
    defaultValues: {
      name: location.name,
      type: location.type,
      dimension: location.dimension,
    },
  });

  const onSubmit = async (editLocationData: LocationFormData) => {
    const nothingChanged = isNothingChanged(location, editLocationData);

    if (nothingChanged) {
      closeModal();
      return;
    }

    try {
      const { data } = await updateEpisode({
        id: location.id,
        data: editLocationData,
      }).unwrap();

      if (data) {
        closeModal();
        toast.success(`Location "${data.name}" updated successfully!`);
      }
    } catch (error) {
      handleApiFormError(error, setError);
    }
  };

  return (
    <LocationForm
      register={register}
      errors={errors}
      isLoading={isLoading}
      title="Edit Location"
      buttonText="Edit"
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

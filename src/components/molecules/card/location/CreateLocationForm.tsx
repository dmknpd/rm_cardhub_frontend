import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../../utils/handleApiFormError";
import { LocationForm } from "./LocationForm";
import { useCreateLocationMutation } from "../../../../services/api/card/location/location.api";
import {
  locationSchema,
  type LocationFormData,
} from "../../../../services/validation/card/location/location.schema";
import type { CloseModalProp } from "../../Modal";

export const CreateLocationForm = ({ closeModal }: CloseModalProp) => {
  const [createLocation, { isLoading }] = useCreateLocationMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LocationFormData>({
    resolver: zodResolver(locationSchema),
  });

  const onSubmit = async (createLocationData: LocationFormData) => {
    try {
      const { data } = await createLocation(createLocationData).unwrap();

      if (data) {
        closeModal();
        toast.success(`Location "${data.name}" created successfully!`);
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
      title="Create New Location"
      buttonText="Create"
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import toast from "react-hot-toast";
import type { Location } from "../../../../types/card/card.type";
import {
  editLocationSchema,
  type EditLocationFormData,
} from "../../../../services/validation/card/location/edit-location.schema";
import { useUpdateLocationMutation } from "../../../../services/api/card/location/location.api";
import { isNothingChanged } from "../../../../utils/isNothingChanged";
import { handleApiFormError } from "../../../../utils/handleApiFormError";
import { FormContainer } from "../../FormContainer";
import { FormField } from "../../FormField";
import { Button } from "../../../atoms/Button";
import { ErrorMessage } from "../../../atoms/ErrorMessage";

interface EditLocationFormProps {
  location: Location;
  closeModal: () => void;
}

export const EditLocationForm = ({
  location,
  closeModal,
}: EditLocationFormProps) => {
  const [updateLocation, { isLoading }] = useUpdateLocationMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<EditLocationFormData>({
    resolver: zodResolver(editLocationSchema),
    defaultValues: {
      name: location.name,
      type: location.type,
      dimension: location.dimension,
    },
  });

  const onSubmit = async (editLocationData: EditLocationFormData) => {
    const nothingChanged = isNothingChanged(location, editLocationData, [
      "name",
      "type",
      "dimension",
    ]);

    if (nothingChanged) {
      closeModal();
      return;
    }

    try {
      await updateLocation({
        id: location.id,
        data: editLocationData,
      }).unwrap();

      closeModal();
      toast.success(`Location "${location.name}" updated successfully!`);
    } catch (error) {
      handleApiFormError<EditLocationFormData>(error, setError);
    }
  };

  return (
    <FormContainer title="Edit Location" isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          label="Name"
          type="text"
          error={errors.name}
          {...register("name")}
        />

        <FormField
          label="Type"
          type="text"
          error={errors.type}
          {...register("type")}
        />

        <FormField
          label="Dimension"
          type="text"
          error={errors.dimension}
          {...register("dimension")}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>Edit</Button>
        </div>
      </form>
    </FormContainer>
  );
};

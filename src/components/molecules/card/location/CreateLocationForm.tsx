import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import toast from "react-hot-toast";
import { useCreateLocationMutation } from "../../../../services/api/card/location/location.api";
import {
  createLocationSchema,
  type CreateLocationFormData,
} from "../../../../services/validation/card/location/create-location.schema";
import { handleApiFormError } from "../../../../utils/handleApiFormError";
import { FormContainer } from "../../FormContainer";
import { FormField } from "../../FormField";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { Button } from "../../../atoms/Button";

interface CreateLocationFormProps {
  closeModal: () => void;
}

export const CreateLocationForm = ({ closeModal }: CreateLocationFormProps) => {
  const [createLocation, { isLoading }] = useCreateLocationMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<CreateLocationFormData>({
    resolver: zodResolver(createLocationSchema),
  });

  const onSubmit = async (createLocationData: CreateLocationFormData) => {
    console.log(createLocationData);
    try {
      await createLocation(createLocationData).unwrap();

      closeModal();
      toast.success("Location created successfully!");
    } catch (error) {
      handleApiFormError<CreateLocationFormData>(error, setError);
    }
  };

  return (
    <FormContainer title="Create New Location" isLoading={isLoading}>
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
          <Button disabled={isLoading}>Create</Button>
        </div>
      </form>
    </FormContainer>
  );
};

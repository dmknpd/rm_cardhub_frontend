import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "../FormField";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { Button } from "../../atoms/Button";
import { useSetUserRatingMutation } from "../../../services/api/user/user.api";
import { FormContainer } from "../FormContainer";
import {
  setUserRatingSchema,
  type SetUserRatingFormData,
} from "../../../services/validation/user/set-user-rating,schema";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import toast from "react-hot-toast";
import { isNothingChanged } from "../../../utils/isNothingChanged";
import type { CloseModalProp } from "../Modal";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface SetUserRatingFormProps extends CloseModalProp {
  userId: number;
  rating: number;
}

export const SetUserRatingForm = ({
  userId,
  rating,
  closeModal,
}: SetUserRatingFormProps) => {
  const { t } = useI18n();

  const [setUserRating, { isLoading }] = useSetUserRatingMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SetUserRatingFormData>({
    resolver: zodResolver(setUserRatingSchema),
    defaultValues: {
      rating: rating,
    },
  });

  const onSubmit = async (ratingData: SetUserRatingFormData) => {
    const nothingChanged = isNothingChanged({ rating }, ratingData);

    if (nothingChanged) {
      closeModal();
      return;
    }

    try {
      await setUserRating({
        id: userId,
        data: ratingData,
      }).unwrap();

      closeModal();
      toast.success(t("users.ratingUpdatedSuccessfully"));
    } catch (error) {
      handleApiFormError<SetUserRatingFormData>(error, setError);
    }
  };

  return (
    <FormContainer title={t("users.setRating")} isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          label={t("users.form.rating")}
          type="number"
          error={errors.rating}
          {...register("rating", { valueAsNumber: true })}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>{t("common.set")}</Button>
        </div>
      </form>
    </FormContainer>
  );
};

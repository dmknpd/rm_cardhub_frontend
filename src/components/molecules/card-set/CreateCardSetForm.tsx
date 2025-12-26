import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { useNavigate } from "react-router-dom";
import {
  cardSetSchema,
  type CardSetFormData,
} from "../../../services/validation/card-set/card-set.schema";
import { useCreateCardSetMutation } from "../../../services/api/card-set/card-set.api";
import { CardSetForm } from "./CardSetForm";
import { useI18n } from "../../../hooks/i18n/useI18n";

export const CreateCardSetForm = () => {
  const { t } = useI18n();

  const [createCardSet, { isLoading }] = useCreateCardSetMutation();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<CardSetFormData>({
    resolver: zodResolver(cardSetSchema),
  });
  const navigate = useNavigate();

  const onSubmit = async (createCardSetData: CardSetFormData) => {
    try {
      const { data } = await createCardSet(createCardSetData).unwrap();

      if (data) {
        navigate(`/card-sets/${data.id}`);

        toast.success(t("cardSet.createdSuccessfully", { name: data.name }));
      }
    } catch (error) {
      handleApiFormError(error, setError);
    }
  };

  return (
    <CardSetForm
      register={register}
      control={control}
      errors={errors}
      isLoading={isLoading}
      title={t("cardSets.createCardSet")}
      buttonText={t("common.create")}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
};

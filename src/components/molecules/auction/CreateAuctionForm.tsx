import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import type { CloseModalProp } from "../Modal";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { Button } from "../../atoms/Button";
import { useCreateAuctionMutation } from "../../../services/api/auction/auction.api";
import {
  auctionSchema,
  type AuctionFormData,
} from "../../../services/validation/auction/auction.schema";
import { AuctionCardAutocomplete } from "./AuctionCardAutocomplete";
import { FormField } from "../FormField";
import { useI18n } from "../../../hooks/i18n/useI18n";

export const CreateAuctionForm = ({ closeModal }: CloseModalProp) => {
  const { t } = useI18n();

  const [createAuction, { isLoading }] = useCreateAuctionMutation();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<AuctionFormData>({
    resolver: zodResolver(auctionSchema),
    defaultValues: {
      start_price: 10,
      min_bid_step: 10,
      min_duration_seconds: 60,
    },
  });

  const onSubmit = async (createAuctionData: AuctionFormData) => {
    try {
      const { data } = await createAuction(createAuctionData).unwrap();

      if (data) {
        closeModal();
        toast.success(t("auctions.createdSuccessfully"));
      }
    } catch (error) {
      handleApiFormError(error, setError);
    }
  };

  return (
    <FormContainer title={t("auctions.createAuction")} isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          label={t("auctions.form.startPrice")}
          type="number"
          error={errors.start_price}
          {...register("start_price", {
            valueAsNumber: true,
          })}
        />

        <FormField
          label={t("auctions.form.minBidStep")}
          type="number"
          error={errors.min_bid_step}
          {...register("min_bid_step", {
            valueAsNumber: true,
          })}
        />

        <FormField
          label={t("auctions.form.maxBid")}
          type="number"
          error={errors.max_bid}
          {...register("max_bid", {
            setValueAs: (v) => (v === "" ? undefined : Number(v)),
          })}
        />

        <FormField
          label={t("auctions.form.minDuration")}
          type="number"
          error={errors.min_duration_seconds}
          {...register("min_duration_seconds", {
            valueAsNumber: true,
          })}
        />

        <FormField
          label={t("auctions.form.extension")}
          type="number"
          error={errors.extension_seconds}
          {...register("extension_seconds", {
            setValueAs: (v) => (v === "" ? undefined : Number(v)),
          })}
        />

        <AuctionCardAutocomplete control={control} name="userCardId" />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>{t("common.create")}</Button>
        </div>
      </form>
    </FormContainer>
  );
};

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { handleApiFormError } from "../../../../utils/handleApiFormError";
import type { CloseModalProp } from "../../Modal";
import { FormContainer } from "../../FormContainer";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { Button } from "../../../atoms/Button";
import { useCreateBidMutation } from "../../../../services/api/auction/auction.api";
import { FormField } from "../../FormField";
import type {
  AuctionFullInfo,
  Bid,
} from "../../../../types/auctions/auction.type";
import {
  bidSchema,
  type BidFormData,
} from "../../../../services/validation/auction/bid/bid.schema";

interface CreateBidFormProps extends CloseModalProp {
  auction: AuctionFullInfo;
  maxBid: Bid | null;
}

export const CreateBidForm = ({
  auction,
  maxBid,
  closeModal,
}: CreateBidFormProps) => {
  const [createBid, { isLoading }] = useCreateBidMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<BidFormData>({
    resolver: zodResolver(bidSchema),
    defaultValues: {
      amount: maxBid
        ? maxBid.amount + auction.min_bid_step
        : auction.start_price + auction.min_bid_step,
    },
  });

  const onSubmit = async (createBidData: BidFormData) => {
    try {
      const { data } = await createBid({
        id: auction.id,
        data: createBidData,
      }).unwrap();

      if (data) {
        closeModal();
        toast.success(`Bid created successfully!`);
      }
    } catch (error) {
      handleApiFormError(error, setError);
    }
  };

  return (
    <FormContainer title="Make Bid" isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          label="Amount (cp)"
          type="number"
          error={errors.amount}
          {...register("amount", {
            valueAsNumber: true,
          })}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <div>
          <Button disabled={isLoading}>Make Bid</Button>
        </div>
      </form>
    </FormContainer>
  );
};

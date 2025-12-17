import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleApiFormError } from "../../../utils/handleApiFormError";
import { useNavigate } from "react-router-dom";
import { FormContainer } from "../FormContainer";
import { FormField } from "../FormField";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { Button } from "../../atoms/Button";
import {
  paymentSchema,
  type PaymentFormData,
} from "../../../services/validation/payment/payment.schema";
import { useCreateStripePaymentMutation } from "../../../services/api/payment/payment.api";

export const PaymentForm = () => {
  const [createStripePayment, { isLoading }] = useCreateStripePaymentMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
  });
  const navigate = useNavigate();

  const onSubmit = async (paymentData: PaymentFormData) => {
    try {
      const { data } = await createStripePayment(paymentData).unwrap();

      // TODO
    } catch (error) {
      handleApiFormError(error, setError);
    }
  };

  return (
    <FormContainer title="Get CP" isLoading={isLoading}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          label="Name"
          type="number"
          error={errors.quantity}
          {...register("quantity")}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <Button disabled={isLoading}>Get CP</Button>
      </form>
    </FormContainer>
  );
};

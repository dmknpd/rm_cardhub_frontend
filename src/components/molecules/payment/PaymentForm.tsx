import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleApiFormError } from "../../../utils/handleApiFormError";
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

  const onSubmit = async (paymentData: PaymentFormData) => {
    try {
      const { data } = await createStripePayment(paymentData).unwrap();

      if (data) {
        window.location.href = data.checkoutUrl;
      }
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
          {...register("quantity", {
            valueAsNumber: true,
          })}
        />

        {errors.root && <ErrorMessage message={errors.root.message} />}

        <Button disabled={isLoading}>Get CP</Button>
      </form>
    </FormContainer>
  );
};

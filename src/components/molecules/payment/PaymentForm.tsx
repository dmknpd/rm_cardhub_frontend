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
import { PaymentMethodTabs } from "./PaymentMethodTabs";
import { useState } from "react";
import type { PaymentMethodType } from "../../../types/payment/payment.type";

export const PaymentForm = () => {
  const [method, setMethod] = useState<PaymentMethodType>("stripe");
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
      <div className="flex flex-col gap-6">
        <div className="w-1/2 mx-auto">
          <PaymentMethodTabs method={method} setMethod={setMethod} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            label="CP quantity"
            type="number"
            error={errors.quantity}
            {...register("quantity", {
              valueAsNumber: true,
            })}
          />

          {errors.root && <ErrorMessage message={errors.root.message} />}

          <Button disabled={isLoading}>Get CP</Button>
        </form>
      </div>
    </FormContainer>
  );
};

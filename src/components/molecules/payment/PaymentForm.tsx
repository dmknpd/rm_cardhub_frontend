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
import {
  useCreatePaypalPaymentMutation,
  useCreateStripePaymentMutation,
} from "../../../services/api/payment/payment.api";
import { PaymentMethodTabs } from "./PaymentMethodTabs";
import { useState } from "react";
import type { PaymentMethodType } from "../../../types/payment/payment.type";

const CP_RATE = 10;

export const PaymentForm = () => {
  const [method, setMethod] = useState<PaymentMethodType>("stripe");
  const [createStripePayment, { isLoading: isStripeLoading }] =
    useCreateStripePaymentMutation();
  const [createPaypalPayment, { isLoading: isPaypalLoading }] =
    useCreatePaypalPaymentMutation();

  const isLoading = isStripeLoading || isPaypalLoading;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setError,
  } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      quantity: 100,
    },
  });

  const onSubmit = async (paymentData: PaymentFormData) => {
    try {
      let data;
      if (method === "stripe") {
        ({ data } = await createStripePayment(paymentData).unwrap());
      } else if (method === "paypal") {
        ({ data } = await createPaypalPayment(paymentData).unwrap());
      }

      if (data) {
        window.location.href = data.checkoutUrl;
      }
    } catch (error) {
      handleApiFormError(error, setError);
    }
  };

  const quantity = watch("quantity");
  const totalPrice =
    quantity && quantity > 0 ? (quantity / CP_RATE).toFixed(2) : "0.00";

  return (
    <FormContainer title="Get CP" isLoading={isLoading}>
      <div className="flex flex-col gap-8">
        <div className="w-1/2 mx-auto">
          <PaymentMethodTabs method={method} setMethod={setMethod} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            label="CP quantity (1$ = 10CP)"
            type="number"
            error={errors.quantity}
            {...register("quantity", {
              valueAsNumber: true,
            })}
          />

          {errors.root && <ErrorMessage message={errors.root.message} />}

          {quantity > 0 && (
            <div className="text-center text-sm text-white/70">
              You will pay:
              <span className="ml-1 text-white font-semibold">
                ${totalPrice}
              </span>
              <span className="ml-2 text-white/50">({quantity} CP)</span>
            </div>
          )}

          <Button disabled={isLoading}>Get CP</Button>
        </form>
      </div>
    </FormContainer>
  );
};

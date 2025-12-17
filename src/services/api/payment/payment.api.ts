import { baseApi } from "../api";
import type { ApiResponse } from "../../../types/ApiResponse.type";
import type { Payment } from "../../../types/payment/payment.type";
import type { PaymentFormData } from "../../validation/payment/payment.schema";

const paymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPaymentByReference: builder.query<ApiResponse<Payment>, string>({
      query: (reference) => ({
        url: `/payments/${reference}`,
        method: "GET",
      }),
      providesTags: ["Payment"],
    }),
    createStripePayment: builder.mutation<
      ApiResponse<Payment>,
      PaymentFormData
    >({
      query: (data) => ({
        url: "/payments/stripe",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Payment"],
    }),
    createPaypalPayment: builder.mutation<
      ApiResponse<Payment>,
      PaymentFormData
    >({
      query: (data) => ({
        url: "/payments/paypal",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Payment"],
    }),
  }),
});

export const {
  useGetPaymentByReferenceQuery,
  useCreateStripePaymentMutation,
  useCreatePaypalPaymentMutation,
} = paymentApi;

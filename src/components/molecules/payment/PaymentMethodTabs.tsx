import clsx from "clsx";
import { StripeIcon } from "../../atoms/payment/StripeIcon";
import { PaypalIcon } from "../../atoms/payment/PaypalIcon";
import type { PaymentMethodType } from "../../../types/payment/payment.type";

interface PaymentMethodTabsProps {
  method: PaymentMethodType;
  setMethod: (method: PaymentMethodType) => void;
  className?: string;
}

export const PaymentMethodTabs = ({
  method,
  setMethod,
  className,
}: PaymentMethodTabsProps) => {
  return (
    <div
      className={clsx("grid grid-cols-2 gap-4 place-items-center", className)}
    >
      <button
        onClick={() => setMethod("stripe")}
        className={clsx(
          "w-full border-2 rounded-sm flex justify-center cursor-pointer",
          method === "stripe" ? "border-accent" : "border-white/20"
        )}
      >
        <StripeIcon size={60} />
      </button>
      <button
        onClick={() => setMethod("paypal")}
        className={clsx(
          "w-full border-2 rounded-sm flex justify-center cursor-pointer",
          method === "paypal" ? "border-accent" : "border-white/20"
        )}
      >
        <PaypalIcon size={60} />
      </button>
    </div>
  );
};

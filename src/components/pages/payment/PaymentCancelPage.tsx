import { XMarkIcon } from "@heroicons/react/24/outline";
import { Layout } from "../../templates/Layout";

export const PaymentCancelPage = () => {
  return (
    <Layout center>
      <div className="flex flex-col gap-4 items-center">
        <div className="mx-auto w-40 h-40 relative">
          <div className="relative flex items-center justify-center w-full h-full rounded-full bg-red-500/70 shadow-2xl">
            <XMarkIcon className="h-24 w-24 text-white" />
          </div>
        </div>

        <div className="flex flex-col gap-2 items-center">
          <h2 className="text-4xl">Payment canceled</h2>
          <p className="text-lg">You were not charged</p>
        </div>
      </div>
    </Layout>
  );
};

import { useSearchParams } from "react-router-dom";
import { Layout } from "../../templates/Layout";
import { useGetPaymentByReferenceQuery } from "../../../services/api/payment/payment.api";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Loader } from "../../atoms/Loader";
import { CheckIcon } from "@heroicons/react/24/outline";
import { useI18n } from "../../../hooks/i18n/useI18n";

export const PaymentSuccessPage = () => {
  const { t } = useI18n();

  const [params] = useSearchParams();
  const sessionId = params.get("session_id");

  const { data, isError, isLoading } = useGetPaymentByReferenceQuery(
    sessionId!,
    {
      pollingInterval: 4000,
      skip: !sessionId,
    }
  );

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("transactions.payment")} />;
  }

  const payment = data.data;
  const status = payment.status;

  return (
    <Layout center>
      <div className="flex flex-col gap-6">
        {status === "pending" ? (
          <Loader className="shrink" />
        ) : (
          <div className="mx-auto w-40 h-40 relative">
            <div className="absolute inset-0 rounded-full bg-green-500 opacity-75 animate-ping-slow" />

            <div className="relative flex items-center justify-center w-full h-full rounded-full bg-green-500 shadow-2xl animate-success-circle">
              <CheckIcon className="h-24 w-24 text-white animate-success-check" />
            </div>
          </div>
        )}
        <h2 className="text-4xl">
          {t("transactions.payment")} {t(`transactions.status.${status}`)}
        </h2>
      </div>
    </Layout>
  );
};

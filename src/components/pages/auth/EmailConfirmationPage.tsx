import { useSearchParams } from "react-router-dom";
import { Layout } from "../../templates/Layout";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { useConfirmEmailQuery } from "../../../services/api/auth/auth.api";

export const EmailConfirmationPage = () => {
  const { t } = useI18n();

  const [params] = useSearchParams();
  const token = params.get("token");

  const { data, isError, isLoading, error } = useConfirmEmailQuery(token!, {
    skip: !token,
  });

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data) {
    if (error && "data" in error && error.data) {
      const serverMessage = (error.data as { message: string }).message;
      return (
        <Layout center>
          <h2 className="text-4xl text-red-600">{serverMessage}</h2>
        </Layout>
      );
    }
    return <NotFoundPage entity={t("common.token")} />;
  }

  const message = data.message;

  return (
    <Layout center>
      <h2 className="text-4xl">{message}</h2>
    </Layout>
  );
};

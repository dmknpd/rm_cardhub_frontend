import { useSearchParams } from "react-router-dom";
import { Layout } from "../../templates/Layout";

export const PaymentSuccessPage = () => {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");

  return <Layout>PAYMENT SUCCESS</Layout>;
};

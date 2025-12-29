import { useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { useGetMyTransactionsPaginatedQuery } from "../../../services/api/payment/transaction.api";
import { TransactionTable } from "../../organisms/payment/TransactionTable";
import { useI18n } from "../../../hooks/i18n/useI18n";

export const UserTransactionTablePage = () => {
  const { t } = useI18n();

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetMyTransactionsPaginatedQuery({
    page,
    limit,
  });

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("transactions.title")} />;
  }

  const transactions = data.data;
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title={t("transactions.myTransactions")}></SectionHeader>
      <TransactionTable
        transactions={transactions}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </Layout>
  );
};

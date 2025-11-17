import { useState } from "react";
import { useAuth } from "../../../hooks/auth/useAuth";
import { useGetUsersPaginatedQuery } from "../../../services/api/user/user.api";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { UserTable } from "../../organisms/user/UserTable";

export const UserTablePage = () => {
  const { isAdmin } = useAuth();

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetUsersPaginatedQuery({
    page,
    limit,
  });

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity="User" />;
  }

  const users = data.data;
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title="All Users"></SectionHeader>
      <UserTable
        users={users}
        isAdmin={isAdmin}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </Layout>
  );
};

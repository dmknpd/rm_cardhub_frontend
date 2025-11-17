import { useState } from "react";
import { LoadingPage } from "../../../templates/LoadingPage";
import { NotFoundPage } from "../../../templates/NotFoundPage";
import { Layout } from "../../../templates/Layout";
import { SectionHeader } from "../../../atoms/SectionHeader";
import { useAuth } from "../../../../hooks/auth/useAuth";
import { useGetLocationsPaginatedQuery } from "../../../../services/api/card/location/location.api";
import { LocationTable } from "../../../organisms/card/location/LocationTable";
import { CreateLocationModal } from "../../../organisms/card/location/CreateLocationModal";

export const LocationTablePage = () => {
  const { isAdmin } = useAuth();

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetLocationsPaginatedQuery({
    page,
    limit,
  });

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity="Location" />;
  }

  const locations = data.data;
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title="All Locations">
        {isAdmin && <CreateLocationModal />}
      </SectionHeader>
      <LocationTable
        locations={locations}
        isAdmin={isAdmin}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </Layout>
  );
};

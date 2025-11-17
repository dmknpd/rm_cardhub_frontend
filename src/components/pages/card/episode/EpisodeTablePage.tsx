import { useState } from "react";
import { LoadingPage } from "../../../templates/LoadingPage";
import { NotFoundPage } from "../../../templates/NotFoundPage";
import { Layout } from "../../../templates/Layout";
import { SectionHeader } from "../../../atoms/SectionHeader";
import { useAuth } from "../../../../hooks/auth/useAuth";
import { useGetEpisodesPaginatedQuery } from "../../../../services/api/card/episode/episode.api";
import { EpisodeTable } from "../../../organisms/card/episode/EpisodeTable";
import { CreateEpisodeModal } from "../../../organisms/card/episode/CreateEpisodeModal";

export const EpisodeTablePage = () => {
  const { isAdmin } = useAuth();

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetEpisodesPaginatedQuery({
    page,
    limit,
  });

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity="Episode" />;
  }

  const episodes = data.data;
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title="All Episodes">
        {isAdmin && <CreateEpisodeModal />}
      </SectionHeader>
      <EpisodeTable
        episodes={episodes}
        isAdmin={isAdmin}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </Layout>
  );
};

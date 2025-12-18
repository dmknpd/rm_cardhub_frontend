import { useEffect, useState } from "react";
import { LoadingPage } from "../../../templates/LoadingPage";
import { NotFoundPage } from "../../../templates/NotFoundPage";
import { Layout } from "../../../templates/Layout";
import { SectionHeader } from "../../../atoms/SectionHeader";
import { useAuth } from "../../../../hooks/auth/useAuth";
import { useGetEpisodesPaginatedQuery } from "../../../../services/api/card/episode/episode.api";
import { EpisodeTable } from "../../../organisms/card/episode/EpisodeTable";
import { CreateEpisodeModal } from "../../../organisms/card/episode/CreateEpisodeModal";
import { SearchInput } from "../../../molecules/SearchInput";

export const EpisodeTablePage = () => {
  const { isAdmin } = useAuth();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetEpisodesPaginatedQuery({
    page,
    limit,
    search,
  });

  useEffect(() => {
    setPage(1);
  }, [search]);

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

      <div className="space-y-6">
        <div className="max-w-md">
          <SearchInput search={search} setSearch={setSearch} />
        </div>
        <EpisodeTable
          episodes={episodes}
          isAdmin={isAdmin}
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </Layout>
  );
};

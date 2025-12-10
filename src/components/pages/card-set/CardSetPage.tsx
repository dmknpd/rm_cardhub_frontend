import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { SectionHeader } from "../../atoms/SectionHeader";
import { Layout } from "../../templates/Layout";
import { CardList } from "../../organisms/card/CardList";

import { useParams } from "react-router-dom";
import { useGetCardSetByIdQuery } from "../../../services/api/card-set/card-set.api";

export const CardSetPage = () => {
  const { id } = useParams();

  const numId = Number(id);

  const isValidTargetId = numId && !isNaN(numId);

  const { data, isLoading, isError } = useGetCardSetByIdQuery(numId, {
    skip: !isValidTargetId,
  });

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity="User Cards" />;
  }

  const title = data.data.name;
  const cards = data.data.cards;

  return (
    <Layout>
      <SectionHeader title={`${title} Card Set`}></SectionHeader>
      {cards.length > 0 ? (
        <CardList cards={cards} />
      ) : (
        <div className="flex flex-col items-center justify-center flex-1">
          <h2 className="text-xl sm:text-2xl font-semibold text-center">
            Card Set do not have any cards yet.
          </h2>
        </div>
      )}
    </Layout>
  );
};

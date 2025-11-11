import { useGetCardsPaginatedQuery } from "../../../services/api/card/card.api";
import { Layout } from "../../templates/Layout";
import { CardListItem } from "./CardListItem";

export const CardList = () => {
  const { data, isLoading, isError } = useGetCardsPaginatedQuery({
    page: 1,
    limit: 20,
  });

  //TODO add error component
  if (isError || !data?.data)
    return (
      <Layout center>
        <h1 className="text-2xl font-semibold text-center">User not found</h1>
      </Layout>
    );

  const cards = data.data;

  return (
    <ul className="grid grid-cols-2 max-[480px]:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {cards.map((card) => (
        <CardListItem card={card} key={card.id} />
      ))}
    </ul>
  );
};

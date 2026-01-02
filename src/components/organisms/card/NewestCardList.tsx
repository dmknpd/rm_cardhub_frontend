import { CardList } from "./CardList";
import { useGetNewestCardsQuery } from "../../../services/api/card/card.api";
import { SectionHeader } from "../../atoms/SectionHeader";
import { Loader } from "../../atoms/Loader";

export const NewestCardList = () => {
  const { data, isLoading } = useGetNewestCardsQuery();

  const cards = data?.data || [];

  return (
    <div className="flex flex-col gap-4">
      <SectionHeader title="Newest Cards" />
      {isLoading ? <Loader /> : <CardList cards={cards} />}
    </div>
  );
};

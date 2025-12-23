import { CardList } from "./CardList";
import { useGetRandomCardsQuery } from "../../../services/api/card/card.api";
import { SectionHeader } from "../../atoms/SectionHeader";
import { Loader } from "../../atoms/Loader";

export const RandomCardList = () => {
  const { data, isLoading } = useGetRandomCardsQuery();

  const cards = data?.data || [];

  return (
    <div className="flex flex-col gap-4">
      <SectionHeader title="Random Cards" />
      {isLoading ? <Loader /> : <CardList cards={cards} />}
    </div>
  );
};

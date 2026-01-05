import { Layout } from "../templates/Layout";
import { RandomCardList } from "../organisms/card/RandomCardList";
import { RandomAuctionList } from "../organisms/auction/RandomAuctionList";
import { Welcome } from "../atoms/Welcome";
import { NewestCardList } from "../organisms/card/NewestCardList";

export const HomePage = () => {
  return (
    <Layout>
      <div className="space-y-14">
        <Welcome />
        <NewestCardList />
        <RandomCardList />
        <RandomAuctionList />
      </div>
    </Layout>
  );
};

import { Layout } from "../templates/Layout";
import { RandomCardList } from "../organisms/card/RandomCardList";
import { RandomAuctionList } from "../organisms/auction/RandomAuctionList";
import { Welcome } from "../atoms/Welcome";

export const HomePage = () => {
  return (
    <Layout>
      <div className="space-y-14">
        <Welcome />
        <RandomCardList />
        <RandomAuctionList />
      </div>
    </Layout>
  );
};

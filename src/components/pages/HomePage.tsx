import { Layout } from "../templates/Layout";
import { RandomCardList } from "../organisms/card/RandomCardList";
import { RandomAuctionList } from "../organisms/auction/RandomAuctionList";

export const HomePage = () => {
  return (
    <Layout>
      <div className="space-y-14">
        <RandomCardList />
        <RandomAuctionList />
      </div>
    </Layout>
  );
};

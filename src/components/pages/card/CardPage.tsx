import { useParams } from "react-router-dom";

import { Layout } from "../../templates/Layout";
import { useGetCardByIdQuery } from "../../../services/api/card/card.api";
import { useAuth } from "../../../hooks/auth/useAuth";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { LoadingPage } from "../../templates/LoadingPage";
import { CardItem } from "../../organisms/card/CardItem";
import { CardInfoBlock } from "../../organisms/card/CardInfoBlock";
import { TrackButton } from "../../molecules/card/TrackButton";

export const CardPage = () => {
  const { id } = useParams();
  const numId = Number(id);
  const { isAdmin } = useAuth();

  const { data, isError, isLoading } = useGetCardByIdQuery(numId);

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity="Card" />;
  }

  const card = data.data;

  return (
    <Layout>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div className="flex justify-center">
            <div className="max-w-sm h-fit md:sticky md:top-20 relative">
              <CardItem card={card} />
              <div className="absolute -top-3 -right-3 bg-gray-800 rounded-full">
                <TrackButton cardId={card.id} isTracked={card.isTracked} />
              </div>
            </div>
          </div>

          <CardInfoBlock card={card} isAdmin={isAdmin} />
        </div>
      </div>
    </Layout>
  );
};

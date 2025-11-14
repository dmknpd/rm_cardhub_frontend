import { useParams } from "react-router-dom";

import { Layout } from "../../templates/Layout";
import { useGetCardByIdQuery } from "../../../services/api/card/card.api";
import { useAuth } from "../../../hooks/auth/useAuth";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { LoadingPage } from "../../templates/LoadingPage";
import { CardItem } from "../../organisms/card/CardItem";
import { CardInfoBlock } from "../../organisms/card/CardInfoBlock";

export const CardPage = () => {
  const { id } = useParams();
  const numId = Number(id);
  const { role } = useAuth();
  const isAdmin = role === "admin";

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
            <div className="md:w-full max-w-sm h-fit md:sticky md:top-20">
              <CardItem card={card} />
            </div>
          </div>

          <CardInfoBlock card={card} isAdmin={isAdmin} />
        </div>
      </div>
    </Layout>
  );
};

//  <Layout>
//     <div className="container mx-auto px-4 py-8">
//       <div className="grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto">
//         <div className="flex justify-center">
//           <div className="w-full max-w-sm">
//             <CardItem card={card} />
//           </div>
//         </div>

//         <div className="space-y-6">
//           <CardInfo card={card} isAdmin={isAdmin} />
//           <LocationInfo location={location} />
//           <EpisodeInfo episodes={episodes} />
//         </div>
//       </div>
//     </div>
//   </Layout>

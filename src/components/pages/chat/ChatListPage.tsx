import { useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { AuctionList } from "../../organisms/auction/AuctionList";
import { useGetAuctionsPaginatedQuery } from "../../../services/api/auction/auction.api";
import { CreateAuctionModal } from "../../organisms/auction/CreateAuctionModal";
import { ChatList } from "../../organisms/chat/ChatList";

export const ChatListPage = () => {
  // const [page, setPage] = useState(1);
  // const limit = 20;

  // const { data, isLoading, isError } = useGetAuctionsPaginatedQuery({
  //   page,
  //   limit,
  // });

  // if (isLoading) {
  //   return <LoadingPage />;
  // }

  // if (isError || !data?.data) {
  //   return <NotFoundPage entity="Cards" />;
  // }

  const chats = [
    {
      id: 1,
      users: [
        { id: 1, login: "alice" },
        { id: 2, login: "bob" },
      ],
      created_at: new Date("2025-12-10T10:00:00Z"),
    },
    {
      id: 2,
      users: [
        { id: 1, login: "alice" },
        { id: 4, login: "david" },
      ],
      created_at: new Date("2025-12-10T11:30:00Z"),
    },
    {
      id: 3,
      users: [
        { id: 1, login: "alice" },
        { id: 5, login: "eve" },
      ],
      created_at: new Date("2025-12-10T12:15:00Z"),
    },
    {
      id: 4,
      users: [
        { id: 1, login: "alice" },
        { id: 3, login: "charlie" },
      ],
      created_at: new Date("2025-12-10T13:45:00Z"),
    },
    {
      id: 5,
      users: [
        { id: 1, login: "alice" },
        { id: 5, login: "eve" },
      ],
      created_at: new Date("2025-12-10T14:20:00Z"),
    },
    {
      id: 6,
      users: [
        { id: 1, login: "alice" },
        { id: 7, login: "rubick" },
      ],
      created_at: new Date("2025-12-10T14:20:00Z"),
    },
    {
      id: 7,
      users: [
        { id: 1, login: "alice" },
        { id: 8, login: "solo" },
      ],
      created_at: new Date("2025-12-10T14:20:00Z"),
    },
  ];

  return (
    <Layout>
      <SectionHeader title="Chats"></SectionHeader>
      <div className="flex gap-8 max-h-[calc(100vh-200px)]">
        <ChatList chats={chats} />

        <div className="bg-gray-700 flex-1">chat</div>
      </div>
    </Layout>
  );
};

import { useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { AuctionList } from "../../organisms/auction/AuctionList";
import { useGetAuctionsPaginatedQuery } from "../../../services/api/auction/auction.api";
import { CreateAuctionModal } from "../../organisms/auction/CreateAuctionModal";
import { ChatList } from "../../organisms/chat/ChatList";
import { ChatWindow } from "../../organisms/chat/ChatWindow";

export const ChatPage = () => {
  const [chatId, setChatId] = useState<number | null>(null);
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
      messages: [
        {
          id: 1,
          content: "Hi Bob!",
          sender: { id: 1, login: "alice" },
          created_at: new Date("2025-12-10T10:00:10Z"),
        },
        {
          id: 2,
          content: "Hello Alice, how’s your day?",
          sender: { id: 2, login: "bob" },
          created_at: new Date("2025-12-10T10:01:00Z"),
        },
      ],
      created_at: new Date("2025-12-10T10:00:00Z"),
    },

    {
      id: 2,
      users: [
        { id: 1, login: "alice" },
        { id: 4, login: "david" },
      ],
      messages: [
        {
          id: 1,
          content: "Hey David, are you joining the event today?",
          sender: { id: 1, login: "alice" },
          created_at: new Date("2025-12-10T11:30:20Z"),
        },
        {
          id: 2,
          content: "Yes, I’ll be there in 10 minutes.",
          sender: { id: 4, login: "david" },
          created_at: new Date("2025-12-10T11:31:00Z"),
        },
      ],
      created_at: new Date("2025-12-10T11:30:00Z"),
    },

    {
      id: 3,
      users: [
        { id: 1, login: "alice" },
        { id: 5, login: "eve" },
      ],
      messages: [
        {
          id: 1,
          content: "Eve, did you finish the report?",
          sender: { id: 1, login: "alice" },
          created_at: new Date("2025-12-10T12:15:15Z"),
        },
        {
          id: 2,
          content: "Almost! I’ll send it soon.",
          sender: { id: 5, login: "eve" },
          created_at: new Date("2025-12-10T12:16:00Z"),
        },
      ],
      created_at: new Date("2025-12-10T12:15:00Z"),
    },

    {
      id: 4,
      users: [
        { id: 1, login: "alice" },
        { id: 3, login: "charlie" },
      ],
      messages: [
        {
          id: 1,
          content: "Charlie, free for a quick call?",
          sender: { id: 1, login: "alice" },
          created_at: new Date("2025-12-10T13:45:20Z"),
        },
        {
          id: 2,
          content: "Sure, give me 2 minutes.",
          sender: { id: 3, login: "charlie" },
          created_at: new Date("2025-12-10T13:46:00Z"),
        },
      ],
      created_at: new Date("2025-12-10T13:45:00Z"),
    },

    {
      id: 5,
      users: [
        { id: 1, login: "alice" },
        { id: 5, login: "eve" },
      ],
      messages: [
        {
          id: 1,
          content: "Eve, are you coming tomorrow?",
          sender: { id: 1, login: "alice" },
          created_at: new Date("2025-12-10T14:20:30Z"),
        },
        {
          id: 2,
          content: "Yes, I’ll be there early.",
          sender: { id: 5, login: "eve" },
          created_at: new Date("2025-12-10T14:21:00Z"),
        },
      ],
      created_at: new Date("2025-12-10T14:20:00Z"),
    },

    {
      id: 6,
      users: [
        { id: 1, login: "alice" },
        { id: 7, login: "rubick" },
      ],
      messages: [
        {
          id: 1,
          content: "Rubick, did you push the update?",
          sender: { id: 1, login: "alice" },
          created_at: new Date("2025-12-10T14:20:35Z"),
        },
        {
          id: 2,
          content: "Not yet, working on it.",
          sender: { id: 7, login: "rubick" },
          created_at: new Date("2025-12-10T14:21:10Z"),
        },
      ],
      created_at: new Date("2025-12-10T14:20:00Z"),
    },

    {
      id: 7,
      users: [
        { id: 1, login: "alice" },
        { id: 8, login: "solo" },
      ],
      messages: [
        {
          id: 1,
          content: "Hello, how are you?",
          sender: { id: 8, login: "solo" },
          created_at: new Date("2025-12-10T14:20:00Z"),
        },
        {
          id: 2,
          content: "I’m good! What about you?",
          sender: { id: 1, login: "alice" },
          created_at: new Date("2025-12-10T14:20:30Z"),
        },
      ],
      created_at: new Date("2025-12-10T14:20:00Z"),
    },
  ];

  const chat = chats.find((chat) => chat.id === chatId) || null;

  return (
    <Layout>
      <SectionHeader title="Chats"></SectionHeader>
      <div className="flex gap-8 h-[calc(100vh-200px)]">
        <ChatList chats={chats} setChatId={setChatId} />

        <ChatWindow chat={chat} />
      </div>
    </Layout>
  );
};

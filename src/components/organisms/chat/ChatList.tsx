import { useGetAllUserChatsQuery } from "../../../services/api/chat/chat.api";
import { Loader } from "../../atoms/Loader";
import { ChatListItem } from "./ChatListItem";
import { CreateChatModal } from "./CreateChatModal";

interface ChatListProps {
  setChatId: (value: number) => void;
}

export const ChatList = ({ setChatId }: ChatListProps) => {
  const { data, isLoading, isError } = useGetAllUserChatsQuery(undefined, {
    skip: false,
    refetchOnMountOrArgChange: false,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 w-64 bg-gray-800">
        <Loader />
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="flex flex-col items-center justify-center font-semibold gap-4 w-64 bg-gray-800">
        Chats not found
      </div>
    );
  }

  const chats = data.data;

  return (
    <ul className="flex flex-col gap-4 overflow-y-auto overflow-x-hidden">
      {chats.map((chat) => (
        <ChatListItem chat={chat} key={chat.id} setChatId={setChatId} />
      ))}
      <li>
        <CreateChatModal />
      </li>
    </ul>
  );
};

import { chatApi } from "./chat.api";
import type { Message } from "../../../types/chat/chat.type";
import type { AppDispatch } from "../../../store/store";

export const updateChatLastMessage = (
  dispatch: AppDispatch,
  chatId: number,
  message: Message
) => {
  dispatch(
    chatApi.util.updateQueryData("getAllUserChats", undefined, (draft) => {
      if (draft?.data) {
        const chat = draft.data.find((c) => c.id === chatId);
        if (chat) {
          chat.messages = [...(chat.messages || []), message];
        }
      }
    })
  );
};

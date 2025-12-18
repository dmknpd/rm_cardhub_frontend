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

export const removeChatMessageAndUpdateLast = (
  dispatch: AppDispatch,
  chatId: number,
  messageId: number
) => {
  dispatch(
    chatApi.util.updateQueryData("getAllUserChats", undefined, (draft) => {
      if (!draft?.data) return;

      const chat = draft.data.find((c) => c.id === chatId);
      if (!chat || !chat.messages?.length) return;

      chat.messages = chat.messages.filter((m) => m.id !== messageId);
    })
  );
};

export const updateChatMessageAndLast = (
  dispatch: AppDispatch,
  chatId: number,
  updatedMessage: Message
) => {
  dispatch(
    chatApi.util.updateQueryData("getAllUserChats", undefined, (draft) => {
      if (!draft?.data) return;

      const chat = draft.data.find((c) => c.id === chatId);
      if (!chat?.messages) return;

      const index = chat.messages.findIndex((m) => m.id === updatedMessage.id);
      if (index === -1) return;

      chat.messages[index] = updatedMessage;
    })
  );
};

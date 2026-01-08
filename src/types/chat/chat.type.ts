export interface Chat {
  id: number;
  users: Sender[];
  messages: Message[];
  created_at: Date;
  hasMore?: boolean;
  total?: number;
}

export interface Message {
  id: number;
  content: string;
  isRead: boolean;
  sender: Sender;
  created_at: Date;
}

export interface Sender {
  id: number;
  login: string;
}

export interface NewMessage {
  chatId: number;
  message: Message;
}

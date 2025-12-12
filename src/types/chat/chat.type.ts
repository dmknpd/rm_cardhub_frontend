export interface Chat {
  id: number;
  users: Sender[];
  messages?: Message[];
  created_at: Date;
}

export interface Message {
  id: number;
  content: string;
  sender: Sender;
  created_at: Date;
}

export interface Sender {
  id: number;
  login: string;
}

export interface SocketChat {
  chatId: number;
  users: simplifiedUser[];
  hasMore: boolean;
  messages: Message[];
  total: number;
}

interface simplifiedUser {
  id: number;
  login: string;
}

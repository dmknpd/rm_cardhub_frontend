export interface Chat {
  id: number;
  users: Sender[];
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

export interface Chat {
  id: string;
  chatName: string;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
};
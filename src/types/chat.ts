export interface Chat {
  id: string;
  chatName: string;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isLoading?: boolean;
  temporary?: boolean; // Flag to identify temporary messages
  replaceTemporary?: boolean; // Flag to indicate if this message should replace a temporary one
};
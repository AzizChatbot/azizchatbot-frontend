import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Message } from "@/types/chat";

export const useChatMessages = (chatId?: string) => {
  const queryClient = useQueryClient();

  const fetchMessages = async (id: string): Promise<Message[]> => {
    // Special case for the "new" chat
    if (id === "new") {
      return [];
    }
    
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/chat/${id}/messages`,
      { withCredentials: true }
    );
    return response.data;
  };

  // Enable the query only if chatId is defined
  const query = useQuery({
    queryKey: ["chatMessages", chatId],
    queryFn: () => (chatId ? fetchMessages(chatId) : Promise.resolve([])),
    enabled: !!chatId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const addMessage = (newMessage: Message) => {
    if (!chatId) return;

    queryClient.setQueryData(
      ["chatMessages", chatId],
      (oldData: Message[] | undefined) => {
        if (!oldData) return [newMessage];
        
        if (newMessage.replaceTemporary) {
          // Replace the last temporary message with this new one
          const lastTempIndex = [...oldData]
            .reverse()
            .findIndex((m) => m.temporary);
          
          if (lastTempIndex >= 0) {
            const actualIndex = oldData.length - 1 - lastTempIndex;
            const updatedMessages = [...oldData];
            updatedMessages[actualIndex] = newMessage;
            return updatedMessages;
          }
        }

        // If no replacement needed or no temporary message found, just append
        return [...oldData, newMessage];
      }
    );
  };

  return {
    messages: query.data || [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    addMessage
  };
}; 
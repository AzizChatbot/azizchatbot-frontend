"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Message } from "@/types/chat";
import { SendHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ShineFormContainer } from "@/components/shine-form-container";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type ChatInputProps = {
  id?: string;
  addMessage?: (msg: Message) => void;
};

export default function ChatInput({ id, addMessage }: ChatInputProps) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [showRateLimitAlert, setShowRateLimitAlert] = useState(false);
  const queryClient = useQueryClient();

  const sendMessageMutation = useMutation({
    mutationFn: async (userMessage: string) => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/chat/${id}/messages`,
        { userMessage },
        { withCredentials: true }
      );
      return response.data;
    },
    onMutate: () => {
      // Add a temporary loading message immediately for existing chats
      if (addMessage) {
        addMessage({
          role: "assistant",
          content: "جاري المعالجة...",
          timestamp: new Date(),
          isLoading: true, 
          temporary: true // Add this flag to identify messages that should be replaced
        });
      }
    },
    onSuccess: (data) => {
      // For each chat, we need to update the chat context to remove the loading message
      // and replace it with the actual response
      if (addMessage) {
        // This will tell the parent component to replace the temporary message
        addMessage({
          role: "assistant",
          content: data.assistantMessage,
          timestamp: new Date(),
          replaceTemporary: true // Signal to replace the temporary message
        });
      }
    },
    onError: (error) => {
      if (axios.isAxiosError(error) && error.response?.status === 429) {
        setShowRateLimitAlert(true);
      }
    }
  });
  
// Mutation for creating new chat
const createChatMutation = useMutation({
  mutationFn: async (initialMessage: string) => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/chat`,
      { initialMessage },
      { withCredentials: true }
    );
    return response.data;
  },
  onSuccess: (data) => {
    if (addMessage) {
      // Get the current messages from the "new" chat that we want to transfer
      // These should include the user's message but exclude any loading messages
      const currentMessages = queryClient.getQueryData(["chatMessages", "new"]) as Message[] || [];
      const messagesWithoutLoading = currentMessages.filter(m => !m.isLoading);
      
      // Just store the user's message in the new chat cache
      // The [id] page component will fetch the full conversation including the assistant's response
      queryClient.setQueryData(
        ["chatMessages", data.chatId],
        messagesWithoutLoading
      );
      
      // Clear the "new" chat messages to reset the home page
      queryClient.setQueryData(["chatMessages", "new"], []);
    }
    
    // Redirect to the new chat page
    router.push(`/chat/${data.chatId}`);
  },
  onError: (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 429) {
      setShowRateLimitAlert(true);
    }
  }
});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (message.trim() === "") return;
    
    // Add user message to the UI immediately regardless of chat type
    if (addMessage) {
      const usrMsg: Message = {
        role: "user",
        content: message,
        timestamp: new Date(),
      };
      addMessage(usrMsg);
      
      // For new chats, also add a temporary "waiting" message
      if (!id) {
        addMessage({
          role: "assistant",
          content: "جاري المعالجة...",
          timestamp: new Date(),
          isLoading: true, // Show loading state
        });
      }
    }
    
    // Clear input field immediately for better UX
    const userMessage = message;
    setMessage("");
    
    // Execute the appropriate mutation based on whether this is a new or existing chat
    if (id) {
      sendMessageMutation.mutate(userMessage);
    } else {
      createChatMutation.mutate(userMessage);
    }
  };

  // Determine if we're in a loading state
  const isSending = sendMessageMutation.isPending || createChatMutation.isPending;

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="flex items-center justify-center gap-2 mx-auto w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl px-2"
      >
        <ShineFormContainer className="w-full p-0 border-none">
          <div className="relative w-full">
            <Input
              autoComplete="off"
              name="message"
              placeholder="إسألني..."
              className="h-12 w-full pl-16 focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-input"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <Button
              type="submit"
              className="absolute top-1/2 left-1 transform -translate-y-1/2 h-10 w-10"
              variant="secondary"
              disabled={isSending || message.trim() === ""}
            >
              <SendHorizontal className="rotate-180" />
            </Button>
          </div>
        </ShineFormContainer>
      </form>

      <p className="text-center text-xs text-muted-foreground mt-3 mb-1">
        عزيز ما زال تحت التطوير، قد تحتوي بعض الاجابات على اخطاء
      </p>

      <AlertDialog
        open={showRateLimitAlert}
        onOpenChange={setShowRateLimitAlert}
      >
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle className="md:text-right">انتهى الرصيد اليومي</AlertDialogTitle>
            <AlertDialogDescription className="md:text-right">
              لقد استنفذت رصيد المحادثات اليومي. يرجى المحاولة مرة أخرى غدًا.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>حسناً</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useJWTAuthContext } from "@/lib/Auth";
import { Message } from "@/types/Chat";
import { SendHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";

type ChatInputProps = {
  id?: string;
  addMessage?: (msg: Message) => void;
};

export default function ChatInput({ id, addMessage }: ChatInputProps) {
  const { apiClient } = useJWTAuthContext();
  const router = useRouter();
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    if (addMessage) {
      const usrMsg: Message = {
        role: "user",
        content: message,
        timestamp: new Date(),
      };
      addMessage(usrMsg);
    }

    setMessage("");

    try {
      if (id) {
        const msgReq = await apiClient().post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/chat/${id}/messages`,
          { userMessage: message }
        );

        if (msgReq.status !== 200) {
          throw new Error("An error occurred");
        }

        if (addMessage) {
          addMessage({
            role: "assistant",
            content: msgReq.data.assistantMessage,
            timestamp: new Date(),
          });
        }
      } else {
        const msgReq = await apiClient().post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/chat`,
          { initialMessage: message }
        );

        if (msgReq.status !== 201) {
          throw new Error("An error occurred");
        }

        router.push(`/chat/${msgReq.data.chatId}`);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center justify-center gap-2 mx-auto w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl"
    >
      <div className="relative w-full">
        <Input
          autoComplete="off"
          name="message"
          placeholder="إسألني..."
          className="h-12 w-full pl-16"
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
    </form>
  );
}
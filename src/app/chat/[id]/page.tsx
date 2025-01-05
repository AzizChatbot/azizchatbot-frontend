"use client";

import Markdown from "react-markdown";

import { useEffect, useState, use, useRef, ElementRef } from "react";

import { Message } from "@/types/chat";

import {
  ChatBubble,
  ChatBubbleAvatar,
  ChatBubbleMessage,
} from "@/components/ui/chat/chat-bubble";
import { ChatMessageList } from "@/components/ui/chat/chat-message-list";
import { ScrollArea } from "@/components/ui/scroll-area";

import AzizLogo from "@/../public/AzizLogo.png";

import ChatInput from "@/components/chat-input";

import axios from "axios";
import { useSession } from "@/hooks/use-session";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function ChatPage(props: PageProps) {
  const params = use(props.params);
  const { id } = params;
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<ElementRef<"div">>(null);
  const session = useSession();
  const user = session.data?.user;

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const msgReq = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/chat/${id}/messages`,
          { withCredentials: true }
        );

        if (msgReq.status !== 200) {
          setError("حصل خطأ ما");
          return;
        }

        setMessages(msgReq.data);
      } catch (error) {
        setError("حصل خطأ ما");
        console.error("An error occurred:", error);
      }
    };

    fetchMessages();
  }, [id]);

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-center">{error}</p>
      </div>
    );
  }

  const addMessage = (newMessage: Message) => {
    setMessages((prevMessages) => [...prevMessages, newMessage]);
  };

  return (
    <>
      <div className="flex-grow overflow-hidden">
        <ScrollArea className="h-full w-11/12 mx-auto md:w-3/4">
          <ChatMessageList>
            {messages.map((message, index) => (
              <ChatBubble
                key={index}
                variant={message.role == "user" ? "sent" : "received"}
              >
                <ChatBubbleAvatar
                  src={message.role == "user" ? "" : AzizLogo.src}
                  fallback={
                    message.role == "user" ? user?.name.charAt(0) : "🤖"
                  }
                />
                <ChatBubbleMessage className="text-right" dir="rtl">
                  <Markdown>{message.content}</Markdown>
                </ChatBubbleMessage>
              </ChatBubble>
            ))}
          </ChatMessageList>
          <div ref={scrollRef}></div>
        </ScrollArea>
      </div>
      <div className="flex-none py-1">
        <ChatInput id={error ? undefined : id} addMessage={addMessage} />
      </div>
    </>
  );
}

"use client";

import { useState } from "react";
import ChatInput from "@/components/chat-input";
import AzizLogo from "@/../public/AzizLogo.webp";
import Image from "next/image";
import { Message } from "@/types/chat";
import {
  ChatBubble,
  ChatBubbleAvatar,
  ChatBubbleMessage,
} from "@/components/ui/chat/chat-bubble";
import { ChatMessageList } from "@/components/ui/chat/chat-message-list";
import Markdown from "react-markdown";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);

  // Simplified addMessage function - just append messages
  const addMessage = (newMessage: Message) => {
    setMessages(prevMessages => [...prevMessages, newMessage]);
  };

  return (
    <div className="flex flex-col h-full">
      {messages.length === 0 ? (
        // Show welcome content when no messages yet
        <div className="grow flex items-center justify-center overflow-hidden">
          <div className="h-full w-11/12 mx-auto md:w-3/4 flex flex-col items-center justify-center">
            <Image src={AzizLogo} alt="Aziz Logo" height="150" width="150" />
            <br />
            <p className="text-2xl font-bold text-center">المساعد الذكي عزيز</p>
            <br />
            <p className="text-center text-xl">
              مرحباً بك في المساعد الأكاديمي الذكي لجامعة الملك عبدالعزيز. كيف
              يمكنني مساعدتك اليوم؟
            </p>
          </div>
        </div>
      ) : (
        // Show chat messages when conversation has started
        <div className="grow overflow-hidden" dir="ltr">
          <ChatMessageList className="h-full w-11/12 mx-auto md:w-3/4" smooth>
            {messages.map((message, index) => (
              <ChatBubble
                key={index}
                variant={message.role === "user" ? "sent" : "received"}
              >
                <ChatBubbleAvatar
                  src={message.role === "user" ? "" : AzizLogo.src}
                  fallback={message.role === "user" ? "U" : "🤖"}
                />
                <ChatBubbleMessage
                  className="text-right"
                  isLoading={message.isLoading}
                >
                  {message.isLoading ? (
                    ""
                  ) : (
                    <Markdown>{message.content}</Markdown>
                  )}
                </ChatBubbleMessage>
              </ChatBubble>
            ))}
          </ChatMessageList>
        </div>
      )}
      <div className="flex-none py-1">
        <ChatInput addMessage={addMessage} />
      </div>
    </div>
  );
}
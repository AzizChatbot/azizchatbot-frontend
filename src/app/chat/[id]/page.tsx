"use client";

import Markdown from "react-markdown";
import { use } from "react";
import {
  ChatBubble,
  ChatBubbleAvatar,
  ChatBubbleMessage,
} from "@/components/ui/chat/chat-bubble";
import { ChatMessageList } from "@/components/ui/chat/chat-message-list";
import AzizLogo from "@/../public/AzizLogo.webp";
import ChatInput from "@/components/chat-input";
import { useSession } from "@/hooks/use-session";
import { useChatMessages } from "@/hooks/use-chat-messages";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function ChatPage(props: PageProps) {
  const params = use(props.params);
  const { id } = params;
  const session = useSession();
  const user = session.data?.user;
  
  const { 
    messages, 
    isLoading, 
    isError, 
    addMessage 
  } = useChatMessages(id);

  if (isError) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-center">حصل خطأ ما</p>
      </div>
    );
  }

  return (
    <>
      <div className="grow overflow-hidden" dir="ltr">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-center">جاري التحميل...</p>
          </div>
        ) : (
          <ChatMessageList className="h-full w-11/12 mx-auto md:w-3/4" smooth>
            {messages.map((message, index) => (
              <ChatBubble
                key={index}
                variant={message.role == "user" ? "sent" : "received"}
              >
                <ChatBubbleAvatar
                  src={message.role == "user" ? "" : AzizLogo.src}
                  fallback={message.role == "user" ? user?.name.charAt(0) : "🤖"}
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
        )}
      </div>
      <div className="flex-none py-1">
        <ChatInput id={isError ? undefined : id} addMessage={addMessage} />
      </div>
    </>
  );
}

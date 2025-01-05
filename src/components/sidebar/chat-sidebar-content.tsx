"use client";

import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import axios from "axios";

import { History, MessageSquare } from "lucide-react";

import Link from "next/link";

import { useEffect, useState } from "react";

import { Chat } from "@/types/chat";

export default function ChatSidebarContent() {
  const [chats, setChats] = useState<Chat[]>([]);
  const { setOpenMobile } = useSidebar();

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/chat`,
          { withCredentials: true }
        );
        setChats(response.data);
      } catch (error) {
        console.error("Failed to fetch chat history:", error);
      }
    };

    fetchChats();
  }, []);

  return (
    <SidebarContent dir="rtl">
      <SidebarGroup>
        <SidebarGroupLabel className="text-lg px-2 flex justify-between items-center">
          المحادثات السابقة
          <History />
        </SidebarGroupLabel>
        <SidebarGroupContent className="pt-2">
          <SidebarMenu>
            {chats.map((chat) => (
              <SidebarMenuItem key={chat.id} className="px-2">
                <SidebarMenuButton
                  asChild
                  className="text-pretty text-right py-5 border"
                  onClick={() => setOpenMobile(false)}
                >
                  <Link href={`/chat/${chat.id}`} prefetch={false}>
                    <MessageSquare />
                    {chat.chatName}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
}

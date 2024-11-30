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

import { useJWTAuthContext } from "@/lib/Auth";

import { History, MessageSquare } from "lucide-react";

import Link from "next/link";

import { useEffect, useState } from "react";

interface Chat {
  _id: string;
  chatName: string;
}

export default function ChatSidebarContent() {
  const [chats, setChats] = useState<Chat[]>([]);
  const { apiClient } = useJWTAuthContext();
  const { setOpenMobile } = useSidebar();

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const response = await apiClient().get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/chat`
        );
        setChats(response.data);
        console.log("Fetched chat history:", response.data);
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
              <SidebarMenuItem key={chat._id} className="px-2">
                <SidebarMenuButton
                  asChild
                  className="text-pretty text-right py-5 border"
                  onClick={() => setOpenMobile(false)}
                >
                  <Link href={`/chat/${chat._id}`} prefetch={false}>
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

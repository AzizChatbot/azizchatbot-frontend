import ChatSidebar from "@/components/sidebar/chat-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

interface ChatLayoutProps {
  children: React.ReactNode;
}

export default function ChatLayout({ children }: ChatLayoutProps) {
  return (
    <SidebarProvider>
      {children}
      <ChatSidebar />
    </SidebarProvider>
  );
}

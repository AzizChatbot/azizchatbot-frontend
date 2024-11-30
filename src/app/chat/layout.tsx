import ChatSidebar from "@/components/sidebar/chat-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import ChatHeader from "@/components/chat-header";

interface ChatLayoutProps {
  children: React.ReactNode;
}

export default function ChatLayout({ children }: ChatLayoutProps) {
  return (
    <SidebarProvider dir="rtl">
      <ChatSidebar />
      <SidebarInset dir="rtl">
        <div className="h-[calc(100dvh-theme(spacing.4))] flex flex-col overflow-hidden">
          <div className="flex-none">
            <ChatHeader />
          </div>
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

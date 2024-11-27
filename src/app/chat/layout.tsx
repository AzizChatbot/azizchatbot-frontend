import ChatSidebar from "@/components/sidebar/chat-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import ChatHeader from "@/components/chat-header";
import ChatInput from "@/components/chat-input";

interface ChatLayoutProps {
  children: React.ReactNode;
}

export default function ChatLayout({ children }: ChatLayoutProps) {
  return (
    <SidebarProvider dir="rtl">
      <ChatSidebar />
      <SidebarInset dir="rtl">
        <div className="h-[calc(100vh-theme(spacing.4))] flex flex-col overflow-hidden">
          <div className="flex-none">
            <ChatHeader />
          </div>

          <div className="flex-grow overflow-hidden">
            {children}
          </div>

          <div className="flex-none py-1">
            <ChatInput />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
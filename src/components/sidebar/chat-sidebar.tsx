import { Sidebar } from "@/components/ui/sidebar";

import ChatSidebarHeader from "./chat-sidebar-header";
import ChatSidebarContent from "./chat-sidebar-content";
import ChatSidebarFooter from "./chat-sidebar-footer";

export default function ChatSidebar() {
  return (
    <Sidebar side="right" variant="inset">
      <ChatSidebarHeader />
      <ChatSidebarContent />
      <ChatSidebarFooter />
    </Sidebar>
  );
}

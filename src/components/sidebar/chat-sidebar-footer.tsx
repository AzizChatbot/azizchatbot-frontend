"use client";

import { SidebarFooter } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

import { useRouter } from "next/navigation";

import { LogOut } from "lucide-react";
import { useSession } from "@/hooks/use-session";

export default function ChatSidebarFooter() {
  const session = useSession();
  const user = session.data?.user;
  const router = useRouter();

  return (
    <SidebarFooter className="flex flex-col py-2" dir="rtl">
      <Separator />
      <div className="flex items-center justify-between w-full py-4 gap-2">
        <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-full text-sm font-bold text-muted-foreground">
          {user?.name?.[0]  || "U"}
        </div>
        <p className="flex-grow text-right font-medium text-muted-foreground">
          {user?.name || "User"}
        </p>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.push("/logout")}
        >
          <LogOut />
        </Button>
      </div>
    </SidebarFooter>
  );
}

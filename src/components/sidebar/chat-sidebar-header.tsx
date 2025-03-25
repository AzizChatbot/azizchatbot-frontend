import Image from "next/image";
import Link from "next/link";

import { SquarePlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SidebarHeader } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

import AzizLogo from "@/../public/AzizLogo.webp";

export default function ChatSidebarHeader() {
  return (
    <SidebarHeader dir="rtl">
      <div className="flex flex-col items-center pt-2 px-2">
        <div className="flex items-center gap-2">
          <Image src={AzizLogo} className="w-10" alt="logo" />
          <span className="text-xl font-bold">عزيز المساعد الذكي</span>
        </div>
        <div className="w-full mt-6">
          <Button
            asChild
            className="w-full h-12 bg-green-600 hover:bg-green-500 text-base font-bold text-white flex justify-between items-center px-4"
          >
            <Link href="/chat">
              <span>محادثة جديدة</span>
              <SquarePlus className="w-6 h-6" />
            </Link>
          </Button>
        </div>
      </div>
      <Separator className="mt-2" />
    </SidebarHeader>
  );
}

"use client";

import ChatInput from "@/components/chat-input";
import AzizLogo from "@/../public/AzizLogo.png";
import Image from "next/image";

export default function ChatPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-grow flex items-center justify-center overflow-hidden">
        <div className="h-full w-11/12 mx-auto md:w-3/4 flex flex-col items-center justify-center">
          <Image src={AzizLogo} alt="Aziz Logo" height={"150"} width={"150"}/>
          <br/>
          <p className="text-2xl font-bold text-center">المساعد الذكي عزيز</p>
          <br/>
          <p className="text-center text-xl">مرحباً بك في المساعد الأكاديمي الذكي لجامعة الملك عبدالعزيز. كيف يمكنني مساعدتك اليوم؟</p>
        </div>
      </div>
      <div className="flex-none py-1">
        <ChatInput />
      </div>
    </div>
  );
}
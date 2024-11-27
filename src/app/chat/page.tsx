"use client";

import {
  ChatBubble,
  ChatBubbleAvatar,
  ChatBubbleMessage,
} from "@/components/ui/chat/chat-bubble";
import { ChatMessageList } from "@/components/ui/chat/chat-message-list";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useJWTAuthContext } from "@/lib/Auth";
import AzizLogo from "@/../public/AzizLogo.png";

export default function ChatPage() {
  const messages = [
    {
      role: "user",
      content: "من أنت؟",
      _id: "66f91a0014e071498735d601",
      timestamp: 1727601100000,
    },
    {
      role: "assistant",
      content:
        "أنا مساعد ذكاء اصطناعي متخصص في الرد على الأسئلة المتعلقة بجامعة الملك عبدالعزيز (KAU). إذا كان لديك أي استفسار عن الجامعة أو خدماتها، فلا تتردد في طرحه!",
      _id: "66f91a0114e071498735d603",
      timestamp: 1727601101000,
    },
    {
      role: "user",
      content: "كم عدد تخصصات كلية الحاسب؟",
      _id: "66f91a1014e071498735d611",
      timestamp: 1727601102000,
    },
    {
      role: "assistant",
      content:
        "كلية الحاسبات وتقنية المعلومات بجامعة الملك عبدالعزيز تقدم تخصصات مثل علوم الحاسبات، نظم المعلومات، وتقنية المعلومات. للحصول على العدد الدقيق، يُفضل زيارة الموقع الرسمي للكلية.",
      _id: "66f91a1114e071498735d613",
      timestamp: 1727601103000,
    },
    {
      role: "user",
      content: "ما هو نظام البلاك بورد",
      _id: "66f91a2014e071498735d621",
      timestamp: 1727601104000,
    },
    {
      role: "assistant",
      content:
        "نظام البلاك بورد هو منصة تعليم إلكترونية تستخدمها جامعة الملك عبدالعزيز لإدارة المقررات الدراسية والتواصل بين الطلاب وأعضاء هيئة التدريس. يوفر النظام أدوات لتحميل المحتوى التعليمي، إجراء الاختبارات، وتسليم الواجبات.",
      _id: "66f91a2114e071498735d623",
      timestamp: 1727601105000,
    },
    {
      role: "user",
      content: "ما هو نظام الاودس بلس؟",
      _id: "66f91a3014e071498735d631",
      timestamp: 1727601106000,
    },
    {
      role: "assistant",
      content:
        "نظام الأودس بلس هو نظام إلكتروني لإدارة الشؤون الأكاديمية في جامعة الملك عبدالعزيز. يتيح للطلاب وأعضاء هيئة التدريس تسجيل المقررات، الاطلاع على الجداول الدراسية، متابعة الدرجات، وإجراء العديد من الخدمات الأكاديمية الأخرى.",
      _id: "66f91a3114e071498735d633",
      timestamp: 1727601107000,
    },
  ];

  const { user } = useJWTAuthContext();

  return (
    <ScrollArea className="h-full w-11/12 mx-auto md:w-3/4">
      <ChatMessageList>
        {messages.map((message, index) => (
          <ChatBubble
            key={index}
            variant={message.role == "user" ? "sent" : "received"}
          >
            <ChatBubbleAvatar
              src={message.role == "user" ? "" : AzizLogo.src}
              fallback={message.role == "user" ? user?.name.charAt(0) : "🤖"}
            />
            <ChatBubbleMessage className="text-right" dir="rtl">
              {message.content}
            </ChatBubbleMessage>
          </ChatBubble>
        ))}
      </ChatMessageList>
    </ScrollArea>
  );
}

import { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navbar";
import { ShineFormContainer } from "@/components/shine-form-container";

import abdulaziz from "../../../public/us/abdulaziz.png";
import abdulelah from "../../../public/us/abdulelah.jpg";
import mohammed from "../../../public/us/mohammed.jpg";
import ayman from "../../../public/us/dr_ayman.jpg";

import Link from "next/link";

export const metadata: Metadata = {
  title: "من نحن – عزيز المساعد الذكي",
  description:
    "تعرف على فريقنا، رحلتنا، وخططنا المستقبلية لتطوير عزيز المساعد الذكي.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl space-y-12 pt-30 pb-4 px-4" dir="rtl">
        {/* Hero Section */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl font-bold">من نحن</h1>
          <p className="text-lg text-muted-foreground">
            تعرف على فريق العمل، رحلتنا في تطوير عزيز المساعد الذكي، وخططنا
            المستقبلية لتحسين تجربتك.
          </p>
        </section>

        <Separator />

        {/* Development Journey */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">رحلة التطوير</h2>
          <p>
            بدأنا فكرة "عزيز المساعد الذكي" بهدف تحسين تجربة المستخدم الأكاديمية
            من خلال تقديم مساعد ذكي يعتمد على أحدث تقنيات الذكاء الاصطناعي.
            واجهنا العديد من التحديات، مثل تحسين فهم اللغة العربية وتقديم تجربة
            سلسة وسريعة للمستخدمين. بفضل فريقنا الموهوب، تمكنا من التغلب على هذه
            التحديات وتحقيق رؤيتنا.
          </p>
        </section>

        <Separator />

        {/* Team Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-center">فريق العمل</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                name: "محمد الشهري",
                role: "مدير مشاريع",
                img: mohammed.src,
              },
              {
                name: "عبدالعزيز بانبيلة",
                role: "مطور برمجيات و مدير الخادم",
                img: abdulaziz.src,
              },
              {
                name: "عبدالاله خلف",
                role: "مطور ذكاء اصطناعي",
                img: abdulelah.src,
              },
            ].map((member) => (
              <ShineFormContainer key={member.name} className="p-0 border-none">
                <Card
                  className="flex flex-col items-center justify-center space-y-4 p-4"
                >
                  <Avatar className="w-40 h-40">
                    <AvatarImage
                      src={member.img}
                      alt={member.name}
                      className="object-cover"
                    />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-center">
                    <p className="font-medium">{member.name}</p>
                    <Badge variant="secondary">{member.role}</Badge>
                  </div>
                </Card>
              </ShineFormContainer>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-center">المشرف</h3>
            <ShineFormContainer className="p-0 border-none mt-4">
              <Card className="flex flex-col items-center justify-center space-y-4 p-4">
                <Avatar className="w-40 h-40">
                  <AvatarImage
                    src={ayman.src}
                    alt="أيمن يفوز"
                    className="object-cover"
                  />
                  <AvatarFallback>أ</AvatarFallback>
                </Avatar>
                <div className="text-center">
                  <p className="font-medium">أيمن يفوز</p>
                  <Badge variant="secondary">المشرف العام</Badge>
                </div>
              </Card>
            </ShineFormContainer>
          </div>
        </section>

        <Separator />

        {/* Future Plans */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">خططنا المستقبلية</h2>
          <p>
            نحن نعمل باستمرار على تحسين "عزيز المساعد الذكي" لتقديم تجربة أفضل
            للمستخدمين. إليك بعض الميزات التي نخطط لإضافتها قريبًا:
          </p>
          <ul className="list-disc pl-6">
            <li>الربط مع أنظمة جامعة الملك عبدالعزيز بشكل كامل</li>
            <li>دعم الصوت لتحويل النص إلى كلام والعكس.</li>
            <li>إضافة ميزة البحث في المحادثات السابقة.</li>
            <li>تحسين فهم اللغة العامية العربية.</li>
          </ul>
        </section>

        <Separator />

        <h2 className="text-2xl font-semibold text-center">
          عزيز المساعد الذكي هو البداية فقط — الدعم الجامعي الذكي يبدأ من هنا.
        </h2>

        <Separator />

        <section className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">شاركنا أفكارك</h2>
          <p className="text-muted-foreground">
            نحن نرحب بجميع اقتراحاتك وأفكارك لتحسين "عزيز المساعد الذكي" وجعله
            أكثر فائدة.
          </p>
          <Button className="mt-4">
            <Link href="https://staff.aziz.chat/feedback">تواصل معنا</Link>
          </Button>
        </section>
      </main>
    </>
  );
}

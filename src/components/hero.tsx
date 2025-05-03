import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import HeroBg from "@/components/hero-bg";

import Link from "next/link";
import Image from "next/image";

import AzizLogo from "@/../public/AzizLogo.webp";

export default function Hero() {
  return (
    <section className="relative overflow-hidden h-[calc(100svh-4rem)] mt-16 flex items-center justify-center">
      <div className="absolute inset-0 z-10">
        <HeroBg />
      </div>
      <div className="container relative z-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <div className="flex flex-col items-center gap-6 text-center">
            <Image src={AzizLogo} alt="logo" height="100" width="100" />
            <Badge variant="outline">من الطلاب للطلاب</Badge>
            <div>
              <h1 className="mb-6 text-pretty text-2xl font-bold lg:text-5xl leading-normal">
                عندك استفسار أكاديمي؟ مع عزيز بتلقى الجواب بثواني
              </h1>
              <p className="text-muted-foreground lg:text-xl">
                عزيز، المساعد الذكي الذي يوفر لك إجابات دقيقة وسريعة لأسئلتك
                الأكاديمية واستفساراتك حول القبول في جامعة الملك عبدالعزيز، في
                ثوانٍ معدودة.
              </p>
            </div>
            <div className="mt-4 flex justify-center gap-2">
              <Button>
                <Link href="/chat">بدء محادثة</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
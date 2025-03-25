import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import HeroBg from "@/components/hero-bg";

import Link from "next/link";
import Image from "next/image";

import AzizLogo from "@/../public/AzizLogo.webp";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="container mx-auto">
        <div className="absolute inset-x-0 top-0 z-10 flex size-full items-center justify-center opacity-100">
          <HeroBg />
        </div>
        <div className="mx-auto flex max-w-5xl flex-col items-center">
          <div className="z-10 flex flex-col items-center gap-6 text-center">
            <Image src={AzizLogo} alt="logo" height="100" width="100" />
            <Badge variant="outline">من الطلاب للطلاب</Badge>
            <div>
              <h1 className="mb-6 text-pretty text-2xl font-bold lg:text-5xl">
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

import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import qrCode from "../../../public/whatsapp-qr.png"; // Ensure the QR code image is saved here
import Navbar from "@/components/navbar";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "بوت الواتساب – عزيز المساعد الذكي",
  description: "تواصل مع بوت الواتساب الخاص بعزيز المساعد الذكي.",
};

export default function WhatsAppBotPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl space-y-12 pt-30 pb-4" dir="rtl">
        {/* Hero Section */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl font-bold">بوت الواتساب</h1>
          <p className="text-lg text-muted-foreground">
            يمكنك التواصل مع بوت الواتساب الخاص بعزيز المساعد الذكي عبر الرقم التالي:
          </p>
          <p className="text-2xl font-semibold text-primary" dir="ltr">
            +44 7309 412844
          </p>
          <Button asChild className="mt-6">
            <a
              href="https://wa.me/447309412844"
              target="_blank"
              rel="noopener noreferrer"
            >
              ابدأ المحادثة الآن
            </a>
          </Button>
        </section>

        <Separator />

        {/* QR Code Section */}
        <section className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">
            أو قم بمسح رمز الاستجابة السريعة
          </h2>
          <div className="flex justify-center mt-4">
            <Image
              src={qrCode}
              alt="رمز الاستجابة السريعة لبوت الواتساب"
              width={200}
              height={200}
              className="rounded-lg"
            />
          </div>
        </section>
      </main>
    </>
  );
}
import Faq from "@/components/faq";
import Features from "@/components/features";
import Hero from "@/components/hero";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <div>
      <Hero />
      <Separator />
      <Features />
      <Separator />
      <Faq />
    </div>
  );
}

import Features from "@/components/features";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Separator />
      <Features />
    </div>
  );
}

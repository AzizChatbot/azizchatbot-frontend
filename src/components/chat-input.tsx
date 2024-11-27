import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SendHorizontal } from "lucide-react";

export default function ChatInput() {
  return (
    <form className="flex items-center justify-center gap-2 mx-auto w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl">
      <div className="relative w-full">
        <Input
          autoComplete="off"
          name="message"
          placeholder="إسألني..."
          className="h-12 w-full pl-16"
        />
        <Button
          type="submit"
          className="absolute top-1/2 left-1 transform -translate-y-1/2 h-10 w-10"
          variant="secondary"
        >
          <SendHorizontal className="rotate-180" />
        </Button>
      </div>
    </form>
  );
}

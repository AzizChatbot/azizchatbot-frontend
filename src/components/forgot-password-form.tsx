"use client";

import AzizLogo from "@/../public/AzizLogo.webp";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ShineFormContainer } from "@/components/shine-form-container";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Turnstile } from "@marsidev/react-turnstile";

import { authClient } from "@/lib/auth";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { toast } from "sonner";

const formSchema = z.object({
  email: z.string().email({ message: "البريد الإلكتروني غير صحيح" }),
});

const ForgotPasswordPage = () => {
  const router = useRouter();
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    // Validate Turnstile token
    if (!turnstileToken) {
      toast.error("الرجاء إكمال التحقق الأمني", {
        description: "يرجى التحقق من أنك لست روبوت",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await authClient.forgetPassword({
        email: data.email,
        // Using the new URL format https://aziz.chat/auth/reset-password?token=${token}
        redirectTo: "/auth/reset-password",
        fetchOptions: {
          headers: {
            "x-captcha-response": turnstileToken,
          },
          onSuccess: () => {
            toast.success("تم إرسال رابط إعادة تعيين كلمة المرور", {
              description: "يرجى التحقق من بريدك الإلكتروني",
            });
            setTimeout(() => {
              router.push("/auth/login");
            }, 2000);
          },
          onError: (error) => {
            console.error(error);
            toast.error("حدث خطأ أثناء طلب إعادة تعيين كلمة المرور", {
              description: error.error.message,
            });
          },
        },
      });
    } catch (error: any) {
      toast.error("حدث خطأ أثناء طلب إعادة تعيين كلمة المرور", {
        description: error.message || "يرجى المحاولة مرة أخرى لاحقًا",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-xs m-auto w-full flex flex-col items-center">
      <ShineFormContainer className="w-full">
        <div className="w-full flex flex-col items-center">
          <Link href="/">
            <Image
              src={AzizLogo}
              alt="Aziz Logo"
              height={"100"}
              width={"100"}
            />
          </Link>

          <p className="mt-4 text-xl font-bold tracking-tight">
            نسيت كلمة المرور
          </p>
          
          <p className="mt-2 text-sm text-center text-muted-foreground">
            أدخل بريدك الإلكتروني وسنرسل لك رابطًا لإعادة تعيين كلمة المرور
          </p>

          <Form {...form}>
            <form
              className="w-full mt-6 space-y-4"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel dir="rtl">البريد الإلكتروني</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="mohammed@example.com"
                        className="w-full"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Cloudflare Turnstile */}
              <div className="flex w-full justify-center my-2">
                <div className="transform scale-90 origin-center">
                  <Turnstile
                    siteKey={
                      process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY as string
                    }
                    onSuccess={(token) => setTurnstileToken(token)}
                    onError={() => setTurnstileToken(null)}
                    onExpire={() => setTurnstileToken(null)}
                    options={{
                      theme: "auto",
                      language: "ar",
                    }}
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="mt-4 w-full"
                disabled={!turnstileToken || isSubmitting}
              >
                {isSubmitting ? "جاري الإرسال..." : "إرسال رابط إعادة التعيين"}
              </Button>
            </form>
          </Form>

          <div className="mt-5 space-y-5">
            <p className="text-sm text-center">
              تذكرت كلمة المرور؟{" "}
              <Link
                href="/auth/login"
                className="ml-1 underline text-muted-foreground"
              >
                تسجيل الدخول
              </Link>
            </p>
          </div>
        </div>
      </ShineFormContainer>
    </div>
  );
};

export default ForgotPasswordPage;
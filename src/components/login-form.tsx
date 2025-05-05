"use client";

import AzizLogo from "@/../public/AzizLogo.webp";
import KAU from "@/../public/KAU_logo.webp";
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
import { Separator } from "@/components/ui/separator";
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
  password: z
    .string()
    .min(8, { message: "يجب أن تحتوي كلمة المرور على 8 أحرف على الأقل" })
    .max(16, { message: "يجب ألا تزيد كلمة المرور عن 16 حرفًا" })
    .regex(/[0-9]/, {
      message: "يجب أن تحتوي كلمة المرور على رقم واحد على الأقل",
    })
    .regex(/[a-z]/, {
      message: "يجب أن تحتوي كلمة المرور على حرف صغير واحد على الأقل",
    })
    .regex(/[A-Z]/, {
      message: "يجب أن تحتوي كلمة المرور على حرف كبير واحد على الأقل",
    })
    .refine((value) => !/\s/.test(value), {
      message: "يجب ألا تحتوي كلمة المرور على مسافات",
    }),
});

const LoginPage = () => {
  const router = useRouter();
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      email: "",
      password: "",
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

    await authClient.signIn.email({
      email: data.email,
      password: data.password,
      fetchOptions: {
        headers: {
          "x-captcha-response": turnstileToken,
        },
        onSuccess: () => {
          toast.success("تم تسجيل الدخول بنجاح", {
            description: "جاري تحويلك إلى صفحة الدردشة",
          });
          setTimeout(() => {
            router.push("/chat");
          }, 2000);
        },
        onError: (error) => {
          console.error(error);
          toast.error("حدث خطأ أثناء تسجيل الدخول", {
            description: error.error.message,
          });
        },
      },
    });
  };

  function universityLogin() {
    authClient.signIn.social({
      provider: "google",
      fetchOptions: {
        onSuccess: () => {
          toast.success("تم تسجيل الدخول بنجاح", {
            description: "جاري تحويلك إلى صفحة الدردشة",
          });
          setTimeout(() => {
            router.push("/chat");
          }, 2000);
        },
        onError: (error) => {
          console.error(error);
          toast.error("حدث خطأ أثناء تسجيل الدخول", {
            description: error.error.message,
          });
        },
      },
    });
  }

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
            تسجيل الدخول الى عزيز
          </p>

          <Button className="mt-8 w-full gap-3" onClick={universityLogin}>
            <Image src={KAU} alt="KAU Logo" height={"20"} width={"20"} />
            تسجيل الدخول بحسابك الجامعي
          </Button>

          <div className="my-7 w-full flex items-center justify-center overflow-hidden">
            <Separator />
            <span className="text-sm px-2">او</span>
            <Separator />
          </div>

          <Form {...form}>
            <form
              className="w-full space-y-4"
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
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel dir="rtl">الرقم السري</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="********"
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
                      process.env
                        .NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY as string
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
                disabled={!turnstileToken}
              >
                تسجيل الدخول
              </Button>
            </form>
          </Form>

          <div className="mt-5 space-y-5">
            <Link
              href="/auth/forgot-password"
              className="text-sm block underline text-muted-foreground text-center"
            >
              نسيت كلمة المرور؟
            </Link>
            <p className="text-sm text-center">
              ليس لديك حساب؟{" "}
              <Link
                href="/auth/register"
                className="ml-1 underline text-muted-foreground"
              >
                انشاء حساب جديد
              </Link>
            </p>
          </div>
        </div>
      </ShineFormContainer>
    </div>
  );
};
export default LoginPage;

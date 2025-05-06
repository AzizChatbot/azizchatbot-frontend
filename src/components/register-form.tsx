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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Turnstile } from "@marsidev/react-turnstile";
import { useState } from "react";

import { authClient } from "@/lib/auth";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

const formSchema = z
  .object({
    name: z
      .string()
      .min(3, { message: "يجب أن يحتوي الاسم على 3 أحرف على الأقل" }),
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
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمتا المرور غير متطابقتين",
    path: ["confirmPassword"],
  });

const RegisterPage = () => {
  const router = useRouter();
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [showVerificationDialog, setShowVerificationDialog] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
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

    await authClient.signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
      fetchOptions: {
        headers: {
          "x-captcha-response": turnstileToken,
        },
        onSuccess: () => {
          setUserEmail(data.email);
          setShowVerificationDialog(true);
        },
        onError: (error) => {
          console.error(error);
          toast.error("حدث خطأ أثناء إنشاء الحساب", {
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
            إنشاء حساب جديد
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
                name="name"
                render={({ field }) => (
                  <FormItem dir="rtl">
                    <FormLabel>الاسم</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="محمد علي"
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
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel dir="rtl">تأكيد الرقم السري</FormLabel>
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
                disabled={!turnstileToken}
              >
                إنشاء حساب
              </Button>
            </form>
          </Form>

          <div className="mt-5 space-y-5">
            <p className="text-sm text-center">
              لديك حساب بالفعل؟{" "}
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

      <AlertDialog 
        open={showVerificationDialog} 
        onOpenChange={setShowVerificationDialog}
      >
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle className="md:text-right">تم إنشاء الحساب بنجاح</AlertDialogTitle>
            <AlertDialogDescription className="md:text-right">
              تم إرسال رسالة تأكيد إلى بريدك الإلكتروني ({userEmail}). يرجى
              التحقق من بريدك الإلكتروني لتفعيل حسابك.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              onClick={() => {
                router.push("/auth/login");
              }}
            >
              تسجيل الدخول
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
export default RegisterPage;

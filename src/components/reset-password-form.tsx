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

import { authClient } from "@/lib/auth";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

import { toast } from "sonner";

const formSchema = z
  .object({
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

const ResetPasswordPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [token, setToken] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  useEffect(() => {
    // Get token from URL query parameter
    const urlToken = searchParams.get("token");
    setToken(urlToken);
  }, [searchParams]);
  
  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    if (!token) {
      toast.error("رمز إعادة تعيين كلمة المرور غير صالح", {
        description: "يرجى طلب رابط إعادة تعيين جديد",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await authClient.resetPassword({
        newPassword: data.password,
        token,
        fetchOptions: {
          onSuccess: () => {
            toast.success("تم إعادة تعيين كلمة المرور بنجاح", {
              description: "جاري تحويلك إلى صفحة تسجيل الدخول",
            });
            setTimeout(() => {
              router.push("/auth/login");
            }, 2000);
          },
          onError: (error) => {
            console.error(error);
            toast.error("حدث خطأ أثناء إعادة تعيين كلمة المرور", {
              description: error.error.message,
            });
          },
        },
      });
    } catch (error: any) {
      toast.error("حدث خطأ أثناء إعادة تعيين كلمة المرور", {
        description: error.message || "يرجى المحاولة مرة أخرى لاحقًا",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // If no token is provided, show error message and link to forgot password
  if (!token) {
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
              رمز إعادة التعيين غير صالح
            </p>
            
            <p className="mt-2 text-sm text-center text-muted-foreground">
              رمز إعادة تعيين كلمة المرور غير صالح أو منتهي الصلاحية
            </p>

            <Button 
              className="mt-6 w-full" 
              onClick={() => router.push("/auth/forgot-password")}
            >
              طلب رمز جديد
            </Button>
          </div>
        </ShineFormContainer>
      </div>
    );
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
            إعادة تعيين كلمة المرور
          </p>
          
          <p className="mt-2 text-sm text-center text-muted-foreground">
            أدخل كلمة المرور الجديدة
          </p>

          <Form {...form}>
            <form
              className="w-full mt-6 space-y-4"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel dir="rtl">كلمة المرور الجديدة</FormLabel>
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
                    <FormLabel dir="rtl">تأكيد كلمة المرور</FormLabel>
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

              <Button
                type="submit"
                className="mt-4 w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "جاري المعالجة..." : "إعادة تعيين كلمة المرور"}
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

export default ResetPasswordPage;
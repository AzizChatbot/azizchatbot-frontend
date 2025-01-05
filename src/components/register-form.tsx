"use client";

import Link from "next/link";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { useToast } from "@/hooks/use-toast";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth";

const formSchema = z
  .object({
    name: z.string().min(1, { message: "الاسم مطلوب" }),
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

export default function RegisterForm() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    await authClient.signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
      fetchOptions: {
        onSuccess: () => {
          toast({
            title: "تم إنشاء الحساب بنجاح",
            description: "جاري تحويلك إلى المحادثة",
            className: "bg-green-500",
          });
          setTimeout(() => {
            router.push("/chat");
          }, 2000);
        },
        onError: (error) => {
          console.error(error);
          toast({
            title: "حدث خطأ",
            description: error.error.message,
            className: "bg-red-500",
          });
        },
      },
    });
  }

  function universityLogin() {
    authClient.signIn.social({
      provider: "google",
      fetchOptions: {
        onSuccess: () => {
          toast({
            title: "تم تسجيل الدخول بنجاح",
            description: "جاري تحويلك إلى صفحة الدردشة",
            className: "bg-green-500",
          });
          setTimeout(() => {
            router.push("/chat");
          }, 2000);
        },
        onError: (error) => {
          console.error(error);
          toast({
            title: "حدث خطأ",
            description: error.error.message,
            className: "bg-red-500",
          });
        },
      },
    });
  }

  return (
    <div className="flex flex-col min-h-[50vh] h-full w-full items-center justify-center px-4 rtl">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl text-right">إنشاء حساب جديد</CardTitle>
          <CardDescription className="text-right">
            يرجى إدخال معلوماتك الشخصية والبريد الإلكتروني وكلمة المرور لإنشاء
            حساب جديد والاستفادة من جميع خدماتنا
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="grid gap-2">
                      <FormLabel htmlFor="name" className="text-right">
                        الاسم الكامل
                      </FormLabel>
                      <FormControl>
                        <Input
                          id="name"
                          placeholder="أحمد محمد"
                          type="text"
                          autoComplete="name"
                          dir="rtl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="grid gap-2">
                      <FormLabel htmlFor="email" className="text-right">
                        البريد الإلكتروني
                      </FormLabel>
                      <FormControl>
                        <Input
                          id="email"
                          placeholder="johndoe@mail.com"
                          type="email"
                          autoComplete="email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="grid gap-2">
                      <FormLabel htmlFor="password" className="text-right">
                        كلمة المرور
                      </FormLabel>
                      <FormControl>
                        <PasswordInput
                          id="password"
                          placeholder="******"
                          autoComplete="new-password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem className="grid gap-2">
                      <FormLabel
                        htmlFor="confirmPassword"
                        className="text-right"
                      >
                        تأكيد كلمة المرور
                      </FormLabel>
                      <FormControl>
                        <PasswordInput
                          id="confirmPassword"
                          placeholder="******"
                          autoComplete="new-password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full">
                  إنشاء حساب
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={universityLogin}
                >
                  تسجيل الدخول بحساب الجامعة
                </Button>
              </div>
            </form>
          </Form>
          <div className="mt-4 text-center text-sm">
            لديك حساب بالفعل؟{" "}
            <Link href="/auth/login" className="underline">
              تسجيل الدخول
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

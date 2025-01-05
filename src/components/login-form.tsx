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

import { authClient } from "@/lib/auth";

import { useRouter } from "next/navigation";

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

export default function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    await authClient.signIn.email({
      email: values.email,
      password: values.password,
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
          <CardTitle className="text-2xl text-right">تسجيل الدخول</CardTitle>
          <CardDescription className="text-right">
            أدخل بريدك الإلكتروني وكلمة المرور للوصول إلى حسابك
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid gap-4">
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
                          autoComplete="current-password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full">
                  تسجيل الدخول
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
            ليس لديك حساب؟{" "}
            <Link href="/auth/register" className="underline">
              سجل الآن
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

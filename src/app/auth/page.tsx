"use client";

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from "react";

import Cookies from "js-cookie";

import { useToast } from "@/hooks/use-toast";

function AuthPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  useEffect(() => {
    const accessToken = searchParams.get('accessToken');
    const accessTokenExpiresAt = searchParams.get('accessTokenExpiresAt');
    const refreshToken = searchParams.get('refreshToken');
    const refreshTokenExpiresAt = searchParams.get('refreshTokenExpiresAt');

    if (
      accessToken &&
      refreshToken &&
      accessTokenExpiresAt &&
      refreshTokenExpiresAt
    ) {
      Cookies.set("auth.access_token", accessToken as string, {
        expires: new Date(accessTokenExpiresAt as string),
      });
      Cookies.set("auth.refresh_token", refreshToken as string, {
        expires: new Date(refreshTokenExpiresAt as string),
      });
      toast({
        title: "تم تسجيل الدخول بنجاح",
        description: "جاري تحويلك إلى صفحة الدردشة",
        className: "bg-green-500",
      });
      setTimeout(() => {
        router.push("/chat");
      }, 2000);
    } else {
      toast({
        title: "حدث خطأ",
        description: "حدث خطأ أثناء تسجيل الدخول",
        className: "bg-red-500",
      });
      setTimeout(() => {
        router.push("/auth/login");
      }, 2000);
    }
  }, [router, searchParams, toast]);

  return <p>جاري تسجيل الدخول...</p>;
}

export default function AuthPage() {
  return (
    <Suspense fallback={<p>جاري العمل...</p>}>
      <AuthPageContent />
    </Suspense>
  );
}
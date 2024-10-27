import { useRouter } from "next/router";
import { useEffect } from "react";

import Cookies from "js-cookie";

import { useToast } from "@/hooks/use-toast";

export default function AuthPage() {
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const {
      accessToken,
      accessTokenExpiresAt,
      refreshToken,
      refreshTokenExpiresAt,
    } = router.query;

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
  }, [router]);

  return <p>جاري تسجيل الدخول...</p>;
}

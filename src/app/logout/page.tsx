"use client";

import { useEffect } from "react";
import { useJWTAuthContext } from "@/lib/Auth";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const { isLoggedIn, logout } = useJWTAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/");
    } else {
      const timer = window.setTimeout(() => {
        logout();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isLoggedIn, logout, router]);

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div>
      <p>Logging out...</p>
      <p>Redirecting to home page in 3 seconds</p>
    </div>
  );
}

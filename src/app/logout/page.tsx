"use client";

import { authClient } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LogoutPage() {
  const router = useRouter();
  
  useEffect(() => {
    authClient.signOut();
    const redirectTimer = setTimeout(() => {
      router.push("/");
    }, 2000);
    
    return () => clearTimeout(redirectTimer);
  }, [router]);

  return (
    <div>
      <p>Logging out...</p>
      <p>Redirecting to home page</p>
    </div>
  );
}

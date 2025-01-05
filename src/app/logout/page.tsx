"use client";

import { authClient } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();
  authClient.signOut();
  setTimeout(() => {
    router.push("/");
  }, 2000);

  return (
    <div>
      <p>Logging out...</p>
      <p>Redirecting to home page</p>
    </div>
  );
}

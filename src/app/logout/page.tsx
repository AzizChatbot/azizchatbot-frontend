"use client";

import { authClient } from "@/lib/auth";
import { useEffect } from "react";

export default function LogoutPage() {
  useEffect(() => {
    const performLogout = async () => {
      await authClient.signOut();
    };

    performLogout();

    const redirectTimer = setTimeout(() => {
      // Redirect to the home page after 2 seconds
      // We don't use router.push here because we want to ensure the the auth state is cleared by refreshing the page
      window.location.href = "/";
    }, 2000);

    return () => clearTimeout(redirectTimer);
  });

  return (
    <div>
      <p>Logging out...</p>
      <p>Redirecting to home page</p>
    </div>
  );
}

"use client";

import ResetPasswordPage from "@/components/reset-password-form";
import { Suspense } from "react";

function ResetPasswordContent() {
  return <ResetPasswordPage />;
}

export default function ResetPasswordRoute() {
  return (
    <Suspense fallback={<div className="w-full flex justify-center py-8">جاري التحميل...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}
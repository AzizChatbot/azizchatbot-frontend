"use client";

import PicSlides from "@/components/pic-slides";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-full h-full grid lg:grid-cols-2 p-4">
        {/* Left: content passed as children */}
        {children}
        {/* Right: picture slides area */}
        <span className="hidden lg:block rounded-lg overflow-hidden">
          <PicSlides />
        </span>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { Cairo } from "next/font/google";

import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import AuthProvider from "@/components/auth-provider";

import { Toaster } from "@/components/ui/toaster";

const cairo = Cairo({
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "عزيز المساعد الذكي",
  description: "المساعد الذكي لجامعة الملك عبدالعزيز",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body className={`${cairo.className} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AuthProvider>{children}</AuthProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

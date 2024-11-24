import type { Metadata } from "next";
import { Cairo } from "next/font/google";

import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import AuthProvider from "@/components/auth-provider";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/toaster";

const cairo = Cairo({
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "عزيز المساعد الذكي",
  description: "المساعد الذكي لجامعة الملك عبدالعزيز",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cairo.className} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SidebarProvider>
            <SidebarTrigger />
            <AuthProvider>{children}</AuthProvider>
            <Toaster />
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

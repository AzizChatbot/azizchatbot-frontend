import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";

import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import QueryProvider from "@/components/providers/query-provider";

import { Toaster } from "@/components/ui/sonner";

const cairo = Cairo({
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "عزيز المساعد الذكي",
  description: "المساعد الذكي لجامعة الملك عبدالعزيز",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  minimumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body className={`${cairo.className} antialiased`}>
        <QueryProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            {children}
            <Toaster richColors />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}

"use client";

import { useEffect, useState } from "react";

import { Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import AzizLogo from "@/../public/AzizLogo.png";
import Image from "next/image";

import ThemeToggle from "./theme-toggle";

import Link from "next/link";

import { useJWTAuthContext } from "@/lib/Auth";

type NavigationItem = {
  name: string;
  href: string;
  variant?:
    | "default"
    | "outline"
    | "link"
    | "destructive"
    | "secondary"
    | "ghost";
};

const baseNavigation: NavigationItem[] = [
  { name: "الصفحة الرئيسية", href: "/" },
  { name: "المحادثة", href: "/chat" },
];

const loggedOutNavigation: NavigationItem[] = [
  { name: "تسجيل الدخول", href: "/auth/login", variant: "outline" },
  { name: "تسجيل حساب جديد", href: "/auth/register" },
];

const loggedInNavigation: NavigationItem[] = [
  { name: "المعلومات الشخصية", href: "/profile" },
  { name: "تسجيل الخروج", href: "/logout", variant: "outline" },
];

export default function Navbar() {
  const { isLoggedIn } = useJWTAuthContext();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoggedIn !== undefined) {
      setLoading(false);
    }
  }, [isLoggedIn]);

  if (loading) {
    return null;
  }

  const authNavigation = isLoggedIn ? loggedInNavigation : loggedOutNavigation;

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 w-full border-b bg-background" dir="rtl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Desktop Navigation */}
        <div className="hidden w-full items-center justify-between lg:flex">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Image src={AzizLogo} className="w-8" alt="logo" />
              <span className="text-xl font-bold">عزيز المساعد الذكي</span>
            </div>
            <div className="flex items-center space-x-1">
              {baseNavigation.map((item) => (
                <Link
                  key={item.name}
                  className={cn(
                    "text-muted-foreground",
                    buttonVariants({ variant: "ghost" })
                  )}
                  href={item.href}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {authNavigation.map((item) => (
              <Button key={item.name} variant={item.variant || "default"}>
                <Link href={item.href}>{item.name}</Link>
              </Button>
            ))}
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex w-full items-center justify-between lg:hidden">
          <div className="flex items-center gap-2">
            <Image src={AzizLogo} className="w-8" alt="logo" />
            <span className="text-xl font-bold">عزيز المساعد الذكي</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent className="flex flex-col h-full">
                <SheetHeader className="flex justify-between">
                  <SheetTitle>
                    <div className="flex items-center gap-2">
                      <Image src={AzizLogo} className="w-8" alt="logo" />
                      <span className="text-xl font-bold">عزيز المساعد الذكي</span>
                    </div>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 flex-grow my-8">
                  {baseNavigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="font-semibold"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <div className="border-t my-4" />
                <div className="flex flex-col gap-3 pb-4">
                  {authNavigation.map((item) => (
                    <Button key={item.name} variant={item.variant || "default"}>
                      <Link href={item.href}>{item.name}</Link>
                    </Button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}

"use client";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

import ThemeToggle from "./theme-toggle";

import Link from "next/link";

import Image from "next/image";
import AzizLogo from "../../public/AzizLogo.png";
import { useJWTAuthContext } from "@/lib/Auth";

import { useEffect, useState } from "react";

const baseNavigation = [
  { name: "Chat", href: "/chat" },
  { name: "About Us", href: "/about-us" },
];

const loggedOutNavigation = [
  { name: "Login", href: "/auth/login" },
  { name: "Register", href: "/auth/register" },
];

const loggedInNavigation = [
  { name: "Profile", href: "/profile" },
  { name: "Logout", href: "/logout" },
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
    return null; // or a loading spinner, e.g., <div>Loading...</div>
  }

  return (
    <NavigationMenu className="mx-auto my-6 min-w-full flex items-center justify-between px-40">
      {/* Left side: Logo */}
      <div className="flex items-center">
        <Link href="/" passHref className="flex items-center space-x-2">
          <Image src={AzizLogo} alt="Logo" width={40} height={40} />
          <span className="text-xl font-bold">Aziz Chatbot</span>
        </Link>
      </div>

      {/* Center: Base Navigation */}
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <NavigationMenuList className="flex space-x-6">
          {baseNavigation.map((item) => (
            <NavigationMenuItem key={item.name}>
              <Link href={item.href} legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  {item.name}
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </div>

      {/* Right side: Logged In/Out Navigation and Theme Toggle */}
      <div className="flex items-center space-x-4">
        <NavigationMenuList className="flex space-x-4">
          {(isLoggedIn ? loggedInNavigation : loggedOutNavigation).map(
            (item) => (
              <NavigationMenuItem key={item.name}>
                <Link href={item.href} legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    {item.name}
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            )
          )}
        </NavigationMenuList>
        <ThemeToggle />
      </div>
    </NavigationMenu>
  );
}

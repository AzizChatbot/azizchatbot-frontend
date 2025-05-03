"use client";

import React from "react";
import { ShineBorder } from "@/components/magicui/shine-border";
import { cn } from "@/lib/utils";

interface ShineFormContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const ShineFormContainer: React.FC<ShineFormContainerProps> = ({
  children,
  className,
}) => {
  return (
    <div className={cn("relative rounded-lg border p-6", className)}>
      <ShineBorder
        borderWidth={2}
        duration={10}
        shineColor={["#10b981", "#059669", "#047857", "#065f46"]}
      />
      {children}
    </div>
  );
};

export default ShineFormContainer;
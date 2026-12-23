"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "available" | "sold-out" | "featured" | "bestseller";
}

export function Badge({ className, variant = "available", ...props }: BadgeProps) {
  const variants = {
    available: "bg-beige text-brown-dark border border-brown/20",
    "sold-out": "border-brown/50 text-brown bg-transparent",
    featured: "bg-champagne/10 text-brown border border-champagne/30",
    bestseller: "bg-brown text-ivory",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium border transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

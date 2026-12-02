"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "../animations/Magnetic";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "cyan";
  size?: "sm" | "md" | "lg";
  magnetic?: boolean;
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  magnetic = false,
  className,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-bold transition-all rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";
  
  const variants = {
    primary: "bg-[#061e43] hover:bg-[#061e43]/90 text-[#fafcfd] shadow-md shadow-[#061e43]/20",
    secondary: "bg-white hover:bg-slate-100 text-[#061e43] border border-[#061e43]/15",
    outline: "bg-transparent border border-[#061e43]/25 hover:bg-[#061e43]/5 text-[#061e43]",
    ghost: "bg-transparent hover:bg-[#061e43]/5 text-[#061e43]",
    cyan: "bg-[#061e43] hover:bg-[#061e43]/90 text-[#fafcfd] shadow-md shadow-[#061e43]/20",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const buttonElement = (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );

  if (magnetic) {
    return <Magnetic>{buttonElement}</Magnetic>;
  }

  return buttonElement;
}

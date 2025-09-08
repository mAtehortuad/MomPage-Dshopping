import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import React from "react";

type Props = {
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
};

export function Button({ 
  className, 
  variant = "primary", 
  children,
  onClick,
  disabled,
  type = "button",
  "aria-label": ariaLabel,
  ...props 
}: Props){
  const base = "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed";
  const styles = {
    primary: "bg-[var(--brand-dark)] text-white hover:opacity-90 focus:ring-[var(--brand-primary)]",
    secondary: "bg-[var(--brand-primary)] text-[var(--brand-dark)] hover:brightness-95 focus:ring-[var(--brand-dark)]",
    ghost: "bg-transparent text-[var(--brand-dark)] hover:bg-black/5",
  }[variant];
  
  return (
    <motion.button 
      whileTap={{ scale: 0.98 }} 
      className={cn(base, styles, className)}
      onClick={onClick}
      disabled={disabled}
      type={type}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </motion.button>
  );
}

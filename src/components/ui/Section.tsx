import { cn } from "@/utils/cn";
import React from "react";

type Props = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
};

export function Section({ className, children, ...props }: Props) {
  return (
    <section className={cn("py-8 md:py-12", className)} {...props}>
      {children}
    </section>
  );
}

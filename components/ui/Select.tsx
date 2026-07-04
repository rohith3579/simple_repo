import { SelectHTMLAttributes } from "react";
import clsx from "clsx";

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={clsx(
        "w-full rounded-xl border border-card-border bg-background/60 px-3.5 py-2.5 text-base",
        "outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

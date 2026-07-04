import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
}

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition active:scale-[0.98]",
        variant === "primary" &&
          "bg-gradient-to-r from-accent to-accent-2 text-white shadow-sm hover:opacity-90",
        variant === "ghost" &&
          "border border-card-border bg-transparent hover:bg-card-border/30",
        className
      )}
      {...props}
    />
  );
}

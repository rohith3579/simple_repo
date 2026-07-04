import { InputHTMLAttributes } from "react";
import clsx from "clsx";

interface NumberInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  value: number | string;
  onValueChange: (value: string) => void;
  suffix?: string;
}

export function NumberInput({ value, onValueChange, suffix, className, ...props }: NumberInputProps) {
  return (
    <div className="relative">
      <input
        type="number"
        inputMode="decimal"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className={clsx(
          "w-full rounded-xl border border-card-border bg-background/60 px-3.5 py-2.5 text-base",
          "outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30",
          suffix && "pr-12",
          className
        )}
        {...props}
      />
      {suffix && (
        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-muted">
          {suffix}
        </span>
      )}
    </div>
  );
}

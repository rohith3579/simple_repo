import { ReactNode } from "react";
import clsx from "clsx";

export function ResultStat({
  label,
  value,
  emphasis = false,
  suffix,
}: {
  label: string;
  value: ReactNode;
  emphasis?: boolean;
  suffix?: string;
}) {
  return (
    <div
      className={clsx(
        "rounded-xl border border-card-border p-4",
        emphasis
          ? "bg-gradient-to-br from-accent/10 to-accent-2/10"
          : "bg-background/40"
      )}
    >
      <div className="text-xs font-medium uppercase tracking-wide text-muted">{label}</div>
      <div
        className={clsx(
          "mt-1 font-semibold tabular-nums",
          emphasis ? "text-2xl text-accent" : "text-lg"
        )}
      >
        {value}
        {suffix && <span className="ml-1 text-sm font-normal text-muted">{suffix}</span>}
      </div>
    </div>
  );
}

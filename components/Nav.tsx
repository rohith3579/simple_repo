import Link from "next/link";
import { Calculator } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CommandPalette } from "@/components/CommandPalette";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-card-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-white">
            <Calculator size={16} />
          </span>
          <span className="hidden sm:inline">Calculator Hub</span>
        </Link>
        <div className="flex-1" />
        <CommandPalette />
        <ThemeToggle />
      </div>
    </header>
  );
}

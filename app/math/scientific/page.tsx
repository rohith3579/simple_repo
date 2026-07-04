"use client";

import { useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Button } from "@/components/ui/Button";
import { evaluateExpression } from "@/lib/calc/math";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("math", "scientific")!;

const BUTTONS: { label: string; insert: string }[] = [
  { label: "(", insert: "(" },
  { label: ")", insert: ")" },
  { label: "sin", insert: "sin(" },
  { label: "cos", insert: "cos(" },
  { label: "tan", insert: "tan(" },
  { label: "√", insert: "sqrt(" },
  { label: "7", insert: "7" },
  { label: "8", insert: "8" },
  { label: "9", insert: "9" },
  { label: "÷", insert: "/" },
  { label: "log", insert: "log(" },
  { label: "4", insert: "4" },
  { label: "5", insert: "5" },
  { label: "6", insert: "6" },
  { label: "×", insert: "*" },
  { label: "ln", insert: "ln(" },
  { label: "1", insert: "1" },
  { label: "2", insert: "2" },
  { label: "3", insert: "3" },
  { label: "−", insert: "-" },
  { label: "π", insert: "pi" },
  { label: "0", insert: "0" },
  { label: ".", insert: "." },
  { label: "^", insert: "^" },
  { label: "+", insert: "+" },
];

export default function ScientificCalculatorPage() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState<{ value?: number; error?: string } | null>(null);
  const [history, setHistory] = useState<{ expression: string; value: number }[]>([]);

  function insert(token: string) {
    setExpression((prev) => prev + token);
  }

  function evaluate() {
    try {
      const value = evaluateExpression(expression);
      setResult({ value });
      setHistory((h) => [{ expression, value }, ...h].slice(0, 6));
    } catch (e) {
      setResult({ error: e instanceof Error ? e.message : "Invalid expression" });
    }
  }

  function clear() {
    setExpression("");
    setResult(null);
  }

  return (
    <CalculatorShell
      domain="math"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-4">
          <input
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && evaluate()}
            placeholder="Type or tap an expression, e.g. sin(pi/2) + 2^3"
            className="w-full rounded-xl border border-card-border bg-background/60 px-3.5 py-3 font-mono text-lg outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
          <div className="grid grid-cols-5 gap-2">
            {BUTTONS.map((b) => (
              <button
                key={b.label}
                onClick={() => insert(b.insert)}
                className="rounded-lg border border-card-border bg-card/60 py-2.5 text-sm font-medium transition hover:border-accent/40 hover:bg-accent/10"
              >
                {b.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button onClick={evaluate} className="flex-1">
              Evaluate
            </Button>
            <Button variant="ghost" onClick={clear}>
              Clear
            </Button>
          </div>
        </div>
      }
      results={
        <div className="space-y-4">
          {result?.error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500">
              {result.error}
            </div>
          )}
          {result?.value !== undefined && (
            <div className="rounded-xl border border-card-border bg-gradient-to-br from-accent/10 to-accent-2/10 p-4">
              <div className="text-xs font-medium uppercase tracking-wide text-muted">Result</div>
              <div className="mt-1 break-all font-mono text-2xl font-semibold text-accent">
                {result.value}
              </div>
            </div>
          )}
          {history.length > 0 && (
            <div>
              <div className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">
                Recent
              </div>
              <div className="space-y-1.5">
                {history.map((h, i) => (
                  <button
                    key={i}
                    onClick={() => setExpression(h.expression)}
                    className="flex w-full items-center justify-between rounded-lg border border-card-border px-3 py-2 text-left text-sm transition hover:border-accent/40"
                  >
                    <span className="truncate font-mono text-muted">{h.expression}</span>
                    <span className="ml-2 font-mono font-medium">{h.value}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {!result && history.length === 0 && (
            <p className="text-sm text-muted">
              Supports + − × ÷ ^ % parentheses, sin/cos/tan, asin/acos/atan, sqrt, log, ln, abs,
              exp, and constants pi &amp; e.
            </p>
          )}
        </div>
      }
    />
  );
}

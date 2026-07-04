"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { ResultStat } from "@/components/ui/ResultStat";
import { solveQuadratic } from "@/lib/calc/math";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("math", "quadratic-solver")!;

export default function QuadraticSolverPage() {
  const [a, setA] = useState("1");
  const [b, setB] = useState("-3");
  const [c, setC] = useState("2");

  const result = useMemo(() => {
    const av = parseFloat(a);
    const bv = parseFloat(b);
    const cv = parseFloat(c);
    if (!Number.isFinite(av) || !Number.isFinite(bv) || !Number.isFinite(cv)) return null;
    return solveQuadratic(av, bv, cv);
  }, [a, b, c]);

  return (
    <CalculatorShell
      domain="math"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <p className="text-sm text-muted">
            For <span className="font-mono">ax² + bx + c = 0</span>
          </p>
          <div className="grid grid-cols-3 gap-4">
            <Field label="a">
              <NumberInput value={a} onValueChange={setA} />
            </Field>
            <Field label="b">
              <NumberInput value={b} onValueChange={setB} />
            </Field>
            <Field label="c">
              <NumberInput value={c} onValueChange={setC} />
            </Field>
          </div>
        </div>
      }
      results={
        !result ? (
          <p className="text-sm text-muted">Enter valid coefficients.</p>
        ) : result.kind === "none" ? (
          <p className="text-sm text-muted">Not a valid equation (a and b cannot both be zero).</p>
        ) : result.kind === "linear" ? (
          <ResultStat label="Linear equation — single root" value={result.root.toFixed(4)} emphasis />
        ) : result.kind === "real" ? (
          <div className="grid grid-cols-2 gap-4">
            <ResultStat label="x₁" value={result.roots[0].toFixed(4)} emphasis />
            <ResultStat label="x₂" value={result.roots[1].toFixed(4)} emphasis />
          </div>
        ) : result.kind === "repeated" ? (
          <ResultStat label="Repeated root" value={result.root.toFixed(4)} emphasis />
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <ResultStat
              label="x₁"
              value={`${result.real.toFixed(4)} + ${result.imag.toFixed(4)}i`}
              emphasis
            />
            <ResultStat
              label="x₂"
              value={`${result.real.toFixed(4)} − ${result.imag.toFixed(4)}i`}
              emphasis
            />
          </div>
        )
      }
    />
  );
}

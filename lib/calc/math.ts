// Safe recursive-descent expression evaluator — no eval()/Function().
// Grammar: expr := term (('+'|'-') term)*
//          term := factor (('*'|'/'|'%') factor)*
//          factor := unary ('^' unary)*
//          unary := ('-'|'+') unary | primary
//          primary := NUMBER | CONST | FUNC '(' expr ')' | '(' expr ')'
const FUNCS: Record<string, (x: number) => number> = {
  sin: (x) => Math.sin(x),
  cos: (x) => Math.cos(x),
  tan: (x) => Math.tan(x),
  asin: (x) => Math.asin(x),
  acos: (x) => Math.acos(x),
  atan: (x) => Math.atan(x),
  sqrt: (x) => Math.sqrt(x),
  log: (x) => Math.log10(x),
  ln: (x) => Math.log(x),
  abs: (x) => Math.abs(x),
  exp: (x) => Math.exp(x),
};

const CONSTS: Record<string, number> = {
  pi: Math.PI,
  e: Math.E,
};

class Parser {
  private pos = 0;
  constructor(private src: string) {}

  private peek() {
    return this.src[this.pos];
  }

  private skipSpace() {
    while (this.pos < this.src.length && /\s/.test(this.src[this.pos])) this.pos++;
  }

  parse(): number {
    this.skipSpace();
    const value = this.parseExpr();
    this.skipSpace();
    if (this.pos < this.src.length) {
      throw new Error(`Unexpected character at position ${this.pos}: "${this.peek()}"`);
    }
    return value;
  }

  private parseExpr(): number {
    let value = this.parseTerm();
    this.skipSpace();
    while (this.peek() === "+" || this.peek() === "-") {
      const op = this.peek();
      this.pos++;
      const rhs = this.parseTerm();
      value = op === "+" ? value + rhs : value - rhs;
      this.skipSpace();
    }
    return value;
  }

  private parseTerm(): number {
    let value = this.parseFactor();
    this.skipSpace();
    while (this.peek() === "*" || this.peek() === "/" || this.peek() === "%") {
      const op = this.peek();
      this.pos++;
      const rhs = this.parseFactor();
      if (op === "*") value = value * rhs;
      else if (op === "/") value = value / rhs;
      else value = value % rhs;
      this.skipSpace();
    }
    return value;
  }

  private parseFactor(): number {
    let value = this.parseUnary();
    this.skipSpace();
    while (this.peek() === "^") {
      this.pos++;
      const rhs = this.parseUnary();
      value = Math.pow(value, rhs);
      this.skipSpace();
    }
    return value;
  }

  private parseUnary(): number {
    this.skipSpace();
    if (this.peek() === "-") {
      this.pos++;
      return -this.parseUnary();
    }
    if (this.peek() === "+") {
      this.pos++;
      return this.parseUnary();
    }
    return this.parsePrimary();
  }

  private parsePrimary(): number {
    this.skipSpace();
    const ch = this.peek();

    if (ch === "(") {
      this.pos++;
      const value = this.parseExpr();
      this.skipSpace();
      if (this.peek() !== ")") throw new Error("Expected closing parenthesis");
      this.pos++;
      return value;
    }

    if (/[0-9.]/.test(ch)) {
      const start = this.pos;
      while (this.pos < this.src.length && /[0-9.]/.test(this.src[this.pos])) this.pos++;
      const numStr = this.src.slice(start, this.pos);
      const value = parseFloat(numStr);
      if (Number.isNaN(value)) throw new Error(`Invalid number: "${numStr}"`);
      return value;
    }

    if (/[a-zA-Z]/.test(ch)) {
      const start = this.pos;
      while (this.pos < this.src.length && /[a-zA-Z]/.test(this.src[this.pos])) this.pos++;
      const name = this.src.slice(start, this.pos);
      this.skipSpace();
      if (this.peek() === "(") {
        this.pos++;
        const arg = this.parseExpr();
        this.skipSpace();
        if (this.peek() !== ")") throw new Error("Expected closing parenthesis");
        this.pos++;
        const fn = FUNCS[name.toLowerCase()];
        if (!fn) throw new Error(`Unknown function: "${name}"`);
        return fn(arg);
      }
      const constVal = CONSTS[name.toLowerCase()];
      if (constVal === undefined) throw new Error(`Unknown identifier: "${name}"`);
      return constVal;
    }

    throw new Error(`Unexpected character at position ${this.pos}: "${ch ?? "<end>"}"`);
  }
}

export function evaluateExpression(expression: string): number {
  if (!expression.trim()) throw new Error("Empty expression");
  const result = new Parser(expression).parse();
  if (!Number.isFinite(result)) throw new Error("Result is not a finite number");
  return result;
}

// --- Percentage ---
export function percentOf(percent: number, of: number) {
  return (percent / 100) * of;
}

export function whatPercent(x: number, ofY: number) {
  return (x / ofY) * 100;
}

export function percentChange(from: number, to: number) {
  return ((to - from) / Math.abs(from)) * 100;
}

// --- Quadratic ---
export type QuadraticRoots =
  | { kind: "real"; roots: [number, number] }
  | { kind: "repeated"; root: number }
  | { kind: "complex"; real: number; imag: number }
  | { kind: "linear"; root: number }
  | { kind: "none" };

export function solveQuadratic(a: number, b: number, c: number): QuadraticRoots {
  if (a === 0) {
    if (b === 0) return { kind: "none" };
    return { kind: "linear", root: -c / b };
  }
  const discriminant = b * b - 4 * a * c;
  if (discriminant > 0) {
    const sqrtD = Math.sqrt(discriminant);
    return { kind: "real", roots: [(-b + sqrtD) / (2 * a), (-b - sqrtD) / (2 * a)] };
  }
  if (discriminant === 0) {
    return { kind: "repeated", root: -b / (2 * a) };
  }
  const real = -b / (2 * a);
  const imag = Math.sqrt(-discriminant) / (2 * a);
  return { kind: "complex", real, imag };
}

// --- Unit conversion ---
export type UnitCategory = "length" | "weight" | "temperature" | "volume";

export const UNIT_OPTIONS: Record<UnitCategory, { value: string; label: string }[]> = {
  length: [
    { value: "m", label: "Meters" },
    { value: "km", label: "Kilometers" },
    { value: "cm", label: "Centimeters" },
    { value: "mm", label: "Millimeters" },
    { value: "mi", label: "Miles" },
    { value: "yd", label: "Yards" },
    { value: "ft", label: "Feet" },
    { value: "in", label: "Inches" },
  ],
  weight: [
    { value: "kg", label: "Kilograms" },
    { value: "g", label: "Grams" },
    { value: "lb", label: "Pounds" },
    { value: "oz", label: "Ounces" },
    { value: "ton", label: "Metric tons" },
  ],
  volume: [
    { value: "l", label: "Liters" },
    { value: "ml", label: "Milliliters" },
    { value: "gal", label: "US Gallons" },
    { value: "qt", label: "US Quarts" },
    { value: "cup", label: "US Cups" },
  ],
  temperature: [
    { value: "c", label: "Celsius" },
    { value: "f", label: "Fahrenheit" },
    { value: "k", label: "Kelvin" },
  ],
};

// Base units: length -> meters, weight -> kg, volume -> liters
const LENGTH_TO_M: Record<string, number> = {
  m: 1,
  km: 1000,
  cm: 0.01,
  mm: 0.001,
  mi: 1609.344,
  yd: 0.9144,
  ft: 0.3048,
  in: 0.0254,
};

const WEIGHT_TO_KG: Record<string, number> = {
  kg: 1,
  g: 0.001,
  lb: 0.45359237,
  oz: 0.028349523125,
  ton: 1000,
};

const VOLUME_TO_L: Record<string, number> = {
  l: 1,
  ml: 0.001,
  gal: 3.785411784,
  qt: 0.946352946,
  cup: 0.2365882365,
};

function convertTemperature(value: number, from: string, to: string) {
  let celsius: number;
  if (from === "c") celsius = value;
  else if (from === "f") celsius = ((value - 32) * 5) / 9;
  else celsius = value - 273.15;

  if (to === "c") return celsius;
  if (to === "f") return (celsius * 9) / 5 + 32;
  return celsius + 273.15;
}

export function convertUnit(
  value: number,
  from: string,
  to: string,
  category: UnitCategory
): number {
  if (category === "temperature") return convertTemperature(value, from, to);
  const table =
    category === "length" ? LENGTH_TO_M : category === "weight" ? WEIGHT_TO_KG : VOLUME_TO_L;
  const base = value * table[from];
  return base / table[to];
}

// --- Ohm's law ---
export type OhmField = "voltage" | "current" | "resistance" | "power";

export function solveOhmsLaw(
  known: Partial<Record<OhmField, number>>
): Record<OhmField, number> | null {
  let { voltage: v, current: i, resistance: r, power: p } = known;

  if (v === undefined && i !== undefined && r !== undefined) v = i * r;
  else if (v === undefined && p !== undefined && i !== undefined) v = p / i;
  else if (v === undefined && p !== undefined && r !== undefined) v = Math.sqrt(p * r);

  if (i === undefined && v !== undefined && r !== undefined) i = v / r;
  else if (i === undefined && p !== undefined && v !== undefined) i = p / v;
  else if (i === undefined && p !== undefined && r !== undefined) i = Math.sqrt(p / r);

  if (r === undefined && v !== undefined && i !== undefined) r = v / i;
  else if (r === undefined && v !== undefined && p !== undefined) r = (v * v) / p;
  else if (r === undefined && p !== undefined && i !== undefined) r = p / (i * i);

  if (p === undefined && v !== undefined && i !== undefined) p = v * i;
  else if (p === undefined && v !== undefined && r !== undefined) p = (v * v) / r;
  else if (p === undefined && i !== undefined && r !== undefined) p = i * i * r;

  if (v === undefined || i === undefined || r === undefined || p === undefined) return null;
  return { voltage: v, current: i, resistance: r, power: p };
}

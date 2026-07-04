import {
  Landmark,
  TrendingUp,
  Percent,
  PiggyBank,
  Tag,
  Scale,
  Flame,
  Activity,
  Ruler,
  Droplet,
  Sigma,
  SquareFunction,
  ArrowLeftRight,
  Zap,
  Cake,
  CalendarRange,
  Timer,
  CalendarCheck,
  type LucideIcon,
} from "lucide-react";

export type Domain = "finance" | "health" | "math" | "datetime";

export interface CalculatorMeta {
  domain: Domain;
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  icon: LucideIcon;
}

export const DOMAIN_META: Record<Domain, { label: string; description: string; gradient: string }> = {
  finance: {
    label: "Finance",
    description: "Loans, interest, investments & everyday money math",
    gradient: "from-emerald-500 to-teal-500",
  },
  health: {
    label: "Health & Fitness",
    description: "Body metrics, energy needs & wellness estimates",
    gradient: "from-rose-500 to-pink-500",
  },
  math: {
    label: "Math & Science",
    description: "Scientific computation, conversions & physics",
    gradient: "from-indigo-500 to-blue-500",
  },
  datetime: {
    label: "Date & Time",
    description: "Ages, durations, countdowns & business days",
    gradient: "from-amber-500 to-orange-500",
  },
};

export const CALCULATORS: CalculatorMeta[] = [
  {
    domain: "finance",
    slug: "loan-emi",
    title: "Loan / EMI Calculator",
    description: "Monthly installment, total interest & payment for any loan",
    keywords: ["loan", "emi", "mortgage", "installment", "amortization"],
    icon: Landmark,
  },
  {
    domain: "finance",
    slug: "compound-interest",
    title: "Compound Interest Calculator",
    description: "Maturity value with custom compounding frequency",
    keywords: ["compound", "interest", "growth", "maturity"],
    icon: TrendingUp,
  },
  {
    domain: "finance",
    slug: "simple-interest",
    title: "Simple Interest Calculator",
    description: "Quick interest and total payable amount",
    keywords: ["simple", "interest"],
    icon: Percent,
  },
  {
    domain: "finance",
    slug: "sip-investment",
    title: "SIP / Investment Returns",
    description: "Future value of recurring monthly investments",
    keywords: ["sip", "investment", "mutual fund", "returns", "future value"],
    icon: PiggyBank,
  },
  {
    domain: "finance",
    slug: "discount-tax",
    title: "Discount & Sales Tax Calculator",
    description: "Final price after discount and tax",
    keywords: ["discount", "tax", "sale", "price", "shopping"],
    icon: Tag,
  },
  {
    domain: "health",
    slug: "bmi",
    title: "BMI Calculator",
    description: "Body Mass Index and weight category",
    keywords: ["bmi", "body mass index", "weight"],
    icon: Scale,
  },
  {
    domain: "health",
    slug: "bmr-calories",
    title: "BMR & Calorie Calculator",
    description: "Daily energy needs using the Mifflin-St Jeor equation",
    keywords: ["bmr", "tdee", "calories", "metabolism", "diet"],
    icon: Flame,
  },
  {
    domain: "health",
    slug: "body-fat",
    title: "Body Fat Percentage",
    description: "US Navy method using waist, neck & height",
    keywords: ["body fat", "navy method", "composition"],
    icon: Activity,
  },
  {
    domain: "health",
    slug: "ideal-weight",
    title: "Ideal Weight Calculator",
    description: "Healthy weight range using the Devine formula",
    keywords: ["ideal weight", "devine formula"],
    icon: Ruler,
  },
  {
    domain: "health",
    slug: "water-intake",
    title: "Water Intake Calculator",
    description: "Recommended daily water based on weight & activity",
    keywords: ["water", "hydration", "intake"],
    icon: Droplet,
  },
  {
    domain: "math",
    slug: "scientific",
    title: "Scientific Calculator",
    description: "Full expression calculator with trig, log & more",
    keywords: ["scientific", "calculator", "trig", "log", "expression"],
    icon: Sigma,
  },
  {
    domain: "math",
    slug: "percentage",
    title: "Percentage Calculator",
    description: "X% of Y, what percent, and percent change",
    keywords: ["percentage", "percent", "change"],
    icon: Percent,
  },
  {
    domain: "math",
    slug: "quadratic-solver",
    title: "Quadratic Equation Solver",
    description: "Roots of ax² + bx + c, real or complex",
    keywords: ["quadratic", "equation", "roots", "algebra"],
    icon: SquareFunction,
  },
  {
    domain: "math",
    slug: "unit-converter",
    title: "Unit Converter",
    description: "Length, weight, volume & temperature conversions",
    keywords: ["unit", "converter", "length", "weight", "temperature", "volume"],
    icon: ArrowLeftRight,
  },
  {
    domain: "math",
    slug: "ohms-law",
    title: "Ohm's Law Calculator",
    description: "Solve for voltage, current, resistance or power",
    keywords: ["ohms law", "voltage", "current", "resistance", "power", "circuit"],
    icon: Zap,
  },
  {
    domain: "datetime",
    slug: "age-calculator",
    title: "Age Calculator",
    description: "Exact age in years, months & days from your birthdate",
    keywords: ["age", "birthday", "birthdate"],
    icon: Cake,
  },
  {
    domain: "datetime",
    slug: "date-difference",
    title: "Date Difference Calculator",
    description: "Duration between two dates in days, weeks, months & years",
    keywords: ["date difference", "duration", "days between"],
    icon: CalendarRange,
  },
  {
    domain: "datetime",
    slug: "countdown",
    title: "Countdown Timer",
    description: "Live countdown to any future date & time",
    keywords: ["countdown", "timer", "event"],
    icon: Timer,
  },
  {
    domain: "datetime",
    slug: "workdays",
    title: "Work Days Calculator",
    description: "Business days between two dates, weekends excluded",
    keywords: ["workdays", "business days", "weekdays"],
    icon: CalendarCheck,
  },
];

export function findCalculator(domain: string, slug: string) {
  return CALCULATORS.find((c) => c.domain === domain && c.slug === slug);
}

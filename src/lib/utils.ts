import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

export function getActivityColor(activity: string): string {
  const map: Record<string, string> = {
    Low: "text-sand/50",
    Moderate: "text-atmo-blue",
    High: "text-copper",
    "Very High": "text-muted-orange",
  };
  return map[activity] || "text-sand";
}

export function getActivityBg(activity: string): string {
  const map: Record<string, string> = {
    Low: "bg-sand/10",
    Moderate: "bg-atmo-blue/20",
    High: "bg-copper/20",
    "Very High": "bg-muted-orange/20",
  };
  return map[activity] || "bg-sand/10";
}

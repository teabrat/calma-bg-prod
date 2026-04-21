import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const EUR_TO_USD = 1.08;

export function formatEUR(cents: number): string {
  return `€${(cents / 100).toFixed(2)}`;
}

export function formatUSD(cents: number): string {
  return `$${((cents / 100) * EUR_TO_USD).toFixed(2)}`;
}

export function formatPriceDual(cents: number): string {
  return `${formatEUR(cents)} (≈ ${formatUSD(cents)})`;
}

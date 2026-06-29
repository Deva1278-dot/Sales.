import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatCategory(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getStockStatus(stock: number): {
  label: string;
  variant: "in-stock" | "low-stock" | "out-of-stock";
} {
  if (stock <= 0) return { label: "Out of Stock", variant: "out-of-stock" };
  if (stock <= 10) return { label: "Low Stock", variant: "low-stock" };
  return { label: "In Stock", variant: "in-stock" };
}

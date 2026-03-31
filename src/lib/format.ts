import { Transaction } from "@/types";

export function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function formatAmountForList(transaction: Transaction): string {
  if (transaction.type === "payment") {
    return `+${formatCurrency(transaction.amount)}`;
  }

  return formatCurrency(transaction.amount);
}

function startOfDay(date: Date): Date {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function formatDateForList(dateValue: string, now = new Date()): string {
  const transactionDate = new Date(dateValue);
  const diffInDays = Math.floor(
    (startOfDay(now).getTime() - startOfDay(transactionDate).getTime()) /
      (1000 * 60 * 60 * 24)
  );

  if (diffInDays >= 0 && diffInDays <= 6) {
    return transactionDate.toLocaleDateString("en-US", { weekday: "long" });
  }

  return transactionDate.toLocaleDateString("en-US", {
    year: "2-digit",
    month: "numeric",
    day: "numeric",
  });
}

export function formatDateForDetail(dateValue: string): string {
  return new Date(dateValue).toLocaleString("en-US", {
    year: "2-digit",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

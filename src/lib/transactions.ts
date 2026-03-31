import rawTransactions from "@/data/transactions.json";
import { Transaction } from "@/types";

const transactions = [...(rawTransactions as Transaction[])].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

export function getTransactions(limit = 10): Transaction[] {
  return transactions.slice(0, limit);
}

export function getTransactionById(id: string): Transaction | undefined {
  return transactions.find((transaction) => transaction.id === id);
}

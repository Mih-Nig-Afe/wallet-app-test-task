export type TransactionType = "payment" | "credit";

export type TransactionStatus = "approved" | "pending";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  name: string;
  description: string;
  date: string;
  pending: boolean;
  authorizedUser?: string;
  status: TransactionStatus;
  cardName: string;
  icon: string;
}

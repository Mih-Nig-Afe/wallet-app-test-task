import Link from "next/link";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { formatCurrency, formatDateForDetail } from "@/lib/format";
import { getTransactionById } from "@/lib/transactions";

export default async function TransactionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const transaction = getTransactionById(id);

  if (!transaction) {
    notFound();
  }

  return (
    <main className="screen detail-screen">
      <header className="detail-nav">
        <Link href="/" className="back-link" aria-label="Back to transactions">
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
      </header>

      <section className="detail-amount-block">
        <p className="detail-amount">{formatCurrency(transaction.amount)}</p>
        <p className="detail-name">{transaction.name}</p>
        <p className="detail-date">{formatDateForDetail(transaction.date)}</p>
      </section>

      <section className="panel detail-card">
        <p className="detail-status">
          Status: {transaction.status === "approved" ? "Approved" : "Pending"}
        </p>
        <p className="detail-card-name">{transaction.cardName}</p>

        <div className="detail-divider" />

        <div className="detail-row">
          <span>Total</span>
          <strong>{formatCurrency(transaction.amount)}</strong>
        </div>

        <div className="detail-meta">
          <div className="detail-row">
            <span>Type</span>
            <span>{transaction.type === "payment" ? "Payment" : "Credit"}</span>
          </div>
          <div className="detail-row">
            <span>Description</span>
            <span>
              {transaction.pending ? "Pending - " : ""}
              {transaction.description}
            </span>
          </div>
          {transaction.authorizedUser ? (
            <div className="detail-row">
              <span>Authorized User</span>
              <span>{transaction.authorizedUser}</span>
            </div>
          ) : null}
          <div className="detail-row">
            <span>Date</span>
            <span>{formatDateForDetail(transaction.date)}</span>
          </div>
        </div>
      </section>
    </main>
  );
}

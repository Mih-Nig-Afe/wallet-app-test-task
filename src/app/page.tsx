import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { calculateDailyPoints, formatDailyPoints } from "@/lib/daily-points";
import {
  formatAmountForList,
  formatCurrency,
  formatDateForList,
} from "@/lib/format";
import { getIcon, getIconBackground } from "@/lib/icons";
import { getTransactions } from "@/lib/transactions";

export const dynamic = "force-dynamic";

const CARD_LIMIT = 1500;

export default function TransactionsListPage() {
  const transactions = getTransactions(10);
  const cardBalance = Number((Math.random() * CARD_LIMIT).toFixed(2));
  const available = Number((CARD_LIMIT - cardBalance).toFixed(2));
  const dailyPoints = formatDailyPoints(calculateDailyPoints(new Date()));

  return (
    <main className="screen">
      <section className="summary-grid">
        <article className="panel">
          <p className="label">Card Balance</p>
          <p className="balance">{formatCurrency(cardBalance)}</p>
          <p className="subtext">{formatCurrency(available)} Available</p>
        </article>

        <article className="panel panel-due">
          <p className="label">No Payment Due</p>
          <p className="subtext">You&apos;ve paid your balance</p>
          <span className="due-icon" aria-hidden>
            <FontAwesomeIcon icon={faCircleCheck} />
          </span>
        </article>
      </section>

      <section className="panel panel-points">
        <p className="label">Daily Points</p>
        <p className="points-value">{dailyPoints}</p>
      </section>

      <section className="panel panel-transactions">
        <h1 className="section-title">Latest Transactions</h1>
        <ul className="transaction-list">
          {transactions.map((transaction) => (
            <li key={transaction.id}>
              <Link
                href={`/transactions/${transaction.id}`}
                aria-label={`Open transaction ${transaction.name}`}
                className="transaction-row"
              >
                <span
                  className="transaction-icon"
                  style={{ background: getIconBackground(transaction.id) }}
                >
                  <FontAwesomeIcon icon={getIcon(transaction.icon)} />
                </span>

                <span className="transaction-body">
                  <span className="transaction-top">
                    <span className="transaction-name">{transaction.name}</span>
                    <span
                      className={`transaction-amount${transaction.type === "payment" ? " payment" : ""}`}
                    >
                      {formatAmountForList(transaction)}
                    </span>
                  </span>

                  <span className="transaction-description">
                    {transaction.pending ? "Pending - " : ""}
                    {transaction.description}
                  </span>

                  <span className="transaction-meta">
                    {transaction.authorizedUser
                      ? `${transaction.authorizedUser} • `
                      : ""}
                    {formatDateForList(transaction.date)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

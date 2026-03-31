import Link from "next/link";

export default function NotFound() {
  return (
    <main className="screen" style={{ display: "grid", placeItems: "center", textAlign: "center" }}>
      <section className="panel" style={{ maxWidth: 280 }}>
        <p style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Transaction not found</p>
        <Link href="/" style={{ color: "#2f66ac", textDecoration: "none" }}>
          Back to transactions
        </Link>
      </section>
    </main>
  );
}

// src/pages/MyTransactions.jsx
import { useEffect, useState } from "react";

export default function MyTransactions({ user, onBack }) {
  const [txs, setTxs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const role = user?.role; // "seller" | "buyer"
  const userId = user?.uid;

  useEffect(() => {
    async function fetchTxs() {
      if (!role || !userId) return;
      try {
        setLoading(true);
        setError("");

        const endpoint =
          role === "seller"
            ? "/api/buyer-transactions-seller"
            : "/api/buyer-transactions-buyer";

        const res = await fetch(endpoint, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        const json = await res.json();
        console.log("MY TRANSACTIONS:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load transactions.");
          return;
        }

        setTxs(json.transactions || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading transactions.");
      } finally {
        setLoading(false);
      }
    }

    fetchTxs();
  }, [role, userId]);

  const headingPrefix =
    role === "seller" ? "Seller" : role === "buyer" ? "Buyer" : "Account";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              {headingPrefix} · Transactions
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              My transactions
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Your recent payments and wallet transactions on AMAC Marketplace.
            </p>
            {error && (
              <p className="mt-1 text-[11px] text-amber-200">
                {error}
              </p>
            )}
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back to dashboard
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-4">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">
              Recent transactions
            </h2>
            <span className="text-[11px] text-slate-500">
              Latest records for your account
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Reference</th>
                  <th className="text-left py-2.5 px-4">Type</th>
                  <th className="text-right py-2.5 px-4">Amount</th>
                  <th className="text-right py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading…
                    </td>
                  </tr>
                ) : txs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No transactions found.
                    </td>
                  </tr>
                ) : (
                  txs.map((t, idx) => (
                    <tr key={t.id || t.reference || idx} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {t.reference || t.id || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600">
                        {t.type || t.category || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-900">
                        {t.amount != null
                          ? `${t.currency || "KES"} ${t.amount.toLocaleString()}`
                          : "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs">
                        <StatusPill status={t.status} />
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        {formatDate(t.createdAt || t.date)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

function StatusPill({ status }) {
  const s = (status || "").toLowerCase();
  let cls = "bg-slate-100 text-slate-700";
  if (s === "completed" || s === "success" || s === "paid")
    cls = "bg-emerald-50 text-emerald-700";
  else if (s === "pending")
    cls = "bg-amber-50 text-amber-700";
  else if (s === "failed" || s === "error")
    cls = "bg-rose-50 text-rose-700";

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${cls}`}>
      {status || "—"}
    </span>
  );
}

function formatDate(value) {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? String(value)
    : d.toLocaleString("en-KE");
}

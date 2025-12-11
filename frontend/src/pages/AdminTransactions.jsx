// src/pages/AdminTransactions.jsx
import { useEffect, useState } from "react";

export default function AdminTransactions({ onBack }) {
  const [txs, setTxs] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    volume: 0,
    currency: "KES",
    completed: 0,
    pending: 0,
    failed: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/admin-all-transactions");
        const json = await res.json();
        console.log("ADMIN ALL TRANSACTIONS:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load transactions.");
          return;
        }

        setTxs(json.transactions || []);
        setStats({
          total: json.total || (json.transactions || []).length || 0,
          volume: json.totalVolume || 0,
          currency: json.currency || "KES",
          completed: json.completed || 0,
          pending: json.pending || 0,
          failed: json.failed || 0,
        });
      } catch (err) {
        console.error(err);
        setError("Network error loading transactions.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const { total, volume, currency, completed, pending, failed } = stats;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Transactions
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              All transactions
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Platform-wide payment and wallet transactions across buyers and sellers.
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
            ← Back to admin dashboard
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Summary cards */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <SummaryCard
            label="Total transactions"
            value={loading ? "…" : total}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryCard
            label="Completed"
            value={loading ? "…" : completed}
            color="bg-emerald-100 text-emerald-700"
          />
          <SummaryCard
            label="Pending"
            value={loading ? "…" : pending}
            color="bg-amber-100 text-amber-800"
          />
          <SummaryCard
            label="Failed"
            value={loading ? "…" : failed}
            color="bg-rose-100 text-rose-800"
          />
        </section>

        {/* Volume chip */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 px-4 sm:px-6 py-3 flex items-center justify-between text-xs">
          <p className="text-slate-600">
            Total platform volume
          </p>
          <p className="text-sm font-semibold text-slate-900">
            {loading
              ? "…"
              : volume
              ? `${currency} ${volume.toLocaleString()}`
              : "—"}
          </p>
        </section>

        {/* Transactions table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">
              Transactions
            </h2>
            <span className="text-[11px] text-slate-500">
              Latest records · Read only
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Ref</th>
                  <th className="text-left py-2.5 px-4">User</th>
                  <th className="text-left py-2.5 px-4">Role</th>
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
                      colSpan={7}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading…
                    </td>
                  </tr>
                ) : txs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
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
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {t.userEmail || t.email || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600">
                        {t.role || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600">
                        {t.type || t.category || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-900">
                        {t.amount != null
                          ? `${t.currency || currency} ${t.amount.toLocaleString()}`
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

function SummaryCard({ label, value, color }) {
  return (
    <div
      className={`rounded-2xl shadow-sm border border-slate-100 px-4 py-3 flex flex-col justify-between ${color}`}
    >
      <p className="text-[11px] uppercase tracking-wide opacity-80">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold">
        {value}
      </p>
    </div>
  );
}

function StatusPill({ status }) {
  const s = (status || "").toLowerCase();
  let cls = "bg-slate-100 text-slate-700";
  if (s === "completed" || s === "success")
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

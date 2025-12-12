// src/pages/AdminTransactionsAnalytics.jsx
import { useEffect, useState } from "react";

export default function AdminTransactionsAnalytics({ onBack }) {
  const [stats, setStats] = useState({
    totalPayments: 0,
    totalVolume: 0,
    currency: "KES",
    paidOrders: 0,
    pendingPayments: 0,
    failedPayments: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/admin-transactions-stats");
        const json = await res.json();
        console.log("ADMIN TRANSACTIONS STATS:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load transactions analytics.");
          return;
        }

        setStats({
          totalPayments: json.totalPayments || 0,
          totalVolume: json.totalVolume || 0,
          currency: json.currency || "KES",
          paidOrders: json.paidOrders || 0,
          pendingPayments: json.pendingPayments || 0,
          failedPayments: json.failedPayments || 0,
        });
      } catch (err) {
        console.error(err);
        setError("Network error loading transactions analytics.");
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const {
    totalPayments,
    totalVolume,
    currency,
    paidOrders,
    pendingPayments,
    failedPayments,
  } = stats;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Analytics
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Transactions overview
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              High-level overview of payments, order settlement, and platform volume.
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
            label="Total payments"
            value={loading ? "…" : totalPayments}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryCard
            label="Paid orders"
            value={loading ? "…" : paidOrders}
            color="bg-emerald-100 text-emerald-700"
          />
          <SummaryCard
            label="Pending payments"
            value={loading ? "…" : pendingPayments}
            color="bg-amber-100 text-amber-800"
          />
          <SummaryCard
            label="Failed payments"
            value={loading ? "…" : failedPayments}
            color="bg-rose-100 text-rose-800"
          />
        </section>

        {/* Volume table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">
              Volume & status breakdown
            </h2>
            <span className="text-[11px] text-slate-500">
              Snapshot view · Read only
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Metric</th>
                  <th className="text-right py-2.5 px-4">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={2}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading…
                    </td>
                  </tr>
                ) : (
                  <>
                    <Row
                      label="Total platform volume"
                      value={
                        totalVolume
                          ? `${currency} ${totalVolume.toLocaleString()}`
                          : "—"
                      }
                    />
                    <Row
                      label="Total payments"
                      value={totalPayments}
                    />
                    <Row
                      label="Paid orders"
                      value={paidOrders}
                    />
                    <Row
                      label="Pending payments"
                      value={pendingPayments}
                    />
                    <Row
                      label="Failed payments"
                      value={failedPayments}
                    />
                  </>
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

function Row({ label, value }) {
  return (
    <tr className="hover:bg-slate-50/70">
      <td className="py-2.5 px-4 text-xs text-slate-800">
        {label}
      </td>
      <td className="py-2.5 px-4 text-right text-xs text-slate-700">
        {value}
      </td>
    </tr>
  );
}

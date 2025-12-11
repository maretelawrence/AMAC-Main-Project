// src/pages/AdminAuctionsAnalytics.jsx
import { useEffect, useState } from "react";

export default function AdminAuctionsAnalytics({ onBack }) {
  const [stats, setStats] = useState({
    totalAuctions: 0,
    live: 0,
    scheduled: 0,
    closed: 0,
    canceled: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/admin-auctions-stats");
        const json = await res.json();
        console.log("ADMIN AUCTIONS STATS:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load auctions analytics.");
          return;
        }

        setStats({
          totalAuctions: json.totalAuctions || 0,
          live: json.live || 0,
          scheduled: json.scheduled || 0,
          closed: json.closed || 0,
          canceled: json.canceled || 0,
        });
      } catch (err) {
        console.error(err);
        setError("Network error loading auctions analytics.");
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const { totalAuctions, live, scheduled, closed, canceled } = stats;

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
              Auctions overview
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Snapshot of live, upcoming, closed, and canceled auctions.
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
            label="Total auctions"
            value={loading ? "…" : totalAuctions}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryCard
            label="Live"
            value={loading ? "…" : live}
            color="bg-emerald-100 text-emerald-700"
          />
          <SummaryCard
            label="Scheduled"
            value={loading ? "…" : scheduled}
            color="bg-sky-100 text-sky-700"
          />
          <SummaryCard
            label="Closed"
            value={loading ? "…" : closed}
            color="bg-slate-100 text-slate-800"
          />
        </section>

        {/* Status breakdown table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">
              Auctions by status
            </h2>
            <span className="text-[11px] text-slate-500">
              Snapshot view · Read only
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Count</th>
                  <th className="text-right py-2.5 px-4">% of total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading…
                    </td>
                  </tr>
                ) : totalAuctions === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No auctions found.
                    </td>
                  </tr>
                ) : (
                  [
                    ["Live", live],
                    ["Scheduled", scheduled],
                    ["Closed", closed],
                    ["Canceled", canceled],
                  ].map(([label, count]) => (
                    <tr key={label} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {label}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-700">
                        {count}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        {totalAuctions
                          ? `${((count / totalAuctions) * 100).toFixed(1)}%`
                          : "—"}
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

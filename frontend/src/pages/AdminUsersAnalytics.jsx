// src/pages/AdminUsersAnalytics.jsx
import { useEffect, useState } from "react";

export default function AdminUsersAnalytics({ onBack }) {
  const [stats, setStats] = useState({
    total: 0,
    admins: 0,
    sellers: 0,
    buyers: 0,
    warehouses: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/admin-users-stats");
        const json = await res.json();
        console.log("ADMIN USERS STATS:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load user analytics.");
          return;
        }

        setStats({
          total: json.total || 0,
          admins: json.admins || 0,
          sellers: json.sellers || 0,
          buyers: json.buyers || 0,
          warehouses: json.warehouses || 0,
        });
      } catch (err) {
        console.error(err);
        setError("Network error loading user analytics.");
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const { total, admins, sellers, buyers, warehouses } = stats;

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
              Users overview
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              High-level breakdown of user accounts by role across the marketplace.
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
            label="Total users"
            value={loading ? "…" : total}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryCard
            label="Admins"
            value={loading ? "…" : admins}
            color="bg-emerald-100 text-emerald-700"
          />
          <SummaryCard
            label="Sellers"
            value={loading ? "…" : sellers}
            color="bg-orange-100 text-orange-700"
          />
          <SummaryCard
            label="Buyers"
            value={loading ? "…" : buyers}
            color="bg-sky-100 text-sky-700"
          />
        </section>

        {/* Role breakdown table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">
              Users by role
            </h2>
            <span className="text-[11px] text-slate-500">
              Snapshot view · Read only
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Role</th>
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
                ) : total === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No users found.
                    </td>
                  </tr>
                ) : (
                  [
                    ["Admin", admins],
                    ["Seller", sellers],
                    ["Buyer", buyers],
                    ["Warehouse", warehouses],
                  ].map(([roleLabel, count]) => (
                    <tr key={roleLabel} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {roleLabel}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-700">
                        {count}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        {total ? `${((count / total) * 100).toFixed(1)}%` : "—"}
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

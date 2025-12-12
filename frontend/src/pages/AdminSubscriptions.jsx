// src/pages/AdminSubscriptions.jsx
import { useEffect, useState } from "react";

export default function AdminSubscriptions({ onBack }) {
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    expired: 0,
    canceled: 0,
  });
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/admin-subscriptions");
        const json = await res.json();
        console.log("ADMIN SUBSCRIPTIONS:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load subscriptions analytics.");
          return;
        }

        setStats({
          total: json.total || 0,
          active: json.active || 0,
          expired: json.expired || 0,
          canceled: json.canceled || 0,
        });
        setSubs(json.subscriptions || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading subscriptions.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const { total, active, expired, canceled } = stats;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Subscriptions
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              All subscriptions
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Overview of buyer and seller subscriptions, status, and renewal dates.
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
            label="Total subscriptions"
            value={loading ? "…" : total}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryCard
            label="Active"
            value={loading ? "…" : active}
            color="bg-emerald-100 text-emerald-700"
          />
          <SummaryCard
            label="Expired"
            value={loading ? "…" : expired}
            color="bg-slate-100 text-slate-800"
          />
          <SummaryCard
            label="Canceled"
            value={loading ? "…" : canceled}
            color="bg-rose-100 text-rose-800"
          />
        </section>

        {/* Subscriptions table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">
              Subscription list
            </h2>
            <span className="text-[11px] text-slate-500">
              Snapshot view · Read only
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">User</th>
                  <th className="text-left py-2.5 px-4">Role</th>
                  <th className="text-left py-2.5 px-4">Plan</th>
                  <th className="text-left py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Start</th>
                  <th className="text-right py-2.5 px-4">Expires</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading…
                    </td>
                  </tr>
                ) : subs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No subscriptions found.
                    </td>
                  </tr>
                ) : (
                  subs.map((s, idx) => (
                    <tr key={s.id || s.subscriptionId || idx} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {s.email || s.userEmail || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600">
                        {s.role || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {s.planName || s.plan || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs">
                        <StatusPill status={s.status} />
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        {formatDate(s.startDate)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        {formatDate(s.endDate)}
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
  if (s === "active") cls = "bg-emerald-50 text-emerald-700";
  else if (s === "expired") cls = "bg-slate-200 text-slate-700";
  else if (s === "canceled") cls = "bg-rose-50 text-rose-700";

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
    : d.toLocaleDateString("en-KE");
}

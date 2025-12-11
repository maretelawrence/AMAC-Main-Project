// src/pages/AdminBankDetails.jsx
import { useEffect, useState } from "react";

export default function AdminBankDetails({ onBack }) {
  const [accounts, setAccounts] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    sellers: 0,
    buyers: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/admin-bank-details");
        const json = await res.json();
        console.log("ADMIN BANK DETAILS:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load bank details.");
          return;
        }

        setAccounts(json.accounts || []);
        setStats({
          total: json.total || (json.accounts || []).length || 0,
          sellers: json.sellers || 0,
          buyers: json.buyers || 0,
        });
      } catch (err) {
        console.error(err);
        setError("Network error loading bank details.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const { total, sellers, buyers } = stats;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Bank details
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              All bank details
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Read-only overview of payout bank accounts for buyers and sellers.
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
            label="Total accounts"
            value={loading ? "…" : total}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryCard
            label="Seller accounts"
            value={loading ? "…" : sellers}
            color="bg-orange-100 text-orange-800"
          />
          <SummaryCard
            label="Buyer accounts"
            value={loading ? "…" : buyers}
            color="bg-sky-100 text-sky-800"
          />
        </section>

        {/* Accounts table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">
              Bank accounts
            </h2>
            <span className="text-[11px] text-slate-500">
              Read only · Sensitive data masked
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">User</th>
                  <th className="text-left py-2.5 px-4">Role</th>
                  <th className="text-left py-2.5 px-4">Bank</th>
                  <th className="text-left py-2.5 px-4">Account</th>
                  <th className="text-left py-2.5 px-4">Status</th>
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
                ) : accounts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No bank details found.
                    </td>
                  </tr>
                ) : (
                  accounts.map((a, idx) => (
                    <tr key={a.id || a.userId || idx} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {a.email || a.userEmail || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600">
                        {a.role || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {a.bankName || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {maskAccount(a.accountNumber)}
                      </td>
                      <td className="py-2.5 px-4 text-xs">
                        <StatusPill status={a.status} />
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
  else if (s === "pending") cls = "bg-amber-50 text-amber-700";

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${cls}`}>
      {status || "—"}
    </span>
  );
}

function maskAccount(num) {
  if (!num) return "—";
  const s = String(num);
  if (s.length <= 4) return s;
  return "****" + s.slice(-4);
}

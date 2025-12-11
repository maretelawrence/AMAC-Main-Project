// src/pages/SellerAuctionsAnalytics.jsx
import { useEffect, useState } from "react";

export default function SellerAuctionsAnalytics({ user, onBack }) {
  const [stats, setStats] = useState({
    totalAuctions: 0,
    live: 0,
    scheduled: 0,
    closed: 0,
    totalBids: 0,
  });
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const sellerId = user?.uid;

  useEffect(() => {
    async function fetchData() {
      if (!sellerId) return;
      try {
        setLoading(true);
        setError("");

        const [statsRes, listRes] = await Promise.all([
          fetch(`/api/seller-auctions-stats?sellerId=${encodeURIComponent(sellerId)}`),
          fetch(`/api/seller-auctions-list?sellerId=${encodeURIComponent(sellerId)}`),
        ]);

        const statsJson = await statsRes.json();
        const listJson = await listRes.json();
        console.log("SELLER AUCTIONS STATS:", statsRes.status, statsJson);
        console.log("SELLER AUCTIONS LIST:", listRes.status, listJson);

        if (!statsRes.ok) {
          setError(statsJson.error || "Failed to load auctions analytics.");
          return;
        }
        if (!listRes.ok) {
          setError(listJson.error || "Failed to load auctions list.");
          return;
        }

        setStats({
          totalAuctions: statsJson.totalAuctions || 0,
          live: statsJson.live || 0,
          scheduled: statsJson.scheduled || 0,
          closed: statsJson.closed || 0,
          totalBids: statsJson.totalBids || 0,
        });
        setAuctions(listJson.auctions || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading seller auction analytics.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [sellerId]);

  const { totalAuctions, live, scheduled, closed, totalBids } = stats;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Seller · Analytics
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Auction analytics
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Snapshot of your live, scheduled, and closed auctions and total bids received.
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
            ← Back to seller dashboard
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
            color="bg-slate-100 text-slate-800"
          />
          <SummaryCard
            label="Live"
            value={loading ? "…" : live}
            color="bg-emerald-100 text-emerald-800"
          />
          <SummaryCard
            label="Scheduled"
            value={loading ? "…" : scheduled}
            color="bg-sky-100 text-sky-800"
          />
          <SummaryCard
            label="Closed"
            value={loading ? "…" : closed}
            color="bg-slate-200 text-slate-900"
          />
        </section>

        {/* Bids chip */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 px-4 sm:px-6 py-3 flex items-center justify-between text-xs">
          <p className="text-slate-600">
            Total bids received across all auctions
          </p>
          <p className="text-sm font-semibold text-slate-900">
            {loading ? "…" : totalBids}
          </p>
        </section>

        {/* Auctions table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">
              My auctions
            </h2>
            <span className="text-[11px] text-slate-500">
              Latest auctions you created
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Auction</th>
                  <th className="text-left py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Bids</th>
                  <th className="text-right py-2.5 px-4">Ends</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading…
                    </td>
                  </tr>
                ) : auctions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No auctions found.
                    </td>
                  </tr>
                ) : (
                  auctions.map((a, idx) => (
                    <tr key={a.id || a.auctionId || idx} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        <p>{a.title || a.name || "Untitled auction"}</p>
                        <p className="text-[11px] text-slate-500">
                          ID: {a.id || a.auctionId || "—"}
                        </p>
                      </td>
                      <td className="py-2.5 px-4 text-xs">
                        <StatusPill status={a.status} />
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-700">
                        {a.bidsCount != null ? a.bidsCount : "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        {formatDate(a.endTime || a.endAt)}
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
  if (s === "live" || s === "active") cls = "bg-emerald-50 text-emerald-700";
  else if (s === "scheduled" || s === "upcoming")
    cls = "bg-sky-50 text-sky-700";
  else if (s === "closed" || s === "completed")
    cls = "bg-slate-200 text-slate-800";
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
    : d.toLocaleString("en-KE");
}

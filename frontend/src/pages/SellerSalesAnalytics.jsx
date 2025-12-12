// src/pages/SellerSalesAnalytics.jsx
import { useEffect, useState } from "react";

export default function SellerSalesAnalytics({ user, onBack }) {
  const [stats, setStats] = useState({
    totalSales: 0,
    ordersCompleted: 0,
    pendingOrders: 0,
    avgOrderValue: 0,
    currency: "KES",
  });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const sellerId = user?.uid;

  useEffect(() => {
    async function fetchData() {
      if (!sellerId) return;
      try {
        setLoading(true);
        setError("");

        const [statsRes, ordersRes] = await Promise.all([
          fetch(`/api/seller-sales-stats?sellerId=${encodeURIComponent(sellerId)}`),
          fetch(`/api/seller-recent-orders?sellerId=${encodeURIComponent(sellerId)}`),
        ]);

        const statsJson = await statsRes.json();
        const ordersJson = await ordersRes.json();
        console.log("SELLER SALES STATS:", statsRes.status, statsJson);
        console.log("SELLER RECENT ORDERS:", ordersRes.status, ordersJson);

        if (!statsRes.ok) {
          setError(statsJson.error || "Failed to load sales analytics.");
          return;
        }
        if (!ordersRes.ok) {
          setError(ordersJson.error || "Failed to load recent orders.");
          return;
        }

        setStats({
          totalSales: statsJson.totalSales || 0,
          ordersCompleted: statsJson.ordersCompleted || 0,
          pendingOrders: statsJson.pendingOrders || 0,
          avgOrderValue: statsJson.avgOrderValue || 0,
          currency: statsJson.currency || "KES",
        });
        setOrders(ordersJson.orders || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading seller analytics.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [sellerId]);

  const {
    totalSales,
    ordersCompleted,
    pendingOrders,
    avgOrderValue,
    currency,
  } = stats;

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
              My sales overview
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Performance summary of your orders, revenue, and pending sales.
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
            label="Total sales"
            value={
              loading
                ? "…"
                : totalSales
                ? `${currency} ${totalSales.toLocaleString()}`
                : "—"
            }
            color="bg-emerald-100 text-emerald-800"
          />
          <SummaryCard
            label="Orders completed"
            value={loading ? "…" : ordersCompleted}
            color="bg-slate-100 text-slate-800"
          />
          <SummaryCard
            label="Pending orders"
            value={loading ? "…" : pendingOrders}
            color="bg-amber-100 text-amber-800"
          />
          <SummaryCard
            label="Avg. order value"
            value={
              loading
                ? "…"
                : avgOrderValue
                ? `${currency} ${avgOrderValue.toLocaleString()}`
                : "—"
            }
            color="bg-sky-100 text-sky-800"
          />
        </section>

        {/* Recent orders table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">
              Recent orders
            </h2>
            <span className="text-[11px] text-slate-500">
              Latest orders for your listings
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Order</th>
                  <th className="text-left py-2.5 px-4">Buyer</th>
                  <th className="text-left py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Amount</th>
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
                ) : orders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No recent orders found.
                    </td>
                  </tr>
                ) : (
                  orders.map((o, idx) => (
                    <tr key={o.orderId || idx} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {o.orderId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {o.buyerEmail || o.buyerId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs">
                        <StatusPill status={o.status} />
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-900">
                        {o.amount != null
                          ? `${o.currency || currency} ${o.amount.toLocaleString()}`
                          : "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        {formatDate(o.createdAt || o.date)}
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
  if (s === "completed" || s === "paid")
    cls = "bg-emerald-50 text-emerald-700";
  else if (s === "pending")
    cls = "bg-amber-50 text-amber-700";
  else if (s === "canceled" || s === "rejected")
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

// src/pages/AdminOrders.jsx
import { useEffect, useState } from "react";

export default function AdminOrders({ onBack }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOrders() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/all-orders-admin");
        const data = await res.json();
        console.log("ALL ORDERS ADMIN:", res.status, data);

        if (!res.ok) {
          setError(data.error || "Failed to load admin orders.");
          return;
        }

        setOrders(data.orders || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading orders.");
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  function formatDateTime(value) {
    if (!value) return "—";
    if (value.seconds != null || value._seconds != null) {
      const seconds = value.seconds ?? value._seconds;
      const d = new Date(seconds * 1000);
      return d.toLocaleString("en-KE", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    if (typeof value === "string") {
      const d = new Date(value);
      if (!Number.isNaN(d.getTime())) {
        return d.toLocaleString("en-KE", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
      }
      return value;
    }
    return String(value);
  }

  function formatAmount(o) {
    const amount = o.totalAmount ?? o.totalPrice;
    if (amount == null) return "—";
    return `KES ${Number(amount).toLocaleString()}`;
  }

  function statusPill(status) {
    const s = (status || "").toLowerCase();
    const base =
      "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium";
    if (s.includes("pending")) {
      return (
        <span className={`${base} bg-amber-50 text-amber-700`}>{status}</span>
      );
    }
    if (s.includes("paid") || s.includes("completed")) {
      return (
        <span className={`${base} bg-emerald-50 text-emerald-700`}>
          {status}
        </span>
      );
    }
    if (s.includes("canceled") || s.includes("failed")) {
      return (
        <span className={`${base} bg-rose-50 text-rose-700`}>{status}</span>
      );
    }
    return (
      <span className={`${base} bg-slate-100 text-slate-600`}>
        {status || "Unknown"}
      </span>
    );
  }

  const totalOrders = orders.length;
  const totalCompleted = orders.filter((o) =>
    (o.status || "").toLowerCase().includes("completed")
  ).length;
  const totalPending = orders.filter((o) =>
    (o.status || "").toLowerCase().includes("pending")
  ).length;
  const totalCanceled = orders.filter((o) =>
    (o.status || "").toLowerCase().includes("cancel")
  ).length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Orders
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              System-wide orders
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Monitor all orders generated across auctions and direct purchases.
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
        {/* Summary chips */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <SummaryChip
            label="Total orders"
            value={loading ? "…" : totalOrders}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryChip
            label="Completed"
            value={loading ? "…" : totalCompleted}
            color="bg-emerald-100 text-emerald-700"
          />
          <SummaryChip
            label="Pending"
            value={loading ? "…" : totalPending}
            color="bg-amber-100 text-amber-700"
          />
          <SummaryChip
            label="Canceled"
            value={loading ? "…" : totalCanceled}
            color="bg-rose-50 text-rose-700"
          />
        </section>

        {/* Orders table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">
                Orders
              </h2>
              <p className="text-xs text-slate-500">
                All orders across buyers and sellers.
              </p>
            </div>
            <p className="text-xs text-slate-500">
              {loading ? "Loading…" : `${orders.length} orders`}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Order</th>
                  <th className="text-left py-2.5 px-4">Buyer</th>
                  <th className="text-left py-2.5 px-4">Seller</th>
                  <th className="text-right py-2.5 px-4">Amount</th>
                  <th className="text-right py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading orders…
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No orders found.
                    </td>
                  </tr>
                ) : (
                  orders.map((o, idx) => (
                    <tr key={o.orderId || idx} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        <p className="font-medium">
                          {o.orderId || "—"}
                        </p>
                        {o.source && (
                          <p className="text-[11px] text-slate-500">
                            Source: {o.source}
                          </p>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {o.buyerId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {o.sellerId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                        {formatAmount(o)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs">
                        {statusPill(o.status)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-600">
                        {formatDateTime(o.orderDate || o.createdAt)}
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

function SummaryChip({ label, value, color }) {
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

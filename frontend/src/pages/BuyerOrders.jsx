// src/pages/BuyerOrders.jsx
import { useEffect, useState } from "react";

export default function BuyerOrders({ onBack, onViewOrder }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOrders() {
      try {
        setLoading(true);
        setError("");

        const stored = localStorage.getItem("user");
        if (!stored) {
          setError("Not logged in.");
          setLoading(false);
          return;
        }
        const user = JSON.parse(stored);
        const buyerId = user.uid;

        const res = await fetch("/api/all-buyer-orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ buyerId }),
        });

        const data = await res.json();
        console.log("BUYER ORDERS (page):", res.status, data);

        if (!res.ok) {
          setError(data.error || "Failed to load your orders.");
          return;
        }

        setOrders(data.orders || []);
      } catch (err) {
        console.error(err);
        setError("Network error. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  function formatDateTime(value) {
    if (!value) return "—";

    // Firestore Timestamp: value.seconds or value._seconds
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

    // ISO string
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

  function formatCurrency(amount) {
    if (amount == null) return "—";
    return `KES ${amount.toLocaleString()}`;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="bg-gradient-to-r from-sky-700 via-emerald-600 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Buyer view
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              My orders
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Orders you have placed on AMAC Marketplace.
            </p>
            {error && (
              <p className="mt-1 text-[11px] text-amber-200">{error}</p>
            )}
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-4">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">
                Orders
              </h2>
              <p className="text-xs text-slate-500">
                Track status and amounts for your recent orders.
              </p>
            </div>
            <p className="text-xs text-slate-500">
              {loading ? "Loading orders…" : `${orders.length} orders`}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Order</th>
                  <th className="text-left py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Total amount</th>
                  <th className="text-right py-2.5 px-4">Created</th>
                  <th className="text-right py-2.5 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading your orders…
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 px-4 text-xs text-red-600 text-center"
                    >
                      {error}
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      You have not placed any orders yet.
                    </td>
                  </tr>
                ) : (
                  orders.map((o) => (
                    <tr key={o.orderId} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 align-top">
                        <p className="text-slate-800 font-medium text-xs sm:text-sm">
                          {o.orderId}
                        </p>
                        {o.auctionId && (
                          <p className="text-[11px] text-slate-500">
                            Auction: {o.auctionId}
                          </p>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700 align-top">
                        <BuyerOrderStatus status={o.status} />
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-800 align-top">
                        {formatCurrency(o.totalAmount ?? o.totalPrice)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-600 align-top">
                        {formatDateTime(o.orderDate)}
                      </td>
                      <td className="py-2.5 px-4 text-right align-top">
                        <button
                          type="button"
                          onClick={() =>
                            onViewOrder && onViewOrder(o.orderId)
                          }
                          className="px-2.5 py-1 rounded-full text-[11px] border border-slate-200 text-slate-700 hover:bg-slate-50"
                        >
                          View details
                        </button>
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

function BuyerOrderStatus({ status }) {
  const base =
    "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium";

  if (status === "pending") {
    return (
      <span className={`${base} bg-amber-50 text-amber-700`}>
        Pending
      </span>
    );
  }
  if (status === "confirmed") {
    return (
      <span className={`${base} bg-sky-50 text-sky-700`}>
        Confirmed
      </span>
    );
  }
  if (status === "completed" || status === "paid") {
    return (
      <span className={`${base} bg-emerald-50 text-emerald-700`}>
        {status}
      </span>
    );
  }
  if (status === "cancelled") {
    return (
      <span className={`${base} bg-red-50 text-red-700`}>
        Cancelled
      </span>
    );
  }
  return (
    <span className={`${base} bg-slate-100 text-slate-600`}>
      {status || "Unknown"}
    </span>
  );
}

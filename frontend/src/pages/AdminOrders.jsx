// src/pages/AdminOrders.jsx
import { useEffect, useState } from "react";

export default function AdminOrders({ onBack }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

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
    const base = "inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold";
    
    if (s.includes("pending") || s === "processing") {
      return <span className={`${base} bg-amber-100 text-amber-700`}>{status}</span>;
    }
    if (s.includes("paid") || s.includes("completed") || s === "delivered") {
      return <span className={`${base} bg-emerald-100 text-emerald-700`}>{status}</span>;
    }
    if (s.includes("shipped") || s === "in transit") {
      return <span className={`${base} bg-blue-100 text-blue-700`}>{status}</span>;
    }
    if (s.includes("canceled") || s.includes("failed") || s === "refunded") {
      return <span className={`${base} bg-rose-100 text-rose-700`}>{status}</span>;
    }
    return <span className={`${base} bg-slate-100 text-slate-600`}>{status || "Unknown"}</span>;
  }

  // Calculate totals
  const totalOrders = orders.length;
  const totalCompleted = orders.filter((o) =>
    (o.status || "").toLowerCase().includes("completed") || (o.status || "").toLowerCase().includes("delivered")
  ).length;
  const totalPending = orders.filter((o) =>
    (o.status || "").toLowerCase().includes("pending") || (o.status || "").toLowerCase() === "processing"
  ).length;
  const totalRevenue = orders
    .filter((o) => (o.status || "").toLowerCase().includes("completed"))
    .reduce((sum, o) => sum + (o.totalAmount ?? o.totalPrice ?? 0), 0);

  // Filter orders
  const filteredOrders = filterStatus === "all" 
    ? orders 
    : orders.filter((o) => (o.status || "").toLowerCase().includes(filterStatus));

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Orders
            </p>
            <button
              onClick={onBack}
              className="px-3 py-1.5 text-xs rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm transition-colors"
            >
              ← Back
            </button>
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold">System-Wide Orders</h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Monitor all orders from auctions and direct purchases
            </p>
            {error && <p className="mt-1 text-[11px] text-amber-200">{error}</p>}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Summary Cards */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <SummaryCard
            label="Total Orders"
            value={loading ? "…" : totalOrders}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            }
            color="bg-slate-900 text-slate-50"
          />
          <SummaryCard
            label="Completed"
            value={loading ? "…" : totalCompleted}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            color="bg-emerald-600 text-white"
          />
          <SummaryCard
            label="Pending"
            value={loading ? "…" : totalPending}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            color="bg-amber-500 text-white"
          />
          <SummaryCard
            label="Revenue"
            value={loading ? "…" : `${(totalRevenue / 1000).toFixed(1)}K`}
            subtitle={loading ? "" : `KES ${totalRevenue.toLocaleString()}`}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            color="bg-sky-600 text-white"
          />
        </section>

        {/* Filters & Orders Table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          {/* Header with Filters */}
          <div className="px-4 sm:px-6 py-4 border-b border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-800">All Orders</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {loading ? "Loading…" : `${filteredOrders.length} ${filterStatus !== "all" ? filterStatus : ""} orders`}
                </p>
              </div>

              {/* Filter Buttons */}
              <div className="flex gap-2 flex-wrap">
                {["all", "pending", "completed", "canceled"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setFilterStatus(filter)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                      filterStatus === filter
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Orders Table - FIXED: Better overflow handling */}
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 text-[11px] uppercase tracking-wide">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold">Order ID</th>
                  <th className="text-left py-3 px-4 font-semibold">Buyer</th>
                  <th className="text-left py-3 px-4 font-semibold">Seller</th>
                  <th className="text-left py-3 px-4 font-semibold">Source</th>
                  <th className="text-right py-3 px-4 font-semibold">Amount</th>
                  <th className="text-center py-3 px-4 font-semibold">Status</th>
                  <th className="text-right py-3 px-4 font-semibold">Date</th>
                  <th className="text-right py-3 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
                        <p className="text-sm text-slate-500">Loading orders...</p>
                      </div>
                    </td>
                  </tr>
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                        <p className="text-sm text-slate-500 font-medium">No orders found</p>
                        <p className="text-xs text-slate-400">Try adjusting your filter</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((o, idx) => (
                    <tr key={o.orderId || idx} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-800 text-sm">
                          #{o.orderId?.slice(-8) || "—"}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-semibold text-emerald-700">
                              {(o.buyerName || o.buyerId || "?").charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-sm text-slate-900 truncate">{o.buyerName || o.buyerId || "—"}</p>
                            {o.buyerEmail && <p className="text-[10px] text-slate-500 truncate">{o.buyerEmail}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-semibold text-sky-700">
                              {(o.sellerName || o.sellerId || "?").charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <p className="font-medium text-sm text-slate-900 truncate">{o.sellerName || o.sellerId || "—"}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2 py-1 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium uppercase">
                          {o.source || "Direct"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <p className="font-semibold text-slate-900">{formatAmount(o)}</p>
                      </td>
                      <td className="py-3 px-4 text-center">{statusPill(o.status)}</td>
                      <td className="py-3 px-4 text-right text-slate-600 text-xs whitespace-nowrap">
                        {formatDateTime(o.orderDate || o.createdAt)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => setSelectedOrder(o)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 rounded-lg transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          View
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

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">
            {/* Modal Header - Fixed */}
            <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between flex-shrink-0">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Order Details</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Order #{selectedOrder.orderId?.slice(-8)}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body - Scrollable */}
            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              {/* Status & Amount */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs text-slate-600 mb-2 uppercase tracking-wide font-semibold">Status</p>
                  {statusPill(selectedOrder.status)}
                </div>
                <div className="bg-emerald-50 rounded-xl p-4">
                  <p className="text-xs text-emerald-700 mb-2 uppercase tracking-wide font-semibold">Total Amount</p>
                  <p className="text-2xl font-bold text-emerald-800">{formatAmount(selectedOrder)}</p>
                </div>
              </div>

              {/* Buyer & Seller Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-600 mb-3 uppercase tracking-wide font-semibold">Buyer</p>
                  <p className="font-semibold text-slate-900">{selectedOrder.buyerName || selectedOrder.buyerId}</p>
                  {selectedOrder.buyerEmail && (
                    <p className="text-sm text-slate-600 mt-1">{selectedOrder.buyerEmail}</p>
                  )}
                </div>
                <div className="border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-600 mb-3 uppercase tracking-wide font-semibold">Seller</p>
                  <p className="font-semibold text-slate-900">{selectedOrder.sellerName || selectedOrder.sellerId}</p>
                  {selectedOrder.sellerEmail && (
                    <p className="text-sm text-slate-600 mt-1">{selectedOrder.sellerEmail}</p>
                  )}
                </div>
              </div>

              {/* Order Details */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-3">
                <p className="text-xs text-slate-600 uppercase tracking-wide font-semibold">Order Information</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-500">Order ID</p>
                    <p className="font-medium text-slate-900 break-all">{selectedOrder.orderId}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Source</p>
                    <p className="font-medium text-slate-900">{selectedOrder.source || "Direct"}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Order Date</p>
                    <p className="font-medium text-slate-900">
                      {formatDateTime(selectedOrder.orderDate || selectedOrder.createdAt)}
                    </p>
                  </div>
                  {selectedOrder.deliveryDate && (
                    <div>
                      <p className="text-slate-500">Delivery Date</p>
                      <p className="font-medium text-slate-900">{formatDateTime(selectedOrder.deliveryDate)}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer - Fixed */}
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-100 flex-shrink-0">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-6 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ label, value, subtitle, icon, color }) {
  return (
    <div className={`rounded-2xl shadow-sm px-4 py-4 flex items-center justify-between ${color}`}>
      <div>
        <p className="text-xs opacity-90 mb-1 font-medium">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
        {subtitle && <p className="text-[10px] opacity-75 mt-0.5">{subtitle}</p>}
      </div>
      <div className="opacity-80">{icon}</div>
    </div>
  );
}

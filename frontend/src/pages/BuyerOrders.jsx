// src/pages/BuyerOrders.jsx
import { useEffect, useState } from "react";

export default function BuyerOrders({ onBack, activeView, user, onNavigate, onViewOrder }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    async function fetchOrders() {
      if (!user?.uid) {
        setError("Not logged in.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/all-buyer-orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ buyerId: user.uid }),
        });

        const data = await res.json();
        console.log("BUYER ORDERS:", res.status, data);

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
  }, [user]);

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

  function formatCurrency(amount) {
    if (amount == null) return "—";
    return `KES ${amount.toLocaleString()}`;
  }

  // Filter orders
  const filteredOrders = filterStatus === "all" 
    ? orders 
    : orders.filter((o) => o.status?.toLowerCase() === filterStatus);

  // Calculate stats
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const completedOrders = orders.filter((o) => o.status === "completed" || o.status === "paid").length;
  const cancelledOrders = orders.filter((o) => o.status === "cancelled").length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Fixed Header */}
      <header className="bg-gradient-to-r from-teal-600 via-blue-600 to-slate-800 text-white sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <button
                  onClick={onBack}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  title="Back to Dashboard"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-bold">My Orders</h1>
                    <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs font-semibold">
                      BUYER · ORDERS
                    </span>
                  </div>
                  <p className="text-xs text-blue-100 mt-1">
                    Track and manage your orders on AMAC Marketplace
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => onNavigate("buyer-products")}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
              >
                Browse Products
              </button>
              <button
                onClick={() => onNavigate("buyer-auctions")}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
              >
                View Auctions
              </button>
              <button
                onClick={() => onNavigate("dashboard")}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-red-900">Error Loading Orders</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Summary Cards - BIGGER */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="Total Orders"
            value={loading ? "..." : totalOrders}
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
            bgColor="bg-gradient-to-br from-slate-700 to-slate-900"
            textColor="text-white"
          />
          
          <StatCard
            label="Pending"
            value={loading ? "..." : pendingOrders}
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            bgColor="bg-gradient-to-br from-amber-400 to-orange-500"
            textColor="text-white"
          />
          
          <StatCard
            label="Completed"
            value={loading ? "..." : completedOrders}
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            bgColor="bg-gradient-to-br from-emerald-500 to-teal-600"
            textColor="text-white"
          />
          
          <StatCard
            label="Cancelled"
            value={loading ? "..." : cancelledOrders}
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            bgColor="bg-gradient-to-br from-rose-500 to-red-600"
            textColor="text-white"
          />
        </div>

        {/* Orders Section */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
          {/* Section Header with Filters */}
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-5 border-b border-slate-200">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Orders</h2>
                <p className="text-sm text-slate-600 mt-1">
                  {loading ? "Loading orders..." : `Showing ${filteredOrders.length} of ${totalOrders} orders`}
                </p>
              </div>

              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "all", label: "All Orders" },
                  { key: "pending", label: "Pending" },
                  { key: "confirmed", label: "Confirmed" },
                  { key: "completed", label: "Completed" },
                  { key: "cancelled", label: "Cancelled" }
                ].map((filter) => (
                  <button
                    key={filter.key}
                    onClick={() => setFilterStatus(filter.key)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                      filterStatus === filter.key
                        ? "bg-teal-600 text-white shadow-md"
                        : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100 border-b-2 border-slate-200">
                <tr>
                  <th className="text-left px-6 py-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Order ID</th>
                  <th className="text-left px-6 py-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Product</th>
                  <th className="text-center px-6 py-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Quantity</th>
                  <th className="text-right px-6 py-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Amount</th>
                  <th className="text-center px-6 py-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Status</th>
                  <th className="text-right px-6 py-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Created</th>
                  <th className="text-center px-6 py-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="py-20 text-center">
                      <div className="flex flex-col items-center justify-center gap-4">
                        <div className="relative">
                          <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-teal-600"></div>
                        </div>
                        <p className="text-slate-600 font-medium">Loading your orders...</p>
                      </div>
                    </td>
                  </tr>
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-20 text-center">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
                          <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">No orders found</h3>
                        <p className="text-sm text-slate-600 max-w-sm">
                          {filterStatus !== "all" 
                            ? "No orders match your selected filter. Try viewing all orders." 
                            : "You haven't placed any orders yet. Browse products to get started!"}
                        </p>
                        {filterStatus === "all" && (
                          <button
                            onClick={() => onNavigate("buyer-products")}
                            className="mt-4 px-6 py-3 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-colors"
                          >
                            Browse Products
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.orderId} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-bold text-slate-900">
                            #{order.orderId?.slice(-8) || order.orderId}
                          </p>
                          {order.auctionId && (
                            <p className="text-xs text-slate-500 mt-1">
                              Auction: {order.auctionId.slice(-8)}
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-slate-800 font-medium">
                          {order.productName || order.productListingId?.slice(0, 15) || "—"}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center px-3 py-1 bg-slate-100 text-slate-900 rounded-full text-sm font-bold">
                          {order.quantity || "—"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <p className="text-base font-bold text-slate-900">
                          {formatCurrency(order.totalAmount ?? order.totalPrice)}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <OrderStatusBadge status={order.status} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <p className="text-sm text-slate-600">
                          {formatDateTime(order.orderDate || order.createdAt)}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          type="button"
                          onClick={() => onViewOrder && onViewOrder(order.orderId)}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors shadow-sm"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

// Larger Stat Card Component
function StatCard({ label, value, icon, bgColor, textColor }) {
  return (
    <div className={`${bgColor} ${textColor} rounded-xl shadow-lg p-6 transform hover:scale-105 transition-transform`}>
      <div className="flex items-center justify-between mb-3">
        <div className="opacity-80">{icon}</div>
        <div className="text-right">
          <p className="text-sm opacity-90 font-medium uppercase tracking-wide">{label}</p>
        </div>
      </div>
      <p className="text-4xl font-bold">{value}</p>
    </div>
  );
}

// Order Status Badge
function OrderStatusBadge({ status }) {
  const statusConfig = {
    pending: { bg: "bg-amber-100", text: "text-amber-800", label: "Pending" },
    confirmed: { bg: "bg-blue-100", text: "text-blue-800", label: "Confirmed" },
    completed: { bg: "bg-emerald-100", text: "text-emerald-800", label: "Completed" },
    paid: { bg: "bg-green-100", text: "text-green-800", label: "Paid" },
    cancelled: { bg: "bg-rose-100", text: "text-rose-800", label: "Cancelled" },
  };

  const config = statusConfig[status?.toLowerCase()] || { 
    bg: "bg-slate-100", 
    text: "text-slate-800", 
    label: status || "Unknown" 
  };

  return (
    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold ${config.bg} ${config.text}`}>
      {config.label}
    </span>
  );
}

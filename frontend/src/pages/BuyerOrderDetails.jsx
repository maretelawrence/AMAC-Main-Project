// src/pages/BuyerOrderDetails.jsx
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar.jsx";

export default function BuyerOrderDetails({ orderId, onBack, activeView, user, onNavigate }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    async function fetchDetails() {
      if (!user?.uid || !orderId) {
        setError("Invalid request.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/order-details-buyer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ buyerId: user.uid, orderId }),
        });

        const data = await res.json();
        console.log("BUYER ORDER DETAILS:", res.status, data);

        if (!res.ok) {
          setError(data.error || "Failed to load order details.");
          return;
        }

        setOrder(data.order);
      } catch (err) {
        console.error(err);
        setError("Network error. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, [orderId, user]);

  function formatDate(value) {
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

  async function handlePayOrder() {
    if (!user?.uid) return;

    try {
      setPaying(true);

      const res = await fetch("/api/pay-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, buyerId: user.uid }),
      });

      const data = await res.json();
      console.log("PAY ORDER:", res.status, data);

      if (!res.ok) {
        alert(data.error || "Could not pay for order.");
        return;
      }

      alert(data.message || "Payment successful!");
      setOrder((prev) => (prev ? { ...prev, status: "paid" } : prev));
    } catch (err) {
      console.error(err);
      alert("Network error while paying for order.");
    } finally {
      setPaying(false);
    }
  }

  async function handleCancelOrder() {
    if (!user?.uid) return;

    if (!confirm("Are you sure you want to cancel this order?")) return;

    try {
      setCancelling(true);

      const res = await fetch("/api/cancel-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, buyerId: user.uid }),
      });

      const data = await res.json();
      console.log("CANCEL ORDER:", res.status, data);

      if (!res.ok) {
        alert(data.error || "Could not cancel order.");
        return;
      }

      alert(data.message || "Order cancelled successfully!");
      setOrder((prev) => (prev ? { ...prev, status: "cancelled" } : prev));
    } catch (err) {
      console.error(err);
      alert("Network error while cancelling order.");
    } finally {
      setCancelling(false);
    }
  }

  if (!orderId) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <button onClick={onBack} className="px-4 py-2 text-sm rounded-lg bg-white border border-slate-200 hover:bg-slate-50">
          ← Back to orders
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar user={user} activeView={activeView} onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between mb-3">
              <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
                Buyer · Order Details
              </p>
              <button
                onClick={onBack}
                className="px-3 py-1.5 text-xs rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm transition-colors"
              >
                ← Back
              </button>
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-bold">Order #{orderId?.slice(-8)}</h1>
              <p className="text-xs sm:text-sm text-emerald-50 mt-1">Complete order information and actions</p>
              {error && <p className="text-xs text-amber-200 mt-1">{error}</p>}
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {loading ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
              <div className="flex flex-col items-center justify-center gap-3">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
                <p className="text-sm text-slate-500">Loading order details...</p>
              </div>
            </div>
          ) : !order ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
              <p className="text-sm text-slate-500">No details available for this order.</p>
            </div>
          ) : (
            <>
              {/* Order Summary */}
              <section className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
                <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide">Order Summary</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Status</p>
                    <OrderStatusBadge status={order.status} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Total Amount</p>
                    <p className="text-2xl font-bold text-emerald-700">
                      KES {(order.totalAmount ?? order.totalPrice ?? 0).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Order Date</p>
                    <p className="font-semibold text-slate-800">{formatDate(order.orderDate || order.createdAt)}</p>
                  </div>
                </div>
              </section>

              {/* Order Details */}
              <section className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
                <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide">Order Details</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <DetailRow label="Order ID" value={order.orderId} />
                  <DetailRow label="Product Listing" value={order.productListingId || "—"} />
                  <DetailRow label="Quantity" value={order.quantity || "—"} />
                  <DetailRow label="Payment Method" value={order.paymentMethod || "—"} />
                  <DetailRow label="Delivery Fee" value={order.deliveryFee ? `KES ${order.deliveryFee}` : "—"} />
                  {order.auctionId && <DetailRow label="Auction ID" value={order.auctionId} />}
                </div>
              </section>

              {/* Actions */}
              <section className="bg-white rounded-2xl border border-slate-100 p-6">
                <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide mb-4">Actions</h2>
                
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handlePayOrder}
                    disabled={paying || order.status !== "pending"}
                    className="px-6 py-2.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {paying ? "Processing Payment..." : "Pay for Order"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelOrder}
                    disabled={cancelling || order.status !== "pending"}
                    className="px-6 py-2.5 rounded-lg border-2 border-red-200 text-red-700 font-medium hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {cancelling ? "Cancelling..." : "Cancel Order"}
                  </button>
                </div>
                
                {order.status !== "pending" && (
                  <p className="text-xs text-slate-500 mt-3">
                    Actions are only available for pending orders
                  </p>
                )}
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

function OrderStatusBadge({ status }) {
  const base = "inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold";
  const s = (status || "").toLowerCase();

  if (s === "pending") return <span className={`${base} bg-amber-100 text-amber-700`}>Pending</span>;
  if (s === "confirmed") return <span className={`${base} bg-blue-100 text-blue-700`}>Confirmed</span>;
  if (s === "completed" || s === "paid") return <span className={`${base} bg-emerald-100 text-emerald-700`}>{status}</span>;
  if (s === "cancelled") return <span className={`${base} bg-rose-100 text-rose-700`}>Cancelled</span>;
  return <span className={`${base} bg-slate-100 text-slate-600`}>{status || "Unknown"}</span>;
}

function DetailRow({ label, value }) {
  return (
    <div>
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className="font-medium text-slate-900">{value}</p>
    </div>
  );
}

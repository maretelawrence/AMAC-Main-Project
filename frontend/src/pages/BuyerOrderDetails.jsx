// src/pages/BuyerOrderDetails.jsx
import { useEffect, useState } from "react";

export default function BuyerOrderDetails({ orderId, onBack }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);       // NEW
  const [cancelling, setCancelling] = useState(false); // NEW

  useEffect(() => {
    async function fetchDetails() {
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

    if (orderId) fetchDetails();
  }, [orderId]);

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
    try {
      setPaying(true);
      const stored = localStorage.getItem("user");
      if (!stored) return;
      const user = JSON.parse(stored);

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

      setOrder((prev) => prev ? { ...prev, status: "paid" } : prev);
    } catch (err) {
      console.error(err);
      alert("Network error while paying for order.");
    } finally {
      setPaying(false);
    }
  }

  async function handleCancelOrder() {
    try {
      setCancelling(true);
      const stored = localStorage.getItem("user");
      if (!stored) return;
      const user = JSON.parse(stored);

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

      setOrder((prev) => prev ? { ...prev, status: "cancelled" } : prev);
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
        <button
          onClick={onBack}
          className="px-3 py-1.5 text-xs rounded-full bg-white border border-slate-200"
        >
          ← Back to orders
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-gradient-to-r from-sky-700 via-emerald-600 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Buyer view
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Order {orderId}
            </h1>
            {error && (
              <p className="mt-1 text-[11px] text-amber-200">{error}</p>
            )}
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back to orders
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-4">
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-4 text-xs text-slate-500">
            Loading order details…
          </div>
        ) : !order ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-4 text-xs text-slate-500">
            No details available for this order.
          </div>
        ) : (
          <section className="bg-white rounded-2xl border border-slate-100 p-4 space-y-3 text-xs">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
              <div>
                <p className="text-slate-500">Order ID</p>
                <p className="font-semibold text-slate-800">
                  {order.orderId}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Status</p>
                <p className="font-semibold text-slate-800">
                  {order.status}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Created</p>
                <p className="font-semibold text-slate-800">
                  {formatDate(order.orderDate)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              <div>
                <p className="text-slate-500">Product listing</p>
                <p className="font-semibold text-slate-800">
                  {order.productListingId || "—"}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Quantity</p>
                <p className="font-semibold text-slate-800">
                  {order.quantity ?? "—"}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Total amount</p>
                <p className="font-semibold text-slate-800">
                  {order.totalAmount != null
                    ? `KES ${order.totalAmount.toLocaleString()}`
                    : order.totalPrice != null
                    ? `KES ${order.totalPrice.toLocaleString()}`
                    : "—"}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Payment method</p>
                <p className="font-semibold text-slate-800">
                  {order.paymentMethod || "—"}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2 mt-4">
              <button
                type="button"
                onClick={handlePayOrder}
                disabled={paying || order.status !== "pending"}
                className="px-3 py-1.5 text-[11px] rounded-full bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {paying ? "Processing…" : "Pay for order"}
              </button>
              <button
                type="button"
                onClick={handleCancelOrder}
                disabled={cancelling || order.status !== "pending"}
                className="px-3 py-1.5 text-[11px] rounded-full border border-red-200 text-red-700 hover:bg-red-50 disabled:opacity-60"
              >
                {cancelling ? "Cancelling…" : "Cancel order"}
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

// src/pages/SellerOrderDetails.jsx
import { useEffect, useState } from "react";

export default function SellerOrderDetails({ onBack, orderId }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOrder() {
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
        const sellerId = user.uid;

        const res = await fetch("/api/order-details", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId, sellerId }),
        });

        const data = await res.json();
        console.log("SELLER ORDER DETAILS:", res.status, data);

        if (!res.ok) {
          setError(data.error || "Failed to load order.");
          return;
        }

        setOrder(data.order || data); // docs: { orderId, order: {} }
      } catch (err) {
        console.error(err);
        setError("Network error. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    if (orderId) {
      fetchOrder();
    } else {
      setError("Missing orderId.");
      setLoading(false);
    }
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-xs text-slate-500">Loading order…</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-3">
        <p className="text-xs text-red-600">{error || "Order not found."}</p>
        {onBack && (
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            ← Back
          </button>
        )}
      </div>
    );
  }

  const {
    orderId: id,
    buyerId,
    productListingId,
    auctionId,
    quantity,
    totalAmount,
    status,
    createdAt,
    items = [],
  } = order;

  const currency = "KES";

  function formatDateTime(value) {
    if (!value) return "—";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleString("en-KE", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Seller view
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Order details
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Order {id}
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back to orders
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Summary cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Status</p>
            <OrderStatusBadge status={status} />
            <p className="mt-2 text-[11px] text-slate-500">
              Created: {formatDateTime(createdAt)}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Total amount</p>
            <p className="text-lg font-semibold text-slate-900">
              {totalAmount != null
                ? `${currency} ${totalAmount.toLocaleString()}`
                : "—"}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Across all items in this order.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Quantity</p>
            <p className="text-sm font-semibold text-slate-900">
              {quantity != null ? quantity : "—"}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Total units confirmed for delivery.
            </p>
          </div>
        </section>

        {/* Details + items */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order meta */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-800 mb-1">
              Order information
            </h2>
            <DetailRow label="Order ID" value={id} />
            <DetailRow label="Buyer ID" value={buyerId} />
            <DetailRow label="Product listing" value={productListingId} />
            <DetailRow label="Auction ID" value={auctionId} />
            <DetailRow label="Status" value={status} />
          </div>

          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <div>
                  <h2 className="text-sm font-semibold text-slate-800">
                    Items in this order
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Line items and quantities per product.
                  </p>
                </div>
                <p className="text-xs text-slate-500">
                  {items.length} line items
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="text-left py-2.5 px-4">Item</th>
                      <th className="text-right py-2.5 px-4">Quantity</th>
                      <th className="text-right py-2.5 px-4">Price</th>
                      <th className="text-right py-2.5 px-4">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {items.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="py-3 px-4 text-xs text-slate-500 text-center"
                        >
                          No line items provided for this order.
                        </td>
                      </tr>
                    ) : (
                      items.map((it, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/60">
                          <td className="py-2.5 px-4">
                            <p className="text-slate-800 text-xs sm:text-sm">
                              {it.name || it.productListingId || "Item"}
                            </p>
                          </td>
                          <td className="py-2.5 px-4 text-right text-xs text-slate-700">
                            {it.quantity != null ? it.quantity : "—"}
                          </td>
                          <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                            {it.price != null
                              ? `${currency} ${it.price.toLocaleString()}`
                              : "—"}
                          </td>
                          <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                            {it.subtotal != null
                              ? `${currency} ${it.subtotal.toLocaleString()}`
                              : "—"}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function DetailRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex justify-between text-xs text-slate-600">
      <span className="font-medium text-slate-500">{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}

function OrderStatusBadge({ status }) {
  const base =
    "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium";

  if (status === "pending") {
    return (
      <span className={`${base} bg-amber-50 text-amber-700`}>
        Pending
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

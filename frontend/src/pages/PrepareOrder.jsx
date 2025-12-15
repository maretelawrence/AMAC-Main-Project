// src/pages/PrepareOrder.jsx
import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";

export default function PrepareOrder({ productListing, onBack, activeView, user, onNavigate }) {
  const [quantity, setQuantity] = useState(productListing?.minQty || 1);
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryFee, setDeliveryFee] = useState(100);
  const [paymentMethod, setPaymentMethod] = useState("mpesa");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Calculate totals
  const unitPrice = productListing?.price || 0;
  const subtotal = unitPrice * quantity;
  const totalAmount = subtotal + deliveryFee;

  const handleSubmitOrder = async () => {
    if (!user?.uid) {
      alert("You must be logged in to place an order.");
      return;
    }

    if (!productListing?.listingId) {
      alert("Invalid product listing.");
      return;
    }

    if (quantity < 1) {
      alert("Quantity must be at least 1.");
      return;
    }

    if (productListing.minQty && quantity < productListing.minQty) {
      alert(`Minimum order quantity is ${productListing.minQty}`);
      return;
    }

    if (quantity > productListing.stockQuantity) {
      alert(`Only ${productListing.stockQuantity} units available in stock.`);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/place-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyerId: user.uid,
          productListingId: productListing.listingId,
          quantity: parseInt(quantity),
          deliveryFee: parseInt(deliveryFee),
          paymentMethod,
          // Optional fields (you can extend the API to accept these)
          deliveryLocation,
          deliveryDate,
          notes,
        }),
      });

      const data = await res.json();
      console.log("PLACE ORDER:", res.status, data);

      if (!res.ok) {
        alert(data.error || "Failed to place order.");
        return;
      }

      alert(`✅ Order placed successfully!\n\nOrder ID: ${data.orderId}\n\nThe seller will review and confirm your order.`);
      onBack(); // Return to previous page
    } catch (err) {
      console.error(err);
      alert("❌ Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // If no product listing provided
  if (!productListing) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 mb-4">No product selected</p>
          <button
            onClick={onBack}
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-50"
          >
            ← Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar user={user} activeView={activeView} onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between mb-3">
              <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
                Buyer · Prepare Order
              </p>
              <button
                onClick={onBack}
                className="px-3 py-1.5 text-xs rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm transition-colors"
              >
                ← Back
              </button>
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-bold">Prepare Order</h1>
              <p className="text-xs sm:text-sm text-emerald-50 mt-1">
                Review quantities and pricing before sending to seller
              </p>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          {/* Product Summary Card */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <div className="flex items-start gap-4">
              {/* Product Image */}
              {productListing.imageUrl && (
                <img
                  src={productListing.imageUrl}
                  alt={productListing.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
              )}

              {/* Product Info */}
              <div className="flex-1">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">
                  Commodity
                </p>
                <h3 className="text-lg font-bold text-slate-900">{productListing.name || "Product"}</h3>
                <p className="text-sm text-slate-600 mt-1">{productListing.description || "No description"}</p>
                <div className="flex flex-wrap gap-3 mt-3 text-xs">
                  <div>
                    <span className="text-slate-500">Seller: </span>
                    <span className="font-medium text-slate-900">
                      {productListing.seller
                        ? `${productListing.seller.firstName} ${productListing.seller.lastName}`
                        : "AMAC Trading House"}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Stock: </span>
                    <span className="font-medium text-slate-900">{productListing.stockQuantity || 0} units</span>
                  </div>
                  {productListing.minQty && (
                    <div>
                      <span className="text-slate-500">Min Order: </span>
                      <span className="font-medium text-slate-900">{productListing.minQty} units</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Price */}
              <div className="text-right">
                <p className="text-xs text-slate-500 mb-1">Unit Price</p>
                <p className="text-2xl font-bold text-emerald-700">KES {unitPrice.toLocaleString()}</p>
                <p className="text-xs text-slate-500 mt-1">per {productListing.unit || "unit"}</p>
              </div>
            </div>
          </section>

          {/* Order Form */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-5">
            <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide">Order Details</h2>

            {/* Row 1: Quantity, Delivery Fee, Payment Method */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Quantity ({productListing.unit || "units"}) *
                </label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  min={productListing.minQty || 1}
                  max={productListing.stockQuantity}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <p className="text-xs text-slate-500 mt-1">
                  {productListing.minQty ? `Min: ${productListing.minQty}` : ""} 
                  {productListing.minQty && productListing.stockQuantity ? " · " : ""}
                  {productListing.stockQuantity ? `Available: ${productListing.stockQuantity}` : ""}
                </p>
              </div>

              {/* Delivery Fee */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Delivery Fee (KES) *
                </label>
                <input
                  type="number"
                  value={deliveryFee}
                  onChange={(e) => setDeliveryFee(parseInt(e.target.value) || 0)}
                  min={0}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
                <p className="text-xs text-slate-500 mt-1">Estimated delivery charges</p>
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Payment Method *
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                >
                  <option value="mpesa">M-Pesa</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="cash_on_delivery">Cash on Delivery</option>
                  <option value="credit">Credit Terms</option>
                </select>
              </div>
            </div>

            {/* Row 2: Delivery Location & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Delivery Location */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Delivery Location
                </label>
                <input
                  type="text"
                  value={deliveryLocation}
                  onChange={(e) => setDeliveryLocation(e.target.value)}
                  placeholder="e.g. Nairobi, Industrial Area"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Delivery Date */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Preferred Delivery Date
                </label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Additional Notes to Seller
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                placeholder="e.g. Packaging preferences, inspection requirements, payment terms, special instructions..."
                className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <p className="text-xs text-slate-500 mt-1">Optional: Any special requirements or instructions</p>
            </div>
          </section>

          {/* Order Summary & Actions */}
          <section className="bg-emerald-50 rounded-2xl border-2 border-emerald-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              {/* Totals */}
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-emerald-900 uppercase tracking-wide">Order Summary</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between gap-8">
                    <span className="text-slate-700">Subtotal ({quantity} × KES {unitPrice.toLocaleString()})</span>
                    <span className="font-semibold text-slate-900">KES {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between gap-8">
                    <span className="text-slate-700">Delivery Fee</span>
                    <span className="font-semibold text-slate-900">KES {deliveryFee.toLocaleString()}</span>
                  </div>
                  <div className="border-t-2 border-emerald-300 pt-2 mt-2">
                    <div className="flex justify-between gap-8 text-lg">
                      <span className="font-bold text-emerald-900">Total Amount</span>
                      <span className="font-bold text-emerald-900">KES {totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-emerald-700 mt-2">
                  Final pricing may adjust based on confirmed quantity and terms.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                <button
                  type="button"
                  onClick={onBack}
                  className="px-6 py-3 text-sm rounded-lg border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmitOrder}
                  disabled={submitting}
                  className="px-6 py-3 text-sm rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 text-white font-bold hover:from-emerald-700 hover:to-sky-700 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    `Send Order Request`
                  )}
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

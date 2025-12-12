// src/pages/CreateListing.jsx
import { useState } from "react";

export default function CreateListing({ onBack }) {
  const [form, setForm] = useState({
    productId: "",
    price: "",
    stockQuantity: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const stored = localStorage.getItem("user");
    if (!stored) {
      setError("You must be logged in as a seller to add a product listing.");
      return;
    }
    const user = JSON.parse(stored);
    const sellerId = user.uid;

    const payload = {
      sellerId,
      productId: form.productId,
      price: Number(form.price || 0),
      stockQuantity: Number(form.stockQuantity || 0),
    };

    if (!payload.productId) {
      setError("Product ID is required.");
      return;
    }
    if (!payload.price || payload.price <= 0) {
      setError("Price must be greater than 0.");
      return;
    }
    if (!payload.stockQuantity || payload.stockQuantity <= 0) {
      setError("Stock quantity must be greater than 0.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/add-product-listing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("ADD PRODUCT LISTING:", res.status, data);

      if (!res.ok) {
        setError(data.error || "Failed to create product listing.");
        return;
      }

      setSuccess("Product listing created successfully.");
      // Optional: clear or go back
      // setTimeout(onBack, 1000);
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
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
              Add product listing
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Define a product, price, and stock that can be auctioned or ordered.
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back to product listings
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-6 space-y-6"
        >
          {/* Alerts */}
          {error && (
            <p className="text-xs text-red-600 mb-1 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
          {success && (
            <p className="text-xs text-emerald-700 mb-1 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">
              {success}
            </p>
          )}

          {/* Basic listing info */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-800">
                Product listing
              </h2>
              <span className="text-[11px] text-slate-400">
                Link to a product and set base price & stock.
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Product ID
                </label>
                <input
                  type="text"
                  name="productId"
                  value={form.productId}
                  onChange={handleChange}
                  placeholder="e.g. Firestore product document ID"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <p className="mt-1 text-[11px] text-slate-400">
                  Later you can replace this with a product picker.
                </p>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Price (KES)
                </label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  min="0"
                  placeholder="e.g. 500"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </section>

          {/* Stock */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-800">
                Stock
              </h2>
              <span className="text-[11px] text-slate-400">
                How many units are available?
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Stock quantity
                </label>
                <input
                  type="number"
                  name="stockQuantity"
                  value={form.stockQuantity}
                  onChange={handleChange}
                  min="1"
                  placeholder="e.g. 160"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onBack}
              className="px-3 py-2 text-xs sm:text-sm rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-xs sm:text-sm rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 text-white font-medium hover:from-emerald-700 hover:to-sky-700 shadow-sm disabled:opacity-60"
            >
              {loading ? "Creating…" : "Create product listing"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

// src/pages/CreateAuction.jsx
import { useEffect, useState } from "react";

export default function CreateAuction({ onBack }) {
  const [form, setForm] = useState({
    productListingId: "",
    commodity: "",
    grade: "",
    origin: "",
    lotSize: "",
    unit: "bags",
    quantity: "",
    openingPrice: "",
    reservePrice: "",
    currency: "KES",
    warehouse: "",
    startDate: "",
    endDate: "",
    notes: "",
  });

  const [listings, setListings] = useState([]);
  const [loadingListings, setLoadingListings] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // Load seller product listings for the dropdown
  useEffect(() => {
    async function fetchListings() {
      try {
        setLoadingListings(true);
        setError("");

        const stored = localStorage.getItem("user");
        if (!stored) {
          setError("You must be logged in as a seller to create an auction.");
          setLoadingListings(false);
          return;
        }
        const user = JSON.parse(stored);
        const sellerId = user.uid;

        const res = await fetch("/api/all-product-listings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sellerId }),
        });

        const data = await res.json();
        console.log("CREATE AUCTION – LISTINGS:", res.status, data);

        if (!res.ok) {
          setError(data.error || "Failed to load product listings.");
          return;
        }

        const listings = data.listings || [];
        setListings(listings);

        // If nothing selected yet, preselect first listing
        if (listings.length > 0 && !form.productListingId) {
          setForm((prev) => ({
            ...prev,
            productListingId: listings[0].listingId,
          }));
        }
      } catch (err) {
        console.error(err);
        setError("Network error loading product listings.");
      } finally {
        setLoadingListings(false);
      }
    }

    fetchListings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const stored = localStorage.getItem("user");
    if (!stored) {
      setError("You must be logged in as a seller to create an auction.");
      return;
    }
    const user = JSON.parse(stored);
    const sellerId = user.uid;

    if (!form.productListingId) {
      setError("Please select a product listing to auction.");
      return;
    }

    const payload = {
      sellerId,
      productListingId: form.productListingId,
      quantity: Number(form.quantity || 0),
      startTime: form.startDate
        ? new Date(form.startDate).toISOString()
        : new Date().toISOString(),
      status: "active",
    };

    if (!payload.quantity || payload.quantity <= 0) {
      setError("Quantity must be greater than 0.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/create-auction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("CREATE AUCTION:", res.status, data);

      if (!res.ok) {
        setError(data.error || "Failed to create auction.");
        return;
      }

      setSuccess("Auction created successfully.");
      // Optional: auto-back after a delay
      // setTimeout(onBack, 1000);
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Helper to show listing label
  function listingLabel(l) {
    return (
      l.commodityName ||
      l.productName ||
      l.listingId ||
      "Unnamed listing"
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar - match other seller pages */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Seller view
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Create auction
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Set up a structured auction lot for buyers on AMAC.
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back to seller auctions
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

          {/* Product listing selection */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-800">
                Product listing
              </h2>
              <span className="text-[11px] text-slate-400">
                Choose which product this auction is for.
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Listing
                </label>
                <select
                  name="productListingId"
                  value={form.productListingId}
                  onChange={handleChange}
                  disabled={loadingListings}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-60"
                >
                  {loadingListings && (
                    <option value="">Loading listings…</option>
                  )}
                  {!loadingListings && listings.length === 0 && (
                    <option value="">
                      No product listings found – create one first.
                    </option>
                  )}
                  {!loadingListings &&
                    listings.map((l) => (
                      <option key={l.listingId} value={l.listingId}>
                        {listingLabel(l)}
                      </option>
                    ))}
                </select>
                <p className="mt-1 text-[11px] text-slate-400">
                  Product listings are created from the Seller Listings page.
                </p>
              </div>
            </div>
          </section>

          {/* Lot details */}
          {/* (keep the rest of your sections unchanged, using the improved styling) */}
          {/* ... Lot details, Quantity & pricing, Timing, Notes, Actions ... */}
          {/* For brevity, reuse exactly what you had below this point */}

          {/* Lot details */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-800">
                Lot details
              </h2>
              <span className="text-[11px] text-slate-400">
                What are you selling?
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Commodity
                </label>
                <input
                  type="text"
                  name="commodity"
                  value={form.commodity}
                  onChange={handleChange}
                  placeholder="e.g. Kenyan AA Coffee"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Grade
                </label>
                <input
                  type="text"
                  name="grade"
                  value={form.grade}
                  onChange={handleChange}
                  placeholder="e.g. AA, BP1, Grade 1"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Origin
                </label>
                <input
                  type="text"
                  name="origin"
                  value={form.origin}
                  onChange={handleChange}
                  placeholder="e.g. Nyeri, Kenya"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Warehouse / location
                </label>
                <input
                  type="text"
                  name="warehouse"
                  value={form.warehouse}
                  onChange={handleChange}
                  placeholder="e.g. Nairobi warehouse 1"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </section>

          {/* Quantity & pricing */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-800">
                Quantity & pricing
              </h2>
              <span className="text-[11px] text-slate-400">
                How much and at what price?
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Lot size
                </label>
                <input
                  type="text"
                  name="lotSize"
                  value={form.lotSize}
                  onChange={handleChange}
                  placeholder="e.g. 60kg"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Unit
                </label>
                <select
                  name="unit"
                  value={form.unit}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="bags">Bags</option>
                  <option value="sacks">Sacks</option>
                  <option value="tonnes">Tonnes</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Quantity
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  min="1"
                  placeholder="e.g. 100"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Currency
                </label>
                <select
                  name="currency"
                  value={form.currency}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="KES">KES</option>
                  <option value="USD">USD</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Opening price (per unit)
                </label>
                <input
                  type="number"
                  name="openingPrice"
                  value={form.openingPrice}
                  onChange={handleChange}
                  min="0"
                  placeholder="e.g. 3200"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Reserve price (optional)
                </label>
                <input
                  type="number"
                  name="reservePrice"
                  value={form.reservePrice}
                  onChange={handleChange}
                  min="0"
                  placeholder="e.g. 3000"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </section>

          {/* Timing */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-800">Timing</h2>
              <span className="text-[11px] text-slate-400">
                When should bidding run?
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Auction start
                </label>
                <input
                  type="datetime-local"
                  name="startDate"
                  value={form.startDate}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Auction end
                </label>
                <input
                  type="datetime-local"
                  name="endDate"
                  value={form.endDate}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </section>

          {/* Notes */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-800">
                Additional notes
              </h2>
              <span className="text-[11px] text-slate-400">
                Optional conditions for buyers
              </span>
            </div>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={3}
              placeholder="Any special conditions, certifications, delivery notes…"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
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
              {loading ? "Creating…" : "Create auction"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

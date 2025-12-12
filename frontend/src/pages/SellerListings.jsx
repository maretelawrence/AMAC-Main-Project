// src/pages/SellerListings.jsx
import { useEffect, useMemo, useState } from "react";

export default function SellerListings({ onBack, onCreateListing, onViewListing }) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  async function fetchListings() {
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

      const res = await fetch("/api/all-product-listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sellerId }),
      });

      const data = await res.json();
      console.log("SELLER LISTINGS (page):", res.status, data);

      if (!res.ok) {
        setError(data.error || "Failed to load product listings.");
        return;
      }

      setListings(data.listings || []);
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchListings();
  }, []);

  const stats = useMemo(() => {
    const total = listings.length;
    const approved = listings.filter((l) => l.isApproved === true).length;
    const inStock = listings.filter((l) => (l.stockQuantity || 0) > 0).length;
    return { total, approved, inStock };
  }, [listings]);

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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
                Seller view
              </p>
              <h1 className="mt-2 text-xl sm:text-2xl font-bold">
                My product listings
              </h1>
              <p className="text-xs sm:text-sm text-emerald-50 mt-1">
                Manage the products you offer into auctions and direct orders.
              </p>
              {error && (
                <p className="mt-1 text-[11px] text-amber-200">
                  {error}
                </p>
              )}
              {actionError && (
                <p className="mt-1 text-[11px] text-red-200">
                  {actionError}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onCreateListing}
                className="hidden sm:inline-flex px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/95 text-emerald-700 border border-emerald-100 hover:bg-white shadow-sm"
              >
                + Add product listing
              </button>
              <button
                onClick={onBack}
                className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
              >
                ← Back to dashboard
              </button>
            </div>
          </div>

          {/* Stats */}
          {!loading && !error && (
            <div className="grid grid-cols-3 gap-3 text-xs mt-1">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/20">
                <span className="h-2 w-2 rounded-full bg-slate-200" />
                <div>
                  <p className="text-[11px] text-slate-100">Total listings</p>
                  <p className="text-sm font-semibold text-white">
                    {stats.total}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-300/50">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                <div>
                  <p className="text-[11px] text-emerald-100">Approved</p>
                  <p className="text-sm font-semibold text-white">
                    {stats.approved}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sky-500/20 border border-sky-300/50">
                <span className="h-2 w-2 rounded-full bg-sky-200" />
                <div>
                  <p className="text-[11px] text-sky-100">In stock</p>
                  <p className="text-sm font-semibold text-white">
                    {stats.inStock}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-4">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">
                Product listings
              </h2>
              <p className="text-xs text-slate-500">
                Configure the products that can be auctioned or ordered.
              </p>
            </div>
            <p className="text-xs text-slate-500">
              {loading
                ? "Loading listings…"
                : `${listings.length} listings`}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Product</th>
                  <th className="text-left py-2.5 px-4">Origin</th>
                  <th className="text-right py-2.5 px-4">Price</th>
                  <th className="text-right py-2.5 px-4">Stock</th>
                  <th className="text-right py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Created</th>
                  <th className="text-right py-2.5 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading listings…
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-4 px-4 text-xs text-red-600 text-center"
                    >
                      {error}
                    </td>
                  </tr>
                ) : listings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No product listings found.
                    </td>
                  </tr>
                ) : (
                  listings.map((l) => {
                    const name =
                      l.commodityName ||
                      l.productName ||
                      l.listingId;
                    const origin =
                      l.origin || l.location || "—";
                    const price = l.price;
                    const stock = l.stockQuantity;
                    const created = l.createdAt || l.createdOn;

                    return (
                      <tr key={l.listingId} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-4 align-top">
                          <p className="text-slate-800 font-medium text-xs sm:text-sm">
                            {name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {l.listingId}
                          </p>
                        </td>
                        <td className="py-2.5 px-4 text-xs text-slate-600 align-top">
                          {origin}
                        </td>
                        <td className="py-2.5 px-4 text-right text-xs text-slate-800 align-top">
                          {price != null ? `KES ${price.toLocaleString()}` : "—"}
                        </td>
                        <td className="py-2.5 px-4 text-right text-xs text-slate-700 align-top">
                          {stock != null ? stock : "—"}
                        </td>
                        <td className="py-2.5 px-4 text-right align-top">
                          <ListingStatusBadge isApproved={l.isApproved} />
                        </td>
                        <td className="py-2.5 px-4 text-right text-xs text-slate-600 align-top">
                          {formatDateTime(created)}
                        </td>
                        <td className="py-2.5 px-4 text-right align-top">
                          <div className="inline-flex gap-2">
                            <button
                              type="button"
                              onClick={() => onViewListing && onViewListing(l.listingId)}
                              className="px-2.5 py-1 rounded-full text-[11px] border border-slate-200 text-slate-700 hover:bg-slate-50"
                            >
                              View
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

function ListingStatusBadge({ isApproved }) {
  const base =
    "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium";

  if (isApproved === true) {
    return (
      <span className={`${base} bg-emerald-50 text-emerald-700`}>
        Approved
      </span>
    );
  }
  if (isApproved === false) {
    return (
      <span className={`${base} bg-amber-50 text-amber-700`}>
        Pending approval
      </span>
    );
  }
  return (
    <span className={`${base} bg-slate-100 text-slate-600`}>
      Unknown
    </span>
  );
}

// src/pages/AdminProducts.jsx
import { useEffect, useState } from "react";

export default function AdminProducts({ onBack }) {
  const [products, setProducts] = useState([]);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const [prodRes, listRes] = await Promise.all([
          fetch("/api/all-products"),
          fetch("/api/all-admin-product-listings"),
        ]);

        const prodData = await prodRes.json();
        const listData = await listRes.json();
        console.log("ADMIN PRODUCTS:", prodRes.status, prodData);
        console.log("ADMIN LISTINGS:", listRes.status, listData);

        if (!prodRes.ok) {
          setError(prodData.error || "Failed to load products.");
          return;
        }
        if (!listRes.ok) {
          setError(listData.error || "Failed to load listings.");
          return;
        }

        setProducts(prodData.products || []);
        setListings(listData.listings || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading admin products.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  async function handleApprove(listingId, status) {
    try {
      setUpdatingId(listingId);

      const body = {
        listingId,
        status, // "approved" or "rejected"
        productType: "long-lasting",
      };

      const res = await fetch("/api/approve-product-listing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      console.log("APPROVE LISTING:", res.status, data);

      if (!res.ok) {
        alert(data.error || "Failed to update listing.");
        return;
      }

      setListings((prev) =>
        prev.map((l) =>
          l.listingId === listingId ? { ...l, status } : l
        )
      );
    } catch (err) {
      console.error(err);
      alert("Network error updating listing.");
    } finally {
      setUpdatingId(null);
    }
  }

  function statusPill(status, isApproved) {
    const s = (status || "").toLowerCase() || (isApproved ? "approved" : "pending");
    const base =
      "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium";
    if (s === "approved") {
      return (
        <span className={`${base} bg-emerald-50 text-emerald-700`}>
          Approved
        </span>
      );
    }
    if (s === "pending") {
      return (
        <span className={`${base} bg-amber-50 text-amber-700`}>
          Pending
        </span>
      );
    }
    if (s === "rejected") {
      return (
        <span className={`${base} bg-rose-50 text-rose-700`}>
          Rejected
        </span>
      );
    }
    return (
      <span className={`${base} bg-slate-100 text-slate-600`}>
        {status || "Unknown"}
      </span>
    );
  }

  const totalProducts = products.length;
  const totalListings = listings.length;
  const pendingListings = listings.filter(
    (l) => (l.status || "").toLowerCase() === "pending" || !l.status
  ).length;
  const approvedListings = listings.filter(
    (l) => (l.status || "").toLowerCase() === "approved" || l.isApproved
  ).length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Products
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Products & listings
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Manage master products and approve seller product listings.
            </p>
            {error && (
              <p className="mt-1 text-[11px] text-amber-200">
                {error}
              </p>
            )}
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back to admin dashboard
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Summary */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <SummaryCard
            label="Products"
            value={loading ? "…" : totalProducts}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryCard
            label="Listings"
            value={loading ? "…" : totalListings}
            color="bg-slate-100 text-slate-800"
          />
          <SummaryCard
            label="Pending listings"
            value={loading ? "…" : pendingListings}
            color="bg-amber-100 text-amber-800"
          />
          <SummaryCard
            label="Approved listings"
            value={loading ? "…" : approvedListings}
            color="bg-emerald-100 text-emerald-800"
          />
        </section>

        {/* Products list */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">
              Products
            </h2>
            <p className="text-xs text-slate-500">
              {products.length} products
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Name</th>
                  <th className="text-left py-2.5 px-4">Category</th>
                  <th className="text-left py-2.5 px-4">Product ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading…
                    </td>
                  </tr>
                ) : products.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No products found.
                    </td>
                  </tr>
                ) : (
                  products.map((p, idx) => (
                    <tr
                      key={p.productId || idx}
                      className="hover:bg-slate-50/70"
                    >
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {p.name || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600">
                        {p.category || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-500">
                        {p.productId || "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Listings with approve/reject */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">
                Product listings
              </h2>
              <p className="text-xs text-slate-500">
                Approve or reject seller-submitted listings.
              </p>
            </div>
            <p className="text-xs text-slate-500">
              {listings.length} listings
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Listing</th>
                  <th className="text-left py-2.5 px-4">Product</th>
                  <th className="text-left py-2.5 px-4">Seller</th>
                  <th className="text-left py-2.5 px-4">Status</th>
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
                      Loading…
                    </td>
                  </tr>
                ) : listings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No listings found.
                    </td>
                  </tr>
                ) : (
                  listings.map((l, idx) => (
                    <tr
                      key={l.listingId || idx}
                      className="hover:bg-slate-50/70"
                    >
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {l.listingId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {l.productId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {l.sellerId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs">
                        {statusPill(l.status, l.isApproved)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs">
                        <div className="inline-flex gap-1">
                          <button
                            type="button"
                            disabled={updatingId === l.listingId}
                            onClick={() =>
                              handleApprove(l.listingId, "approved")
                            }
                            className="px-2 py-1 rounded-full border border-emerald-200 text-emerald-700 hover:bg-emerald-50 disabled:opacity-60"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            disabled={updatingId === l.listingId}
                            onClick={() =>
                              handleApprove(l.listingId, "rejected")
                            }
                            className="px-2 py-1 rounded-full border border-rose-200 text-rose-700 hover:bg-rose-50 disabled:opacity-60"
                          >
                            Reject
                          </button>
                        </div>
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

function SummaryCard({ label, value, color }) {
  return (
    <div
      className={`rounded-2xl shadow-sm border border-slate-100 px-4 py-3 flex flex-col justify-between ${color}`}
    >
      <p className="text-[11px] uppercase tracking-wide opacity-80">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold">
        {value}
      </p>
    </div>
  );
}

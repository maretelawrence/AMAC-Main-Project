// src/pages/SellerAuctions.jsx
import { useEffect, useMemo, useState } from "react";

export default function SellerAuctions({ onBack, onCreateAuction, onViewAuction }) {
  const [auctions, setAuctions] = useState([]);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingListings, setLoadingListings] = useState(true);
  const [error, setError] = useState("");
  const [listingsError, setListingsError] = useState("");
  const [actionError, setActionError] = useState("");
  const [closingId, setClosingId] = useState(null);

  // Fetch auctions
  useEffect(() => {
    async function fetchAuctions() {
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

        const res = await fetch("/api/seller-auctions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sellerId }),
        });

        const data = await res.json();
        console.log("SELLER AUCTIONS:", res.status, data);

        if (!res.ok) {
          setError(data.error || "Failed to load auctions.");
          return;
        }

        setAuctions(data.auctions || []);
      } catch (err) {
        console.error(err);
        setError("Network error. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchAuctions();
  }, []);

  // Fetch product listings
  useEffect(() => {
    async function fetchListings() {
      try {
        setLoadingListings(true);
        setListingsError("");

        const stored = localStorage.getItem("user");
        if (!stored) {
          setListingsError("Not logged in.");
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
        console.log("SELLER LISTINGS:", res.status, data);

        if (!res.ok) {
          setListingsError(data.error || "Failed to load product listings.");
          return;
        }

        setListings(data.listings || []);
      } catch (err) {
        console.error(err);
        setListingsError("Network error loading product listings.");
      } finally {
        setLoadingListings(false);
      }
    }

    fetchListings();
  }, []);

  // Map listingId -> listing
  const listingMap = useMemo(() => {
    const map = {};
    for (const l of listings) {
      if (l.listingId) {
        map[l.listingId] = l;
      }
    }
    return map;
  }, [listings]);

  // Derived stats
  const stats = useMemo(() => {
    const total = auctions.length;
    const active = auctions.filter((a) => a.status === "active").length;
    const withBid = auctions.filter((a) => a.currentBid && a.currentBid > 0).length;
    return { total, active, withBid };
  }, [auctions]);

  // Close auction handler
  async function handleCloseAuction(auctionId) {
    try {
      setActionError("");
      setClosingId(auctionId);

      const stored = localStorage.getItem("user");
      if (!stored) {
        setActionError("Not logged in.");
        setClosingId(null);
        return;
      }
      const user = JSON.parse(stored);
      const sellerId = user.uid;

      const payload = {
        auctionId,
        sellerId,
        status: "closed",
      };

      const res = await fetch("/api/update-auction", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("UPDATE AUCTION:", res.status, data);

      if (!res.ok) {
        setActionError(data.error || "Failed to update auction.");
        return;
      }

      // Update local state
      setAuctions((prev) =>
        prev.map((a) =>
          a.auctionId === auctionId ? { ...a, status: "closed" } : a
        )
      );
    } catch (err) {
      console.error(err);
      setActionError("Network error closing auction.");
    } finally {
      setClosingId(null);
    }
  }

  // Simple date formatting helper
  function formatDateTime(value) {
    if (!value) return "—";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value; // fallback to raw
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
      {/* Top bar - gradient like AuctionDetails */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
                Seller view
              </p>
              <h1 className="mt-2 text-xl sm:text-2xl font-bold">
                My auctions
              </h1>
              <p className="text-xs sm:text-sm text-emerald-50 mt-1">
                Track live, upcoming and closed auctions for your lots.
              </p>
              {listingsError && (
                <p className="mt-1 text-[11px] text-amber-200">
                  {listingsError}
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
                onClick={onCreateAuction}
                className="hidden sm:inline-flex px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/95 text-emerald-700 border border-emerald-100 hover:bg-white shadow-sm"
              >
                + Create auction
              </button>
              <button
                onClick={onBack}
                className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
              >
                ← Back to dashboard
              </button>
            </div>
          </div>

          {/* Stats strip */}
          {!loading && !error && (
            <div className="grid grid-cols-3 gap-3 text-xs mt-1">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/20">
                <span className="h-2 w-2 rounded-full bg-slate-200" />
                <div>
                  <p className="text-[11px] text-slate-100">Total auctions</p>
                  <p className="text-sm font-semibold text-white">
                    {stats.total}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-300/50">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                <div>
                  <p className="text-[11px] text-emerald-100">Active</p>
                  <p className="text-sm font-semibold text-white">
                    {stats.active}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sky-500/20 border border-sky-300/50">
                <span className="h-2 w-2 rounded-full bg-sky-200" />
                <div>
                  <p className="text-[11px] text-sky-100">With bids</p>
                  <p className="text-sm font-semibold text-white">
                    {stats.withBid}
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
                Auction overview
              </h2>
              <p className="text-xs text-slate-500">
                Manage your lots and monitor bidding activity.
              </p>
            </div>
            <p className="text-xs text-slate-500">
              {loading
                ? "Loading auctions…"
                : `${auctions.length} auctions`}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Auction</th>
                  <th className="text-left py-2.5 px-4">Lot</th>
                  <th className="text-left py-2.5 px-4">Origin</th>
                  <th className="text-right py-2.5 px-4">Bids</th>
                  <th className="text-right py-2.5 px-4">Best price</th>
                  <th className="text-right py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Started</th>
                  <th className="text-right py-2.5 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading auctions…
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-4 px-4 text-xs text-red-600 text-center"
                    >
                      {error}
                    </td>
                  </tr>
                ) : auctions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No auctions found for this seller.
                    </td>
                  </tr>
                ) : (
                  auctions.map((a) => {
                    const listing = listingMap[a.productListingId];
                    const commodityName =
                      listing?.commodityName ||
                      listing?.productName ||
                      a.productListingId ||
                      a.auctionId;
                    const origin =
                      listing?.origin ||
                      listing?.location ||
                      "—";

                    return (
                      <tr key={a.auctionId} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-4 align-top">
                          <p className="text-slate-800 font-medium text-xs sm:text-sm">
                            {commodityName}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {a.auctionId}
                          </p>
                        </td>
                        <td className="py-2.5 px-4 text-xs text-slate-600 align-top">
                          {a.quantity} units
                        </td>
                        <td className="py-2.5 px-4 text-xs text-slate-600 align-top">
                          {origin}
                        </td>
                        <td className="py-2.5 px-4 text-right text-xs text-slate-700 align-top">
                          {a.currentBid ? 1 : 0}
                        </td>
                        <td className="py-2.5 px-4 text-right text-xs text-slate-800 align-top">
                          {a.currentBid
                            ? `KES ${a.currentBid.toLocaleString()}`
                            : "—"}
                        </td>
                        <td className="py-2.5 px-4 text-right align-top">
                          <StatusBadge status={a.status} />
                        </td>
                        <td className="py-2.5 px-4 text-right text-xs text-slate-600 align-top">
                          {formatDateTime(a.startTime || a.createdAt)}
                        </td>
                        <td className="py-2.5 px-4 text-right align-top">
                          <div className="inline-flex gap-2">
                            <button
                              type="button"
                              onClick={() => onViewAuction(a.auctionId)}
                              className="px-2.5 py-1 rounded-full text-[11px] border border-slate-200 text-slate-700 hover:bg-slate-50"
                            >
                              View
                            </button>
                            {a.status === "active" && (
                              <button
                                type="button"
                                onClick={() => handleCloseAuction(a.auctionId)}
                                disabled={closingId === a.auctionId}
                                className="px-2.5 py-1 rounded-full text-[11px] border border-emerald-200 text-emerald-700 hover:bg-emerald-50 disabled:opacity-60"
                              >
                                {closingId === a.auctionId
                                  ? "Closing…"
                                  : "Close"}
                              </button>
                            )}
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

function StatusBadge({ status }) {
  const base =
    "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium";

  if (status === "active" || status === "Live") {
    return (
      <span className={`${base} bg-emerald-50 text-emerald-700`}>
        {status}
      </span>
    );
  }
  if (status === "Under review") {
    return (
      <span className={`${base} bg-amber-50 text-amber-700`}>
        Under review
      </span>
    );
  }
  return (
    <span className={`${base} bg-slate-100 text-slate-600`}>
      {status || "Closed"}
    </span>
  );
}

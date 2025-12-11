// src/pages/AuctionDetails.jsx
import { useEffect, useState } from "react";

export default function AuctionDetails({ onBack, mode = "seller", auctionId }) {
  const isSeller = mode === "seller";

  const [auction, setAuction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [closing, setClosing] = useState(false);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    async function fetchAuction() {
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

        let res;

        if (isSeller) {
          const sellerId = user.uid;
          res = await fetch("/api/seller-single-auction", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ auctionId, sellerId }),
          });
        } else {
          // Buyer mode: Buyer Auction details endpoint
          res = await fetch("/api/buyer/auction-details", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ auctionId }),
          });
        }

        const data = await res.json();
        console.log("SINGLE AUCTION:", mode, res.status, data);

        if (!res.ok) {
          setError(data.error || "Failed to load auction.");
          return;
        }

        setAuction(data);
      } catch (err) {
        console.error(err);
        setError("Network error. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    if (auctionId) {
      fetchAuction();
    } else {
      setError("Missing auctionId.");
      setLoading(false);
    }
  }, [auctionId, isSeller, mode]);

  async function handleCloseFromDetails() {
    try {
      setActionError("");
      setClosing(true);

      const stored = localStorage.getItem("user");
      if (!stored) {
        setActionError("Not logged in.");
        setClosing(false);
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
      console.log("UPDATE AUCTION (details):", res.status, data);

      if (!res.ok) {
        setActionError(data.error || "Failed to update auction.");
        return;
      }

      setAuction((prev) => (prev ? { ...prev, status: "closed" } : prev));
    } catch (err) {
      console.error(err);
      setActionError("Network error closing auction.");
    } finally {
      setClosing(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-xs text-slate-500">Loading auction…</p>
      </div>
    );
  }

  if (error || !auction) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-3">
        <p className="text-xs text-red-600">
          {error || "Auction not found."}
        </p>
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
    auctionId: id,
    productListingId,
    quantity,
    status,
    startTime,
    currentBid,
    bids = [],
  } = auction;

  const currency = "KES";
  const unit = "units";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              {isSeller ? "Seller view" : "Buyer view"}
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Auction details
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Auction {id} · Listing {productListingId}
            </p>
            {actionError && (
              <p className="mt-1 text-[11px] text-amber-200">
                {actionError}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {isSeller && status === "active" && (
              <button
                type="button"
                onClick={handleCloseFromDetails}
                disabled={closing}
                className="hidden sm:inline-flex px-3 py-1.5 text-xs sm:text-sm rounded-full bg-emerald-500 text-white border border-emerald-300 hover:bg-emerald-600 disabled:opacity-60"
              >
                {closing ? "Closing…" : "Close auction"}
              </button>
            )}
            <button
              onClick={onBack}
              className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
            >
              ← Back to {isSeller ? "seller auctions" : "buyer products"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Summary cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Status</p>
            <StatusBadge status={status} />
            <p className="mt-2 text-[11px] text-slate-500">
              Started at: {startTime}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Current bid (per unit)</p>
            <p className="text-lg font-semibold text-slate-900">
              {currentBid ? `${currency} ${currentBid.toLocaleString()}` : "—"}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Highest bid placed so far.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Quantity</p>
            <p className="text-sm font-semibold text-slate-900">
              {quantity} {unit}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Total units offered in this auction.
            </p>
          </div>
        </section>

        {/* Details + bids */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lot details */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-800 mb-1">
              Lot information
            </h2>
            <DetailRow label="Auction ID" value={id} />
            <DetailRow label="Product listing" value={productListingId} />
            <DetailRow label="Quantity" value={`${quantity} ${unit}`} />
            <DetailRow label="Status" value={status} />
          </div>

          {/* Bids + actions */}
          <div className="lg:col-span-2 space-y-4">
            {/* Bids list */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <div>
                  <h2 className="text-sm font-semibold text-slate-800">
                    Current bids
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Sorted by time received from the backend.
                  </p>
                </div>
                <p className="text-xs text-slate-500">
                  {bids.length} bids
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="text-left py-2.5 px-4">
                        {isSeller ? "Bidder" : "Bidder ID"}
                      </th>
                      <th className="text-right py-2.5 px-4">Price / unit</th>
                      <th className="text-right py-2.5 px-4">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bids.length === 0 ? (
                      <tr>
                        <td
                          colSpan={3}
                          className="py-3 px-4 text-xs text-slate-500 text-center"
                        >
                          No bids yet.
                        </td>
                      </tr>
                    ) : (
                      bids.map((b, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/60">
                          <td className="py-2.5 px-4">
                            <p className="text-slate-800 text-xs sm:text-sm">
                              {b.bidderId}
                            </p>
                          </td>
                          <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                            {b.bid
                              ? `${currency} ${b.bid.toLocaleString()}`
                              : "—"}
                          </td>
                          <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                            {b.timestamp || "—"}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right panel: buyer vs seller */}
            {isSeller ? (
              <SellerActions
                status={status}
                closing={closing}
                onClose={handleCloseFromDetails}
              />
            ) : (
              <BuyerBidForm
                currency={currency}
                auctionId={id}
                onBidPlaced={(newBid) => {
                  setAuction((prev) =>
                    prev
                      ? {
                          ...prev,
                          currentBid: newBid ?? prev.currentBid,
                        }
                      : prev
                  );
                }}
              />
            )}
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

function SellerActions({ status, closing, onClose }) {
  const canClose = status === "active";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div>
        <p className="text-sm font-semibold text-slate-800 mb-1">
          Seller actions
        </p>
        <p className="text-xs text-slate-500">
          Export the bid book or close the auction when you are satisfied with
          the current bids.
        </p>
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-1.5 text-xs rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50">
          Export bids
        </button>
        <button
          type="button"
          onClick={onClose}
          disabled={!canClose || closing}
          className="px-3 py-1.5 text-xs rounded-full border border-emerald-200 text-emerald-700 hover:bg-emerald-50 disabled:opacity-60"
        >
          {closing ? "Closing…" : canClose ? "Close auction" : "Already closed"}
        </button>
      </div>
    </div>
  );
}

function BuyerBidForm({ currency, auctionId, onBidPlaced }) {
  const [bid, setBid] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const numericBid = Number(bid);
    if (!numericBid || numericBid <= 0) {
      setError("Enter a valid bid amount.");
      return;
    }

    try {
      setSubmitting(true);

      const stored = localStorage.getItem("user");
      if (!stored) {
        setError("Not logged in.");
        return;
      }
      const user = JSON.parse(stored);
      const bidderId = user.uid;

      const res = await fetch("/api/place-bid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          auctionId,
          bidderId,
          bid: numericBid,
        }),
      });

      const data = await res.json();
      console.log("PLACE BID:", res.status, data);

      if (!res.ok) {
        setError(data.error || "Could not place bid.");
        return;
      }

      setBid("");
      if (onBidPlaced) {
        onBidPlaced(data.currentBid || numericBid);
      }
    } catch (err) {
      console.error(err);
      setError("Network error placing bid.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-3">
      <p className="text-sm font-semibold text-slate-800">
        Place a bid on this lot
      </p>
      {error && (
        <p className="text-[11px] text-red-600">
          {error}
        </p>
      )}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3"
      >
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Bid price ({currency} / unit)
          </label>
          <input
            type="number"
            min="0"
            value={bid}
            onChange={(e) => setBid(e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="e.g. 3500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Quantity
          </label>
          <input
            type="number"
            min="1"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="e.g. 60"
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            disabled={submitting}
            className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 text-white font-medium hover:from-emerald-700 hover:to-sky-700 shadow-sm disabled:opacity-60"
          >
            {submitting ? "Submitting…" : "Submit bid"}
          </button>
        </div>
      </form>
      <p className="text-[11px] text-slate-500">
        Your bid is binding if accepted by the seller. Final settlement and
        delivery will follow AMAC standard terms.
      </p>
    </div>
  );
}

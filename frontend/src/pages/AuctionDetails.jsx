// src/pages/AuctionDetails.jsx
import { useEffect, useState } from "react";

export default function AuctionDetails({ 
  onBack, 
  mode = "seller", 
  auctionId, 
  user // ✅ Accept user as prop
}) {
  const isSeller = mode === "seller";

  const [auction, setAuction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [closing, setClosing] = useState(false);
  const [actionError, setActionError] = useState("");

  // Fetch auction details
  useEffect(() => {
    async function fetchAuction() {
      if (!auctionId) {
        setError("Missing auctionId.");
        setLoading(false);
        return;
      }

      if (!user?.uid) {
        setError("Not logged in.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        let res;

        if (isSeller) {
          res = await fetch("/api/seller-single-auction", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ auctionId, sellerId: user.uid }),
          });
        } else {
          // Buyer mode
          res = await fetch("/api/buyer/auction-details", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ auctionId }),
          });
        }

        const data = await res.json();
        console.log("AUCTION DETAILS:", mode, res.status, data);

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

    fetchAuction();
  }, [auctionId, isSeller, mode, user]);

  // Close auction (seller only)
  async function handleCloseAuction() {
    if (!user?.uid) {
      setActionError("Not logged in.");
      return;
    }

    try {
      setActionError("");
      setClosing(true);

      const res = await fetch("/api/update-auction", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          auctionId,
          sellerId: user.uid,
          status: "closed",
        }),
      });

      const data = await res.json();
      console.log("UPDATE AUCTION:", res.status, data);

      if (!res.ok) {
        setActionError(data.error || "Failed to close auction.");
        return;
      }

      alert("Auction closed successfully!");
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
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-teal-600"></div>
          <p className="text-slate-600 font-medium">Loading auction details...</p>
        </div>
      </div>
    );
  }

  if (error || !auction) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-900">Error Loading Auction</h3>
        <p className="text-sm text-red-600">{error || "Auction not found."}</p>
        {onBack && (
          <button
            onClick={onBack}
            className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800"
          >
            ← Back
          </button>
        )}
      </div>
    );
  }

  const {
    productListingId,
    quantity,
    status,
    startTime,
    currentBid,
    currentBidderId,
    bids = [],
  } = auction;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-teal-600 via-blue-600 to-slate-800 text-white sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <button
                  onClick={onBack}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  title="Back"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-bold">Auction Details</h1>
                    <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs font-semibold uppercase">
                      {isSeller ? "SELLER" : "BUYER"}
                    </span>
                  </div>
                  <p className="text-xs text-blue-100 mt-1">
                    Auction #{auctionId?.slice(-8)} · Product {productListingId?.slice(-8)}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Button */}
            {isSeller && status === "active" && (
              <button
                onClick={handleCloseAuction}
                disabled={closing}
                className="hidden md:block px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold disabled:opacity-50 transition-colors"
              >
                {closing ? "Closing..." : "Close Auction"}
              </button>
            )}
          </div>

          {/* Error Message */}
          {actionError && (
            <div className="mt-3 px-4 py-2 bg-red-500/20 border border-red-300/30 rounded-lg">
              <p className="text-xs text-red-100">{actionError}</p>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <SummaryCard
            label="Status"
            value={<StatusBadge status={status} />}
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />

          <SummaryCard
            label="Current Bid"
            value={`KES ${(currentBid || 0).toLocaleString()}`}
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />

          <SummaryCard
            label="Quantity"
            value={`${quantity || 0} units`}
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            }
          />

          <SummaryCard
            label="Total Bids"
            value={bids.length}
            icon={
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            }
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Auction Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Auction Information</h2>
              <div className="space-y-3 text-sm">
                <DetailRow label="Auction ID" value={`#${auctionId?.slice(-8)}`} />
                <DetailRow label="Product Listing" value={productListingId?.slice(-8)} />
                <DetailRow label="Quantity" value={`${quantity} units`} />
                <DetailRow label="Status" value={status} />
                <DetailRow label="Start Time" value={startTime || "—"} />
                {currentBidderId && (
                  <DetailRow label="Current Leader" value={`${currentBidderId.slice(0, 8)}...`} />
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Bids & Actions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bids Table */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200">
                <h2 className="text-lg font-bold text-slate-900">Bid History</h2>
                <p className="text-xs text-slate-600 mt-1">{bids.length} total bids placed</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-100 border-b-2 border-slate-200">
                    <tr>
                      <th className="text-left px-6 py-3 text-xs font-bold text-slate-700 uppercase">Bidder ID</th>
                      <th className="text-right px-6 py-3 text-xs font-bold text-slate-700 uppercase">Bid Amount</th>
                      <th className="text-right px-6 py-3 text-xs font-bold text-slate-700 uppercase">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {bids.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="py-12 text-center">
                          <p className="text-sm text-slate-500">No bids placed yet</p>
                        </td>
                      </tr>
                    ) : (
                      bids.map((bid, idx) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="px-6 py-4">
                            <p className="font-mono text-sm text-slate-900">{bid.bidderId?.slice(0, 12)}...</p>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <p className="font-bold text-slate-900">KES {(bid.bid || 0).toLocaleString()}</p>
                          </td>
                          <td className="px-6 py-4 text-right text-sm text-slate-600">
                            {bid.timestamp || "—"}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Actions Section */}
            {isSeller ? (
              <SellerActionsPanel
                status={status}
                closing={closing}
                onClose={handleCloseAuction}
              />
            ) : (
              <BuyerBidPanel
                auctionId={auctionId}
                user={user}
                currentBid={currentBid}
                status={status}
                onBidPlaced={(newBid) => {
                  setAuction((prev) =>
                    prev ? { ...prev, currentBid: newBid } : prev
                  );
                }}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// Summary Card Component
function SummaryCard({ label, value, icon }) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="text-slate-400">{icon}</div>
      </div>
      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold mb-1">{label}</p>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
    </div>
  );
}

// Detail Row Component
function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-slate-600 font-medium">{label}:</span>
      <span className="text-slate-900 font-semibold">{value || "—"}</span>
    </div>
  );
}

// Status Badge Component
function StatusBadge({ status }) {
  const config = {
    active: { bg: "bg-emerald-100", text: "text-emerald-800", label: "Active" },
    Live: { bg: "bg-emerald-100", text: "text-emerald-800", label: "Live" },
    closed: { bg: "bg-slate-100", text: "text-slate-700", label: "Closed" },
    ended: { bg: "bg-slate-100", text: "text-slate-700", label: "Ended" },
    "Under review": { bg: "bg-amber-100", text: "text-amber-800", label: "Under Review" },
  };

  const statusConfig = config[status] || { bg: "bg-slate-100", text: "text-slate-700", label: status || "Unknown" };

  return (
    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${statusConfig.bg} ${statusConfig.text}`}>
      {statusConfig.label}
    </span>
  );
}

// Seller Actions Panel
function SellerActionsPanel({ status, closing, onClose }) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
      <h3 className="text-lg font-bold text-slate-900 mb-4">Seller Actions</h3>
      <p className="text-sm text-slate-600 mb-4">
        Close this auction when you're satisfied with the current bids
      </p>
      <div className="flex gap-3">
        <button
          onClick={onClose}
          disabled={status !== "active" || closing}
          className="flex-1 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {closing ? "Closing..." : status === "active" ? "Close Auction" : "Auction Closed"}
        </button>
      </div>
    </div>
  );
}

// Buyer Bid Panel
function BuyerBidPanel({ auctionId, user, currentBid, status, onBidPlaced }) {
  const [bidAmount, setBidAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handlePlaceBid(e) {
    e.preventDefault();

    const numericBid = parseFloat(bidAmount);
    if (!numericBid || numericBid <= 0) {
      setError("Enter a valid bid amount.");
      return;
    }

    if (numericBid <= currentBid) {
      setError(`Bid must be higher than current bid (KES ${currentBid.toLocaleString()})`);
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const res = await fetch("/api/place-bid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          auctionId,
          bidderId: user.uid,
          bid: numericBid,
        }),
      });

      const data = await res.json();
      console.log("PLACE BID:", res.status, data);

      if (!res.ok) {
        setError(data.error || "Could not place bid.");
        return;
      }

      alert("✅ Bid placed successfully!");
      setBidAmount("");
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
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
      <h3 className="text-lg font-bold text-slate-900 mb-2">Place Your Bid</h3>
      <p className="text-sm text-slate-600 mb-4">
        Current bid: <span className="font-bold text-emerald-700">KES {(currentBid || 0).toLocaleString()}</span>
      </p>

      {error && (
        <div className="mb-4 px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-xs text-red-700">{error}</p>
        </div>
      )}

      <form onSubmit={handlePlaceBid} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Your Bid Amount (KES per unit)
          </label>
          <input
            type="number"
            value={bidAmount}
            onChange={(e) => setBidAmount(e.target.value)}
            min={currentBid + 1}
            step="0.01"
            placeholder={`Minimum: ${currentBid + 1}`}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            required
          />
        </div>

        <button
          type="submit"
          disabled={submitting || status !== "active"}
          className="w-full py-3 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-lg font-bold hover:from-teal-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
        >
          {submitting ? "Placing Bid..." : status === "active" ? "Place Bid" : "Auction Closed"}
        </button>
      </form>

      <p className="text-xs text-slate-500 mt-4">
        💡 Your bid is binding if accepted by the seller
      </p>
    </div>
  );
}

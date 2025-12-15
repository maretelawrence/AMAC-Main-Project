// src/pages/BuyerAuctions.jsx
import { useEffect, useState } from "react";

export default function BuyerAuctions({ user, activeView, onNavigate, onBack, onViewAuction }) {
  const [auctions, setAuctions] = useState([]);
  const [myBids, setMyBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  // Fetch all auctions
  useEffect(() => {
    async function fetchAuctions() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/buyer-auctions");
        const data = await res.json();
        console.log("BUYER AUCTIONS:", res.status, data);

        if (!res.ok) {
          setError(data.error || "Failed to load auctions.");
          return;
        }

        setAuctions(data || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading auctions.");
      } finally {
        setLoading(false);
      }
    }

    fetchAuctions();
  }, []);

  // Fetch buyer's pending bids
  useEffect(() => {
    async function fetchMyBids() {
      if (!user?.uid) return;

      try {
        const res = await fetch("/api/buyer-pending-bids", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bidderId: user.uid }),
        });

        const data = await res.json();
        console.log("MY PENDING BIDS:", res.status, data);

        if (res.ok) {
          setMyBids(data || []);
        }
      } catch (err) {
        console.error("Error fetching my bids:", err);
      }
    }

    fetchMyBids();
  }, [user]);

  // Filter auctions
  const filtered = auctions.filter((auction) => {
    const term = search.toLowerCase();
    if (!term) return true;
    return (
      auction.auctionId?.toLowerCase().includes(term) ||
      auction.productListingId?.toLowerCase().includes(term) ||
      auction.status?.toLowerCase().includes(term)
    );
  });

  // Calculate stats
  const activeAuctions = auctions.filter((a) => a.status === "active").length;
  const endedAuctions = auctions.filter((a) => a.status === "ended").length;
  const myActiveBids = myBids.filter((b) => b.auctionStatus === "active").length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Vibrant Gradient Header (Kept as is) */}
      <header className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-700 shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            {/* Left: Title */}
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-all"
                title="Back"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Live Auctions
                </h1>
                <p className="text-xs text-teal-100">
                  {loading ? "Loading..." : `${filtered.length} auctions available`}
                </p>
              </div>
            </div>

            {/* Right: Quick Nav */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => onNavigate("buyer-products")}
                className="px-3 py-1.5 text-sm text-white hover:bg-white/20 rounded-lg transition-all"
              >
                Products
              </button>
              <button
                onClick={() => onNavigate("buyer-orders")}
                className="px-3 py-1.5 text-sm text-white hover:bg-white/20 rounded-lg transition-all"
              >
                Orders
              </button>
              <button
                onClick={() => onNavigate("dashboard")}
                className="px-3 py-1.5 text-sm text-white hover:bg-white/20 rounded-lg transition-all"
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Clean Light Background for Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Error Message */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-3 shadow-sm">
            <div className="flex items-start gap-2">
              <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="text-sm font-semibold text-red-900">Error</h3>
                <p className="text-xs text-red-700 mt-0.5">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Clean Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          <StatCard 
            label="Total Auctions" 
            value={loading ? "..." : auctions.length} 
            gradient="from-slate-600 to-slate-700"
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            }
          />
          <StatCard 
            label="Active Now" 
            value={loading ? "..." : activeAuctions} 
            gradient="from-emerald-500 to-emerald-600"
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
          />
          <StatCard 
            label="Ended" 
            value={loading ? "..." : endedAuctions} 
            gradient="from-blue-500 to-blue-600"
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <StatCard 
            label="My Active Bids" 
            value={loading ? "..." : myActiveBids} 
            gradient="from-amber-500 to-amber-600"
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            }
          />
        </div>

        {/* White Card for Tabs and Search */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-3 mb-5">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Tabs */}
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === "all"
                    ? "bg-teal-600 text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                All ({auctions.length})
              </button>
              <button
                onClick={() => setActiveTab("my-bids")}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === "my-bids"
                    ? "bg-teal-600 text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                My Bids ({myBids.length})
              </button>
            </div>

            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search auctions..."
                  className="w-full pl-10 pr-3 py-1.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content Based on Active Tab */}
        {activeTab === "all" ? (
          <AuctionsGrid auctions={filtered} loading={loading} onViewAuction={onViewAuction} />
        ) : (
          <MyBidsGrid bids={myBids} loading={loading} onViewAuction={onViewAuction} />
        )}
      </main>
    </div>
  );
}

// Clean Stat Card with Subtle Gradient
function StatCard({ label, value, gradient, icon }) {
  return (
    <div className={`bg-gradient-to-br ${gradient} rounded-lg shadow-md p-3 hover:shadow-lg transition-all`}>
      <div className="flex items-center justify-between mb-2">
        <div className="text-white/90">{icon}</div>
        <div className="w-2 h-2 bg-white/40 rounded-full"></div>
      </div>
      <p className="text-xs text-white/80 font-medium uppercase tracking-wide mb-1">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  );
}

// Auctions Grid
function AuctionsGrid({ auctions, loading, onViewAuction }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-teal-600 mb-3"></div>
        <p className="text-sm text-slate-600 font-medium">Loading auctions...</p>
      </div>
    );
  }

  if (auctions.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-10 text-center shadow-sm">
        <div className="w-20 h-20 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">No auctions found</h3>
        <p className="text-sm text-slate-600">Check back later for new listings</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {auctions.map((auction) => (
        <AuctionCard key={auction.auctionId} auction={auction} onViewAuction={() => onViewAuction(auction.auctionId)} />
      ))}
    </div>
  );
}

// Clean White Auction Card
function AuctionCard({ auction, onViewAuction }) {
  const isActive = auction.status === "active";

  return (
    <article className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-xl hover:border-teal-300 transition-all">
      {/* Status Badge */}
      <div className={`px-3 py-1.5 flex items-center justify-between ${
        isActive ? 'bg-emerald-500' : 'bg-slate-400'
      }`}>
        <span className="text-xs font-bold text-white uppercase tracking-wide">
          {auction.status || "Unknown"}
        </span>
        {isActive && (
          <span className="flex items-center gap-1 text-xs text-white">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
            Live
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Auction ID */}
        <div>
          <p className="text-xs text-slate-500 mb-0.5 font-medium">Auction ID</p>
          <p className="font-mono text-sm font-bold text-slate-900">
            #{auction.auctionId?.slice(-8)}
          </p>
        </div>

        {/* Current Bid */}
        <div className="bg-emerald-50 rounded-lg p-2 border border-emerald-200">
          <p className="text-xs text-emerald-700 mb-0.5 font-medium">Current Bid</p>
          <p className="text-xl font-bold text-emerald-700">
            KES {(auction.currentBid || 0).toLocaleString()}
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
          <div>
            <p className="text-slate-500">Quantity</p>
            <p className="font-semibold text-slate-900">{auction.quantity || "—"}</p>
          </div>
          <div>
            <p className="text-slate-500">Total Bids</p>
            <p className="font-semibold text-slate-900">{auction.bidCount || 0}</p>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onViewAuction}
          className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-sm font-semibold transition-colors shadow-md hover:shadow-lg"
        >
          View & Bid
        </button>
      </div>
    </article>
  );
}

// My Bids Grid - Clean White Table
function MyBidsGrid({ bids, loading, onViewAuction }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-teal-600 mb-3"></div>
        <p className="text-sm text-slate-600 font-medium">Loading your bids...</p>
      </div>
    );
  }

  if (bids.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-10 text-center shadow-sm">
        <div className="w-20 h-20 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">No active bids</h3>
        <p className="text-sm text-slate-600">You haven't placed any bids yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left px-4 py-3 text-xs font-bold text-slate-700 uppercase tracking-wide">Auction</th>
              <th className="text-right px-4 py-3 text-xs font-bold text-slate-700 uppercase tracking-wide">My Bid</th>
              <th className="text-right px-4 py-3 text-xs font-bold text-slate-700 uppercase tracking-wide">Current</th>
              <th className="text-center px-4 py-3 text-xs font-bold text-slate-700 uppercase tracking-wide">Status</th>
              <th className="text-center px-4 py-3 text-xs font-bold text-slate-700 uppercase tracking-wide">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {bids.map((bid) => (
              <tr key={bid.auctionId} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">
                  <p className="font-mono text-sm font-semibold text-slate-900">
                    #{bid.auctionId?.slice(-8)}
                  </p>
                </td>
                <td className="px-4 py-3 text-right">
                  <p className="text-sm font-bold text-slate-900">
                    KES {(bid.bid || 0).toLocaleString()}
                  </p>
                </td>
                <td className="px-4 py-3 text-right">
                  <p className="text-sm font-bold text-emerald-700">
                    KES {(bid.currentBid || 0).toLocaleString()}
                  </p>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                    bid.auctionStatus === "active" 
                      ? "bg-emerald-100 text-emerald-800" 
                      : "bg-slate-100 text-slate-800"
                  }`}>
                    {bid.auctionStatus || "Unknown"}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => onViewAuction(bid.auctionId)}
                    className="px-4 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-sm"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

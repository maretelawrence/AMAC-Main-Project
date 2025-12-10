// src/pages/SellerAuctions.jsx
const MOCK_AUCTIONS = [
  {
    id: "A-001",
    commodity: "Kenyan AA Coffee",
    lotSize: "60kg × 100 bags",
    origin: "Nyeri, Kenya",
    status: "Live",
    bids: 12,
    bestPrice: "KES 3,450 / bag",
    closesIn: "3h 20m",
  },
  {
    id: "A-002",
    commodity: "Yellow Maize",
    lotSize: "90kg × 500 bags",
    origin: "Uasin Gishu, Kenya",
    status: "Under review",
    bids: 5,
    bestPrice: "KES 520 / bag",
    closesIn: "—",
  },
  {
    id: "A-003",
    commodity: "Black Tea CTC BP1",
    lotSize: "50kg × 200 sacks",
    origin: "Kericho, Kenya",
    status: "Closed",
    bids: 18,
    bestPrice: "KES 2,250 / sack",
    closesIn: "Closed",
  },
];

export default function SellerAuctions({ onBack, onCreateAuction, onViewAuction }) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Seller – My auctions
            </h1>
            <p className="text-sm text-slate-500">
              Track live, upcoming and closed auctions for your lots.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCreateAuction}
              className="hidden sm:inline-flex px-3 py-2 text-xs sm:text-sm rounded-full border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
            >
              Create auction
            </button>
            <button
              onClick={onBack}
              className="px-3 py-2 text-xs sm:text-sm rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              ← Back to dashboard
            </button>
          </div>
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
              {MOCK_AUCTIONS.length} auctions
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
                  <th className="text-right py-2.5 px-4">Closes</th>
                  <th className="text-right py-2.5 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_AUCTIONS.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-4">
                      <p className="text-slate-800 font-medium text-xs sm:text-sm">
                        {a.commodity}
                      </p>
                      <p className="text-[11px] text-slate-500">{a.id}</p>
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {a.lotSize}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {a.origin}
                    </td>
                    <td className="py-2.5 px-4 text-right text-xs text-slate-700">
                      {a.bids}
                    </td>
                    <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                      {a.bestPrice}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <StatusBadge status={a.status} />
                    </td>
                    <td className="py-2.5 px-4 text-right text-xs text-slate-600">
                      {a.closesIn}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={onViewAuction}
                          className="px-2.5 py-1 rounded-full text-[11px] border border-slate-200 text-slate-700 hover:bg-slate-50"
                        >
                          View
                        </button>
                        {a.status === "Live" && (
                          <button
                            type="button"
                            className="px-2.5 py-1 rounded-full text-[11px] border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                          >
                            Close
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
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
  if (status === "Live") {
    return (
      <span className={`${base} bg-emerald-50 text-emerald-700`}>Live</span>
    );
  }
  if (status === "Under review") {
    return (
      <span className={`${base} bg-amber-50 text-amber-700`}>
        Under review
      </span>
    );
  }
  return <span className={`${base} bg-slate-100 text-slate-600`}>Closed</span>;
}

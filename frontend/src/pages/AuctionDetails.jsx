// src/pages/AuctionDetails.jsx
const MOCK_AUCTION = {
  id: "A-001",
  commodity: "Kenyan AA Coffee",
  grade: "AA",
  origin: "Nyeri, Kenya",
  warehouse: "Nairobi Warehouse 1",
  lotSize: "60kg",
  unit: "bags",
  quantity: 100,
  status: "Live",
  openingPrice: 3200,
  bestPrice: 3450,
  currency: "KES",
  closesIn: "3h 20m",
};

const MOCK_BIDS = [
  { id: "B-101", bidder: "Buyer Co. Ltd", price: 3450, quantity: 60, time: "10:15" },
  { id: "B-099", bidder: "Global Traders", price: 3400, quantity: 60, time: "09:50" },
  { id: "B-095", bidder: "East Africa Foods", price: 3350, quantity: 120, time: "09:10" },
];

export default function AuctionDetails({ onBack, mode = "seller" }) {
  const isSeller = mode === "seller";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {isSeller ? "Seller – Auction details" : "Buyer – Auction details"}
            </h1>
            <p className="text-sm text-slate-500">
              {MOCK_AUCTION.commodity} · {MOCK_AUCTION.id}
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            ← Back to {isSeller ? "seller auctions" : "buyer products"}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Summary cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Status</p>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700">
              {MOCK_AUCTION.status} · closes in {MOCK_AUCTION.closesIn}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Best bid (per unit)</p>
            <p className="text-lg font-semibold text-slate-900">
              {MOCK_AUCTION.currency} {MOCK_AUCTION.bestPrice.toLocaleString()}
            </p>
            <p className="text-[11px] text-slate-500">
              Opening price: {MOCK_AUCTION.currency}{" "}
              {MOCK_AUCTION.openingPrice.toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Lot size</p>
            <p className="text-sm font-semibold text-slate-900">
              {MOCK_AUCTION.lotSize} · {MOCK_AUCTION.quantity} {MOCK_AUCTION.unit}
            </p>
            <p className="text-[11px] text-slate-500">
              Origin: {MOCK_AUCTION.origin}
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
            <DetailRow label="Commodity" value={MOCK_AUCTION.commodity} />
            <DetailRow label="Grade" value={MOCK_AUCTION.grade} />
            <DetailRow label="Origin" value={MOCK_AUCTION.origin} />
            <DetailRow label="Warehouse" value={MOCK_AUCTION.warehouse} />
            <DetailRow
              label="Quantity"
              value={`${MOCK_AUCTION.quantity} ${MOCK_AUCTION.unit} (${MOCK_AUCTION.lotSize} each)`}
            />
          </div>

          {/* Bids + bid form / seller actions */}
          <div className="lg:col-span-2 space-y-4">
            {/* Bids list */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <h2 className="text-sm font-semibold text-slate-800">
                  Current bids
                </h2>
                <p className="text-xs text-slate-500">
                  {MOCK_BIDS.length} bids
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="text-left py-2.5 px-4">
                        {isSeller ? "Buyer" : "Bid ID"}
                      </th>
                      <th className="text-right py-2.5 px-4">Price / unit</th>
                      <th className="text-right py-2.5 px-4">Quantity</th>
                      <th className="text-right py-2.5 px-4">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {MOCK_BIDS.map(b => (
                      <tr key={b.id} className="hover:bg-slate-50/60">
                        <td className="py-2.5 px-4">
                          <p className="text-slate-800 text-xs sm:text-sm">
                            {isSeller ? b.bidder : b.id}
                          </p>
                          {isSeller && (
                            <p className="text-[11px] text-slate-500">{b.id}</p>
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                          {MOCK_AUCTION.currency} {b.price.toLocaleString()}
                        </td>
                        <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                          {b.quantity} {MOCK_AUCTION.unit}
                        </td>
                        <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                          {b.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right panel: different for buyer vs seller */}
            {isSeller ? (
              <SellerActions />
            ) : (
              <BuyerBidForm currency={MOCK_AUCTION.currency} />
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

function SellerActions() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div>
        <p className="text-sm font-semibold text-slate-800 mb-1">
          Seller actions
        </p>
        <p className="text-xs text-slate-500">
          Close auction manually or export bid book for offline review.
        </p>
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-1.5 text-xs rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50">
          Export bids
        </button>
        <button className="px-3 py-1.5 text-xs rounded-full border border-emerald-200 text-emerald-700 hover:bg-emerald-50">
          Close auction
        </button>
      </div>
    </div>
  );
}

function BuyerBidForm({ currency }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-3">
      <p className="text-sm font-semibold text-slate-800">
        Place a bid on this lot
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Bid price ({currency} / unit)
          </label>
          <input
            type="number"
            min="0"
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
          <button className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 text-white font-medium hover:from-emerald-700 hover:to-sky-700 shadow-sm">
            Submit bid
          </button>
        </div>
      </div>
      <p className="text-[11px] text-slate-500">
        Your bid is binding if accepted by the seller. Final settlement and
        delivery will follow AMAC standard terms.
      </p>
    </div>
  );
}

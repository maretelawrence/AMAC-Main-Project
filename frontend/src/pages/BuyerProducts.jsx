// src/pages/BuyerProducts.jsx
import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";

const MOCK_BUYER_PRODUCTS = [
  {
    id: "B-001",
    name: "Kenyan AA Coffee",
    category: "exports",
    supplier: "AMAC Trading House",
    price: 3200,
    unit: "60kg bag",
    image: "/images/coffee_2.jpg",
    origin: "Nyeri, Kenya",
    grade: "AA",
    availableQty: "500 bags",
    status: "Open for bids",
  },
  {
    id: "B-002",
    name: "Black Tea CTC",
    category: "exports",
    supplier: "Highland Tea Co.",
    price: 2100,
    unit: "50kg sack",
    image: "/images/tea2.jpg",
    origin: "Kericho, Kenya",
    grade: "BP1",
    availableQty: "300 sacks",
    status: "Open for offers",
  },
  {
    id: "B-003",
    name: "Yellow Maize",
    category: "grains",
    supplier: "AgriCo Aggregators",
    price: 480,
    unit: "90kg bag",
    image: "/images/maize.jpg",
    origin: "Uasin Gishu, Kenya",
    grade: "Grade 1",
    availableQty: "2,000 bags",
    status: "Live auction",
  },
];

export default function BuyerProducts({
  user,
  activeView,
  onNavigate,
  onBack,
  onViewAuction,
  onPrepareOrder,
}) {
  const [search, setSearch] = useState("");

  const filtered = MOCK_BUYER_PRODUCTS.filter((p) => {
    const term = search.toLowerCase();
    if (!term) return true;
    return (
      p.name.toLowerCase().includes(term) ||
      p.supplier.toLowerCase().includes(term) ||
      p.origin.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <Sidebar user={user} activeView={activeView} onNavigate={onNavigate} />

      {/* Main column */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                Buyer product catalog
              </h1>
              <p className="text-sm text-slate-500">
                View live AMAC listings and prepare orders or bids.
              </p>
            </div>
            <button
              onClick={onBack}
              className="px-3 py-2 text-xs sm:text-sm rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              ← Back to dashboard
            </button>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-4">
          {/* Search */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="w-full md:w-2/3">
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                    🔍
                  </span>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by commodity, origin or supplier…"
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
              <p className="text-xs text-slate-500">
                {filtered.length} of {MOCK_BUYER_PRODUCTS.length} listings
              </p>
            </div>
          </section>

          {/* Product cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col"
              >
                <div className="relative">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-40 sm:h-44 object-cover"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="inline-flex px-2 py-0.5 rounded-full text-[11px] bg-black/60 text-white capitalize">
                      {p.category === "grains" && "Grain"}
                      {p.category === "exports" && "Export"}
                      {p.category === "fresh" && "Fresh produce"}
                    </span>
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <span className="inline-flex px-2 py-0.5 rounded-full text-[11px] bg-emerald-50 text-emerald-700">
                      {p.status}
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">
                    {p.name}
                  </h3>
                  <p className="text-xs text-slate-500 mb-1">{p.supplier}</p>
                  <p className="text-xs text-slate-500 mb-2">
                    {p.origin} · Grade {p.grade}
                  </p>
                  <p className="text-xs text-slate-500 mb-3">
                    Available: {p.availableQty}
                  </p>

                  <div className="mt-auto space-y-3">
                    <div>
                      <span className="text-lg font-semibold text-slate-900">
                        KES {p.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-500 ml-1">
                        / {p.unit}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={onPrepareOrder}
                        className="flex-1 py-2 rounded-full text-xs font-medium bg-gradient-to-r from-emerald-600 to-sky-600 text-white hover:from-emerald-700 hover:to-sky-700"
                      >
                        Prepare order
                      </button>
                      <button
                        type="button"
                        onClick={onViewAuction}
                        className="flex-1 py-2 rounded-full text-xs font-medium border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                      >
                        View auction
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

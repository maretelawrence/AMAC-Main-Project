// src/pages/Marketplace.jsx
import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";

const MOCK_PRODUCTS = [
  {
    id: "P-001",
    name: "Kenyan AA Coffee",
    category: "exports", // non-perishable
    supplier: "AMAC Trading House",
    price: 3200,
    unit: "60kg bag",
    description: "Premium export-grade Arabica coffee from Kenyan highlands.",
    image: "/images/coffee_2.jpg",
    inStock: true,
    origin: "Nyeri, Kenya",
    grade: "AA",
    certifications: ["Organic", "Rainforest Alliance"],
  },
  {
    id: "P-002",
    name: "Black Tea CTC",
    category: "exports", // non-perishable
    supplier: "Highland Tea Co.",
    price: 2100,
    unit: "50kg sack",
    description: "CTC black tea suitable for bulk export and blending.",
    image: "/images/tea2.jpg",
    inStock: true,
    origin: "Kericho, Kenya",
    grade: "BP1",
    certifications: ["Fairtrade"],
  },
  {
    id: "P-003",
    name: "Yellow Maize",
    category: "grains", // non-perishable
    supplier: "AgriCo Aggregators",
    price: 480,
    unit: "90kg bag",
    description: "Warehouse-dried yellow maize, fit for millers and feed.",
    image: "/images/maize.jpg",
    inStock: true,
    origin: "Uasin Gishu, Kenya",
    grade: "Grade 1",
    certifications: ["MoA Standard"],
  },
  {
    id: "P-004",
    name: "Sugarcane for Milling",
    category: "fresh", // perishable
    supplier: "River Valley Growers",
    price: 3500,
    unit: "tonne",
    description: "Field-harvested sugarcane ready for mill delivery.",
    image: "/images/sugarcane.jpg",
    inStock: false,
    origin: "Western Kenya",
    grade: "Industrial",
    certifications: [],
  },
];

const CATEGORY_OPTIONS = [
  { value: "all", label: "All commodities" },
  { value: "fresh", label: "Fresh (perishable)" },
  { value: "non-perishable", label: "Non‑perishable" },
];

export default function Marketplace({ onBack, activeView, user, onNavigate }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const filtered = MOCK_PRODUCTS.filter((p) => {
    // category filter
    let matchesCategory = true;
    if (activeCategory === "fresh") {
      matchesCategory = p.category === "fresh";
    } else if (activeCategory === "non-perishable") {
      matchesCategory = p.category !== "fresh";
    }

    // search filter
    const term = search.toLowerCase();
    const matchesSearch =
      !term ||
      p.name.toLowerCase().includes(term) ||
      p.supplier.toLowerCase().includes(term) ||
      (p.origin && p.origin.toLowerCase().includes(term));

    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return a.name.localeCompare(b.name);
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
                AMAC Marketplace
              </h1>
              <p className="text-sm text-slate-500">
                Browse structured listings across coffee, tea, grains and fresh
                produce.
              </p>
            </div>
            {onBack && (
              <button
                onClick={onBack}
                className="px-3 py-1.5 text-xs sm:text-sm rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                ← Back to dashboard
              </button>
            )}
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Filters row */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Search */}
              <div className="w-full md:w-1/2">
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                    🔍
                  </span>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by commodity, supplier, origin…"
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Sort */}
              <div className="flex items-center gap-2 md:justify-end">
                <span className="text-xs text-slate-500">Sort by</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="name">Name</option>
                  <option value="price-low">Price: Low → High</option>
                  <option value="price-high">Price: High → Low</option>
                </select>
              </div>
            </div>

            {/* Category chips: fresh vs non-perishable vs all */}
            <div className="flex flex-wrap gap-2">
              {CATEGORY_OPTIONS.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-sm border ${
                    activeCategory === cat.value
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </section>

          {/* Product grid */}
          <section>
            {filtered.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center text-sm text-slate-500">
                No commodities match your filters. Try adjusting your search.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                      <div className="absolute top-2 left-2 flex items-center">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[11px] bg-black/60 text-white capitalize">
                          {p.category === "fresh" && "Fresh produce"}
                          {p.category === "grains" && "Grains & staples"}
                          {p.category === "exports" && "Export commodity"}
                        </span>
                        {p.category === "fresh" && (
                          <span className="ml-1 inline-flex px-2 py-0.5 rounded-full text-[10px] bg-red-50 text-red-700">
                            Perishable
                          </span>
                        )}
                      </div>
                      {!p.inStock && (
                        <div className="absolute top-2 right-2">
                          <span className="inline-flex px-2 py-0.5 rounded-full text-[11px] bg-red-600 text-white">
                            Not available
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="text-sm font-semibold text-slate-900 mb-1">
                        {p.name}
                      </h3>
                      <p className="text-xs text-slate-500 mb-1">
                        {p.supplier}
                      </p>
                      <p className="text-xs text-slate-500 mb-3">
                        {p.origin} · Grade {p.grade}
                      </p>
                      <p className="text-xs text-slate-600 mb-4 line-clamp-2">
                        {p.description}
                      </p>

                      <div className="mt-auto">
                        <div className="flex items-baseline justify-between mb-3">
                          <div>
                            <span className="text-lg font-semibold text-slate-900">
                              KES {p.price.toLocaleString()}
                            </span>
                            <span className="text-xs text-slate-500 ml-1">
                              / {p.unit}
                            </span>
                          </div>
                        </div>
                        {p.certifications && p.certifications.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-3">
                            {p.certifications.map((c) => (
                              <span
                                key={c}
                                className="inline-flex px-2 py-0.5 rounded-full text-[10px] bg-emerald-50 text-emerald-700"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        )}
                        <button
                          type="button"
                          disabled={!p.inStock}
                          className={`w-full py-2.5 rounded-full text-xs font-medium ${
                            p.inStock
                              ? "bg-gradient-to-r from-emerald-600 to-sky-600 text-white hover:from-emerald-700 hover:to-sky-700 shadow-sm"
                              : "bg-slate-100 text-slate-400 cursor-not-allowed"
                          }`}
                        >
                          {p.inStock
                            ? "View trade details"
                            : "Temporarily unavailable"}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

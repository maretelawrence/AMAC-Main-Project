// src/pages/BuyerProducts.jsx
import { useState, useEffect } from "react";

export default function BuyerProducts({
  user,
  activeView,
  onNavigate,
  onBack,
  onViewAuction,
  onPrepareOrder,
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Fetch products from API
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/buyer-products");
        const data = await res.json();
        console.log("BUYER PRODUCTS:", res.status, data);

        if (!res.ok) {
          setError(data.error || "Failed to load products.");
          return;
        }

        setProducts(data.listings || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading products.");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Filter products
  const filtered = products.filter((p) => {
    const term = search.toLowerCase();
    const matchesSearch = !term || 
      p.productName?.toLowerCase().includes(term) ||
      p.name?.toLowerCase().includes(term) ||
      p.category?.toLowerCase().includes(term);
    
    const matchesCategory = categoryFilter === "all" || 
      p.category?.toLowerCase() === categoryFilter.toLowerCase();

    return matchesSearch && matchesCategory && p.isApproved !== false;
  });

  // Get unique categories
  const categories = ["all", ...new Set(products.map(p => p.category).filter(Boolean))];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Fixed Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <button
                  onClick={onBack}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  title="Back to Dashboard"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-bold">Browse Products</h1>
                    <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs font-semibold uppercase tracking-wide">
                      BUYER · PRODUCTS
                    </span>
                  </div>
                  <p className="text-xs text-emerald-100 mt-1">
                    {loading ? "Loading..." : `${filtered.length} products available`}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => onNavigate("buyer-auctions")}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
              >
                View Auctions
              </button>
              <button
                onClick={() => onNavigate("buyer-orders")}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
              >
                My Orders
              </button>
              <button
                onClick={() => onNavigate("dashboard")}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Error Message */}
        {error && (
          <div className="mb-5 bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-red-900">Error Loading Products</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products by name or category..."
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                    categoryFilter === cat
                      ? "bg-emerald-600 text-white shadow-md"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat === "all" ? "All Products" : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200 border-t-emerald-600"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
              </div>
            </div>
            <p className="text-slate-600 font-medium mt-4">Loading products...</p>
            <p className="text-sm text-slate-500 mt-1">Please wait while we fetch the latest listings</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
            <div className="max-w-sm mx-auto">
              <div className="w-20 h-20 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">No Products Found</h3>
              <p className="text-sm text-slate-600 mb-4">
                {search || categoryFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "No products are available at the moment. Check back later!"}
              </p>
              {(search || categoryFilter !== "all") && (
                <button
                  onClick={() => {
                    setSearch("");
                    setCategoryFilter("all");
                  }}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard
                key={product.listingId}
                product={product}
                onPrepareOrder={() => onPrepareOrder(product)}
                onNavigate={onNavigate} // ✅ Pass onNavigate instead
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function ProductCard({ product, onPrepareOrder, onNavigate }) { // ✅ Changed prop
  const productName = product.productName || product.name || "Product";
  const price = parseFloat(product.price) || 0;
  const stockQuantity = parseInt(product.stockQuantity) || 0;
  const unit = product.unit || "unit";
  const category = product.category || "General";
  const imageUrl = product.imageUrl || product.image || "/images/placeholder.jpg";

  // Status indicator
  const getStatus = () => {
    if (stockQuantity === 0) return { text: "Out of Stock", color: "bg-red-500" };
    if (stockQuantity < 10) return { text: "Low Stock", color: "bg-amber-500" };
    return { text: "Available", color: "bg-emerald-500" };
  };

  const status = getStatus();

  return (
    <article className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-emerald-200 transition-all duration-300">
      {/* Image Section */}
      <div className="relative h-48 bg-slate-100 overflow-hidden">
        <img
          src={imageUrl}
          alt={productName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect fill='%23f1f5f9' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%2394a3b8'%3ENo Image%3C/text%3E%3C/svg%3E";
          }}
        />
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-slate-900 rounded-full text-xs font-semibold shadow-sm">
            {category}
          </span>
        </div>

        {/* Status Indicator */}
        <div className="absolute top-3 right-3">
          <div className={`w-3 h-3 rounded-full ${status.color} shadow-lg ring-2 ring-white`} title={status.text}></div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 space-y-3">
        {/* Product Name */}
        <div>
          <h3 className="font-bold text-slate-900 text-base line-clamp-2 min-h-[48px] group-hover:text-emerald-700 transition-colors">
            {productName}
          </h3>
        </div>

        {/* Product Details */}
        <div className="space-y-1.5 text-xs text-slate-600">
          {product.seller && (
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="truncate">{product.seller.firstName} {product.seller.lastName}</span>
            </div>
          )}
          
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <span className={stockQuantity > 0 ? "text-slate-700 font-medium" : "text-red-600 font-medium"}>
              {stockQuantity > 0 ? `${stockQuantity.toLocaleString()} ${unit}s available` : "Out of stock"}
            </span>
          </div>
        </div>

        {/* Price Section */}
        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-emerald-700">
              {price.toLocaleString()}
            </span>
            <span className="text-sm text-slate-500">KES / {unit}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            onClick={onPrepareOrder}
            disabled={stockQuantity === 0}
            className="col-span-2 py-3 px-4 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white rounded-lg font-semibold text-sm shadow-md hover:shadow-lg disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-200"
          >
            {stockQuantity === 0 ? "Out of Stock" : "Order Now"}
          </button>
          
          {/* ✅ FIXED: Navigate to auctions page */}
          <button
            onClick={() => onNavigate("buyer-auctions")}
            className="col-span-2 py-2.5 px-4 border-2 border-slate-200 hover:border-emerald-200 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg font-medium text-sm transition-all duration-200"
          >
            View Auctions
          </button>
        </div>
      </div>
    </article>
  );
}

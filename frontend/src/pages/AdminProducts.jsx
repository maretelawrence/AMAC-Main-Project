// src/pages/AdminProducts.jsx
import { useEffect, useState } from "react";
import Modal from "../components/Modal";
import AddProductForm from "../components/AddProductForm";

export default function AdminProducts({ onBack }) {
  const [products, setProducts] = useState([]);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const [detailsItem, setDetailsItem] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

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

  // UPDATED: Handle adding a new product according to API documentation
  async function handleAddProduct(productData) {
    try {
      // Prepare JSON payload according to API spec
      const payload = {
        name: productData.name,
        description: productData.description,
        category: productData.category,
        // Note: API doesn't accept price, stock, or image in this endpoint
        // These might be handled differently in your backend
      };

      const res = await fetch("/api/add-product", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || data.message || "Failed to add product.");
        return;
      }

      // Add new product to local state
      if (data.product) {
        setProducts((prev) => [data.product, ...prev]);
      }

      setIsAddModalOpen(false);
      alert(data.message || "Product added successfully!");
    } catch (err) {
      console.error(err);
      alert("Network error adding product.");
    }
  }

  async function handleToggleApproval(listing) {
    const newStatus = listing.isApproved ? "rejected" : "approved";

    try {
      setUpdatingId(listing.listingId);

      const res = await fetch("/api/approve-product-listing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listingId: listing.listingId,
          status: newStatus,
          productType: "long-lasting",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Failed to update listing.");
        return;
      }

      setListings((prev) =>
        prev.map((x) =>
          x.listingId === listing.listingId
            ? { ...x, isApproved: newStatus === "approved", status: newStatus }
            : x
        )
      );
    } catch (err) {
      console.error(err);
      alert("Network error updating listing.");
    } finally {
      setUpdatingId(null);
    }
  }

  function statusPill(item) {
    const approved = item.isApproved;
    const s = approved ? "approved" : "pending";

    return s === "approved" ? (
      <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full text-[11px] font-medium">
        Approved
      </span>
    ) : (
      <span className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full text-[11px] font-medium">
        Pending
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          {/* Top row with back button */}
          <div className="flex items-center justify-between mb-3">
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Products
            </p>
            <button
              onClick={onBack}
              className="px-3 py-1.5 text-xs rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm transition-colors"
            >
              ← Back
            </button>
          </div>

          {/* Title and Add Product Button Row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold">
                Products & Listings
              </h1>
              <p className="text-xs sm:text-sm text-emerald-50 mt-1">
                Manage master products and approve seller product listings.
              </p>
              {error && (
                <p className="mt-1 text-[11px] text-amber-200">{error}</p>
              )}
            </div>

            {/* Add Product Button */}
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center justify-center gap-2 bg-white text-emerald-700 px-5 py-2.5 rounded-xl hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl font-semibold text-sm whitespace-nowrap"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Product
            </button>
          </div>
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

        {/* Products table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">Products</h2>
            <p className="text-xs text-slate-500">{products.length} products</p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Name</th>
                  <th className="text-left py-2.5 px-4">Category</th>
                  <th className="text-left py-2.5 px-4">Description</th>
                  <th className="text-left py-2.5 px-4">Product ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="py-4 px-4 text-center">
                      Loading…
                    </td>
                  </tr>
                ) : products.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-4 px-4 text-center">
                      No products found.
                    </td>
                  </tr>
                ) : (
                  products.map((p, idx) => (
                    <tr
                      key={p.productId || idx}
                      className="hover:bg-slate-50/70"
                    >
                      <td className="py-2.5 px-4">{p.name || "—"}</td>
                      <td className="py-2.5 px-4">{p.category || "—"}</td>
                      <td className="py-2.5 px-4">
                        {p.description
                          ? p.description.split(" ").slice(0, 4).join(" ") + "…"
                          : "—"}
                      </td>
                      <td className="py-2.5 px-4 text-slate-500">
                        {p.productId?.slice(0, 8)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Listings table */}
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
            <p className="text-xs text-slate-500">{listings.length} listings</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Image</th>
                  <th className="text-left py-2.5 px-4">Product</th>
                  <th className="text-left py-2.5 px-4">Seller</th>
                  <th className="text-left py-2.5 px-4">Price</th>
                  <th className="text-left py-2.5 px-4">Stock</th>
                  <th className="text-left py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="py-4 text-center">
                      Loading…
                    </td>
                  </tr>
                ) : listings.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-4 text-center">
                      No listings found.
                    </td>
                  </tr>
                ) : (
                  listings.map((l, idx) => (
                    <tr
                      key={l.listingId || idx}
                      className="hover:bg-slate-50/70"
                    >
                      {/* Image */}
                      <td className="py-2.5 px-4">
                        {l.images && l.images.length > 0 ? (
                          <img
                            src={`data:${l.images[0].mimeType};base64,${l.images[0].base64}`}
                            alt="Product"
                            className="w-12 h-12 object-cover rounded-md"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-slate-200 rounded-md flex items-center justify-center text-xs text-slate-500">
                            N/A
                          </div>
                        )}
                      </td>

                      {/* Product */}
                      <td className="py-2.5 px-4">
                        <span className="font-medium">
                          {l.product?.name || "Unknown"}
                        </span>
                        <div className="text-[10px] text-slate-500">
                          {l.product?.category || ""}
                        </div>
                      </td>

                      {/* Seller */}
                      <td className="py-2.5 px-4">
                        <span className="font-medium">
                          {l.seller?.firstName} {l.seller?.lastName}
                        </span>
                        <div className="text-[10px] text-slate-500">
                          {l.seller?.email || ""}
                        </div>
                      </td>

                      {/* Price */}
                      <td className="py-2.5 px-4">{l.price}</td>

                      {/* Stock */}
                      <td className="py-2.5 px-4">{l.stockQuantity}</td>

                      {/* Status */}
                      <td className="py-2.5 px-4">{statusPill(l)}</td>

                      {/* Actions */}
                      <td className="py-2.5 px-4 text-right">
                        <div className="inline-flex gap-1">
                          <button
                            disabled={updatingId === l.listingId}
                            onClick={() => handleToggleApproval(l)}
                            className={`px-2 py-1 rounded-full text-[11px] text-white ${
                              l.isApproved
                                ? "bg-rose-600 hover:bg-rose-700"
                                : "bg-emerald-600 hover:bg-emerald-700"
                            } disabled:opacity-50`}
                          >
                            {l.isApproved ? "Reject" : "Approve"}
                          </button>
                          <button
                            onClick={() => setDetailsItem(l)}
                            className="px-2 py-1 rounded-full text-[11px] bg-green-600 hover:bg-green-700 text-white"
                          >
                            Details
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

      {/* Add Product Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Product"
      >
        <AddProductForm
          onSubmit={handleAddProduct}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Listing Details popup */}
      {detailsItem && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-40">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md border border-slate-200 p-5 space-y-4 overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-800">
                Listing Details
              </h2>
              <button
                type="button"
                onClick={() => setDetailsItem(null)}
                className="text-xs text-slate-500 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            <form className="space-y-3">
              {/* Product */}
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Product
                </label>
                <input
                  type="text"
                  value={detailsItem.product?.name || ""}
                  readOnly
                  className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={detailsItem.product?.category || ""}
                  readOnly
                  className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Description
                </label>
                <textarea
                  value={detailsItem.product?.description || ""}
                  readOnly
                  rows={3}
                  className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 resize-none"
                />
              </div>

              {/* Seller info */}
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Seller
                </label>
                <input
                  type="text"
                  value={`${detailsItem.seller?.firstName || ""} ${
                    detailsItem.seller?.lastName || ""
                  }`}
                  readOnly
                  className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Email
                  </label>
                  <input
                    type="text"
                    value={detailsItem.seller?.email || ""}
                    readOnly
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={detailsItem.seller?.phone || ""}
                    readOnly
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  value={detailsItem.seller?.address || ""}
                  readOnly
                  className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                />
              </div>

              {/* Listing info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Price
                  </label>
                  <input
                    type="text"
                    value={detailsItem.price || ""}
                    readOnly
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Total Price
                  </label>
                  <input
                    type="text"
                    value={detailsItem.totalPrice || ""}
                    readOnly
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Commission
                  </label>
                  <input
                    type="text"
                    value={detailsItem.commissionAmount || ""}
                    readOnly
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Stock
                  </label>
                  <input
                    type="text"
                    value={detailsItem.stockQuantity || ""}
                    readOnly
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Status
                  </label>
                  <input
                    type="text"
                    value={detailsItem.isApproved ? "Approved" : "Pending"}
                    readOnly
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Warehouse
                  </label>
                  <input
                    type="text"
                    value={detailsItem.warehouseStatus || ""}
                    readOnly
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDetailsItem(null)}
                  className="px-3 py-1.5 text-[11px] rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
                >
                  suspend
                </button>
                <button
                  type="button"
                  onClick={() => setDetailsItem(null)}
                  className="px-4 py-1.5 text-[11px] rounded-full bg-emerald-600 text-white font-medium hover:bg-emerald-700"
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ label, value, color }) {
  return (
    <div
      className={`rounded-2xl shadow-sm border border-slate-100 px-4 py-3 flex flex-col justify-between ${color}`}
    >
      <p className="text-[11px] uppercase tracking-wide opacity-80">{label}</p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}

// src/pages/WarehouseStock.jsx
import { useEffect, useState } from "react";

export default function WarehouseStock({ user, onBack }) {
  const [stats, setStats] = useState({
    totalSkus: 0,
    totalUnits: 0,
    lowStock: 0,
    outOfStock: 0,
  });
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const warehouseId = user?.uid;

  useEffect(() => {
    async function fetchData() {
      if (!warehouseId) return;
      try {
        setLoading(true);
        setError("");

        const res = await fetch(
          `/api/warehouse-stock?warehouseId=${encodeURIComponent(
            warehouseId
          )}`
        );
        const json = await res.json();
        console.log("WAREHOUSE STOCK:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load stock.");
          return;
        }

        setStats({
          totalSkus: json.totalSkus || 0,
          totalUnits: json.totalUnits || 0,
          lowStock: json.lowStock || 0,
          outOfStock: json.outOfStock || 0,
        });
        setItems(json.items || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading stock.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [warehouseId]);

  const { totalSkus, totalUnits, lowStock, outOfStock } = stats;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/25">
              Warehouse · Stock
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Stock management
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50/90 mt-1">
              Live view of SKUs, stock levels, and storage locations.
            </p>
            {error && (
              <p className="mt-1 text-[11px] text-amber-200">
                {error}
              </p>
            )}
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back to warehouse dashboard
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Summary cards */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <SummaryCard
            label="Total SKUs"
            value={loading ? "…" : totalSkus}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryCard
            label="Total units"
            value={
              loading ? "…" : totalUnits.toLocaleString()
            }
            color="bg-emerald-100 text-emerald-800"
          />
          <SummaryCard
            label="Low stock"
            value={loading ? "…" : lowStock}
            color="bg-amber-100 text-amber-800"
          />
          <SummaryCard
            label="Out of stock"
            value={loading ? "…" : outOfStock}
            color="bg-rose-100 text-rose-800"
          />
        </section>

        {/* Stock table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">
                Inventory by product
              </h2>
              <p className="text-[11px] text-slate-500">
                Current on-hand and reserved quantities per SKU.
              </p>
            </div>
            <span className="text-[11px] text-slate-500">
              {loading ? "…" : `${items.length} SKUs`}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Product</th>
                  <th className="text-left py-2.5 px-4">SKU / Code</th>
                  <th className="text-left py-2.5 px-4">Location</th>
                  <th className="text-right py-2.5 px-4">On hand</th>
                  <th className="text-right py-2.5 px-4">Reserved</th>
                  <th className="text-left py-2.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading…
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No stock records found.
                    </td>
                  </tr>
                ) : (
                  items.map((item, idx) => (
                    <tr key={item.id || item.sku || idx} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {item.productName || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600">
                        {item.sku || item.code || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600">
                        {item.location || item.bin || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                        {item.onHand != null ? item.onHand : "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-700">
                        {item.reserved != null ? item.reserved : "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs">
                        <StatusPill onHand={item.onHand} reorderLevel={item.reorderLevel} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

function SummaryCard({ label, value, color }) {
  return (
    <div
      className={`rounded-2xl shadow-sm border border-slate-100 px-4 py-3 flex flex-col justify-between ${color}`}
    >
      <p className="text-[11px] uppercase tracking-wide opacity-80">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold">
        {value}
      </p>
    </div>
  );
}

function StatusPill({ onHand, reorderLevel }) {
  const qty = onHand ?? 0;
  const threshold = reorderLevel ?? 10;

  let cls = "bg-slate-100 text-slate-700";
  let label = "OK";

  if (qty <= 0) {
    cls = "bg-rose-50 text-rose-700";
    label = "Out of stock";
  } else if (qty <= threshold) {
    cls = "bg-amber-50 text-amber-700";
    label = "Low stock";
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${cls}`}>
      {label}
    </span>
  );
}

// src/pages/WarehouseReceived.jsx
import { useEffect, useState } from "react";

export default function WarehouseReceived({ user, onBack }) {
  const [stats, setStats] = useState({
    totalReceivedToday: 0,
    pendingPutaway: 0,
    damaged: 0,
    suppliers: 0,
  });
  const [rows, setRows] = useState([]);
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
          `/api/warehouse-received?warehouseId=${encodeURIComponent(
            warehouseId
          )}`
        );
        const json = await res.json();
        console.log("WAREHOUSE RECEIVED:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load received products.");
          return;
        }

        setStats({
          totalReceivedToday: json.totalReceivedToday || 0,
          pendingPutaway: json.pendingPutaway || 0,
          damaged: json.damaged || 0,
          suppliers: json.suppliers || 0,
        });
        setRows(json.receipts || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading received products.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [warehouseId]);

  const { totalReceivedToday, pendingPutaway, damaged, suppliers } = stats;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/25">
              Warehouse · Receiving
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Received products
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50/90 mt-1">
              Monitor inbound shipments, pending putaway, and damaged items.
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
            label="Received today"
            value={loading ? "…" : totalReceivedToday}
            color="bg-emerald-900 text-emerald-50"
          />
          <SummaryCard
            label="Pending putaway"
            value={loading ? "…" : pendingPutaway}
            color="bg-amber-100 text-amber-800"
          />
          <SummaryCard
            label="Damaged"
            value={loading ? "…" : damaged}
            color="bg-rose-100 text-rose-800"
          />
          <SummaryCard
            label="Suppliers today"
            value={loading ? "…" : suppliers}
            color="bg-sky-100 text-sky-800"
          />
        </section>

        {/* Received table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">
                Inbound receipts
              </h2>
              <p className="text-[11px] text-slate-500">
                Latest deliveries and check-ins.
              </p>
            </div>
            <span className="text-[11px] text-slate-500">
              {loading ? "…" : `${rows.length} records`}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Receipt</th>
                  <th className="text-left py-2.5 px-4">Product</th>
                  <th className="text-left py-2.5 px-4">Supplier</th>
                  <th className="text-right py-2.5 px-4">Qty</th>
                  <th className="text-left py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Received at</th>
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
                ) : rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No received products found.
                    </td>
                  </tr>
                ) : (
                  rows.map((r, idx) => (
                    <tr key={r.receiptId || idx} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {r.receiptId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {r.productName || r.productId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600">
                        {r.supplierName || r.supplierId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                        {r.quantity != null ? r.quantity : "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs">
                        <StatusPill status={r.status} />
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        {formatDate(r.receivedAt || r.createdAt)}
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

function StatusPill({ status }) {
  const s = (status || "").toLowerCase();
  let cls = "bg-slate-100 text-slate-700";
  let label = status || "Pending";

  if (s === "received" || s === "putaway") {
    cls = "bg-emerald-50 text-emerald-700";
    label = "Received";
  } else if (s === "pending") {
    cls = "bg-amber-50 text-amber-700";
    label = "Pending putaway";
  } else if (s === "damaged") {
    cls = "bg-rose-50 text-rose-700";
    label = "Damaged";
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${cls}`}>
      {label}
    </span>
  );
}

function formatDate(value) {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? String(value)
    : d.toLocaleString("en-KE");
}

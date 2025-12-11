import { useEffect, useState } from "react";

export default function WarehouseDispatch({ user, onBack }) {
  const [stats, setStats] = useState({
    ordersToDispatchToday: 0,
    dispatchedToday: 0,
    picking: 0,
    returnsPending: 0,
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
          `/api/warehouse-dispatch?warehouseId=${encodeURIComponent(
            warehouseId
          )}`
        );
        const json = await res.json();
        console.log("WAREHOUSE DISPATCH:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load dispatch queue.");
          return;
        }

        setStats({
          ordersToDispatchToday: json.ordersToDispatchToday || 0,
          dispatchedToday: json.dispatchedToday || 0,
          picking: json.picking || 0,
          returnsPending: json.returnsPending || 0,
        });
        setRows(json.dispatches || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading dispatch queue.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [warehouseId]);

  const { ordersToDispatchToday, dispatchedToday, picking, returnsPending } =
    stats;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/25">
              Warehouse · Dispatch
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Dispatch products
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50/90 mt-1">
              Track picking, packing, and outbound orders ready for shipment.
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
            label="To dispatch today"
            value={loading ? "…" : ordersToDispatchToday}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryCard
            label="Dispatched today"
            value={loading ? "…" : dispatchedToday}
            color="bg-emerald-100 text-emerald-800"
          />
          <SummaryCard
            label="In picking / packing"
            value={loading ? "…" : picking}
            color="bg-sky-100 text-sky-800"
          />
          <SummaryCard
            label="Returns pending"
            value={loading ? "…" : returnsPending}
            color="bg-amber-100 text-amber-800"
          />
        </section>

        {/* Dispatch table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">
                Outbound orders
              </h2>
              <p className="text-[11px] text-slate-500">
                Orders in picking, packing, or dispatched state.
              </p>
            </div>
            <span className="text-[11px] text-slate-500">
              {loading ? "…" : `${rows.length} orders`}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Order</th>
                  <th className="text-left py-2.5 px-4">Buyer</th>
                  <th className="text-left py-2.5 px-4">Status</th>
                  <th className="text-right py-2.5 px-4">Qty</th>
                  <th className="text-left py-2.5 px-4">Carrier / Method</th>
                  <th className="text-right py-2.5 px-4">Dispatch time</th>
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
                      No outbound orders found.
                    </td>
                  </tr>
                ) : (
                  rows.map((d, idx) => (
                    <tr key={d.dispatchId || d.orderId || idx} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {d.orderId || d.dispatchId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {d.buyerName || d.buyerEmail || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs">
                        <StatusPill status={d.status} />
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                        {d.totalQty != null ? d.totalQty : "—"}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600">
                        {d.carrier || d.shipMethod || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        {formatDate(d.dispatchedAt || d.updatedAt)}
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

  if (s === "picking") {
    cls = "bg-sky-50 text-sky-700";
    label = "Picking";
  } else if (s === "packed") {
    cls = "bg-amber-50 text-amber-700";
    label = "Packed";
  } else if (s === "dispatched" || s === "shipped") {
    cls = "bg-emerald-50 text-emerald-700";
    label = "Dispatched";
  } else if (s === "returned") {
    cls = "bg-rose-50 text-rose-700";
    label = "Returned";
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

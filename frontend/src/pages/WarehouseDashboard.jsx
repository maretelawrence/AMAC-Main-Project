// src/pages/WarehouseDashboard.jsx
const MOCK_DELIVERIES = [
  {
    id: "IN-001",
    commodity: "Yellow Maize",
    farmer: "FarmCo Aggregators",
    quantity: "90kg × 500 bags",
    origin: "Uasin Gishu, Kenya",
    status: "Awaiting inspection",
    receivedAt: "2025-03-12 09:15",
  },
  {
    id: "IN-002",
    commodity: "Kenyan AA Coffee",
    farmer: "Nyeri Co-op 01",
    quantity: "60kg × 150 bags",
    origin: "Nyeri, Kenya",
    status: "Sampling in progress",
    receivedAt: "2025-03-12 08:50",
  },
];

const MOCK_WRS = [
  {
    id: "WR-2025-001",
    commodity: "Yellow Maize",
    owner: "FarmCo Aggregators",
    quantity: "90kg × 500 bags",
    warehouse: "Nairobi WH1",
    status: "Active",
    issuedAt: "2025-03-11 15:20",
  },
  {
    id: "WR-2025-002",
    commodity: "Black Tea CTC BP1",
    owner: "Highland Tea Co.",
    quantity: "50kg × 200 sacks",
    warehouse: "Mombasa WH2",
    status: "Pledged",
    issuedAt: "2025-03-10 11:05",
  },
];

export default function WarehouseDashboard({ onBack }) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Warehouse / CMA
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Warehouse & CMA overview
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Monitor intake, CMA verification and warehouse receipts across AMAC warehouses.
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back to admin dashboard
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Summary row */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <WhStatCard
            label="Deliveries awaiting verification"
            value="7"
            note="Across all commodities"
          />
          <WhStatCard
            label="Active WRs"
            value="24"
            note="Available for trading / finance"
          />
          <WhStatCard
            label="Stock under custody"
            value="3,250 MT"
            note="All warehouses"
          />
        </section>

        {/* Incoming deliveries + WRs */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Incoming deliveries */}
          <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-700">
                  Incoming deliveries
                </p>
                <p className="text-[11px] text-slate-500">
                  Lots awaiting inspection & grading
                </p>
              </div>
              <button className="text-[11px] text-emerald-700 hover:underline">
                View all
              </button>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {MOCK_DELIVERIES.map((d) => (
                <div
                  key={d.id}
                  className="px-4 py-2.5 flex flex-col gap-0.5 hover:bg-slate-50/60"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-slate-800">{d.commodity}</p>
                    <span className="text-[11px] text-slate-500">{d.id}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {d.quantity} · {d.origin}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Supplier: {d.farmer}
                  </p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[11px] text-slate-400">
                      Received: {d.receivedAt}
                    </span>
                    <WhStatus status={d.status} />
                  </div>
                </div>
              ))}
              {MOCK_DELIVERIES.length === 0 && (
                <p className="px-4 py-4 text-[11px] text-slate-400 text-center">
                  No incoming deliveries.
                </p>
              )}
            </div>
          </div>

          {/* Warehouse receipts */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-700">
                  Warehouse receipts
                </p>
                <p className="text-[11px] text-slate-500">
                  Issued WRs under AMAC custody
                </p>
              </div>
              <button className="text-[11px] text-emerald-700 hover:underline">
                Export
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase">
                  <tr>
                    <th className="text-left py-2.5 px-3">WR number</th>
                    <th className="text-left py-2.5 px-3">Commodity</th>
                    <th className="text-left py-2.5 px-3">Owner</th>
                    <th className="text-left py-2.5 px-3">Warehouse</th>
                    <th className="text-left py-2.5 px-3">Quantity</th>
                    <th className="text-right py-2.5 px-3">Status</th>
                    <th className="text-right py-2.5 px-3">Issued at</th>
                    <th className="text-right py-2.5 px-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {MOCK_WRS.map((wr) => (
                    <tr key={wr.id} className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-3 text-slate-800">{wr.id}</td>
                      <td className="py-2.5 px-3 text-slate-700">
                        {wr.commodity}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">
                        {wr.owner}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">
                        {wr.warehouse}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">
                        {wr.quantity}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <WhWRStatus status={wr.status} />
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-500">
                        {wr.issuedAt}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button className="px-2.5 py-1 rounded-full border border-slate-200 text-[11px] text-slate-700 hover:bg-slate-50">
                          View details
                        </button>
                      </td>
                    </tr>
                  ))}
                  {MOCK_WRS.length === 0 && (
                    <tr>
                      <td
                        colSpan={8}
                        className="py-6 px-3 text-center text-slate-400"
                      >
                        No warehouse receipts yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function WhStatCard({ label, value, note }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-3 shadow-sm">
      <p className="text-[11px] text-slate-500 mb-1">{label}</p>
      <p className="text-base font-semibold text-slate-900">{value}</p>
      <p className="text-[11px] text-slate-400">{note}</p>
    </div>
  );
}

function WhStatus({ status }) {
  const base =
    "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium";
  if (status === "Awaiting inspection") {
    return (
      <span className={`${base} bg-amber-50 text-amber-700`}>
        Awaiting inspection
      </span>
    );
  }
  if (status === "Sampling in progress") {
    return (
      <span className={`${base} bg-sky-50 text-sky-700`}>
        Sampling in progress
      </span>
    );
  }
  return (
    <span className={`${base} bg-slate-100 text-slate-600`}>{status}</span>
  );
}

function WhWRStatus({ status }) {
  const base =
    "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium";
  if (status === "Active") {
    return (
      <span className={`${base} bg-emerald-50 text-emerald-700`}>Active</span>
    );
  }
  if (status === "Pledged") {
    return (
      <span className={`${base} bg-sky-50 text-sky-700`}>Pledged</span>
    );
  }
  return (
    <span className={`${base} bg-slate-100 text-slate-600`}>{status}</span>
  );
}

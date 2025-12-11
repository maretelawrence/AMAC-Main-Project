// src/pages/AdminAuctions.jsx
import { useEffect, useState } from "react";

export default function AdminAuctions({ onBack }) {
  const [data, setData] = useState({
    totalAuctions: 0,
    active: [],
    scheduled: [],
    canceled: [],
    previous: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAuctions() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/all-auctions-admin");
        const json = await res.json();
        console.log("ALL AUCTIONS ADMIN:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load admin auctions.");
          return;
        }

        setData({
          totalAuctions: json.totalAuctions || 0,
          active: json.active || [],
          scheduled: json.scheduled || [],
          canceled: json.canceled || [],
          previous: json.previous || [],
        });
      } catch (err) {
        console.error(err);
        setError("Network error loading auctions.");
      } finally {
        setLoading(false);
      }
    }

    fetchAuctions();
  }, []);

  function statusPill(status) {
    const s = (status || "").toLowerCase();
    let cls = "bg-slate-100 text-slate-700";
    if (s === "active") cls = "bg-emerald-50 text-emerald-700";
    else if (s === "scheduled") cls = "bg-sky-50 text-sky-700";
    else if (s === "canceled") cls = "bg-rose-50 text-rose-700";
    else if (s === "previous" || s === "completed")
      cls = "bg-slate-200 text-slate-700";

    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${cls}`}>
        {status || "—"}
      </span>
    );
  }

  function formatDate(value) {
    if (!value) return "—";
    if (value.seconds != null || value._seconds != null) {
      const s = value.seconds ?? value._seconds;
      return new Date(s * 1000).toLocaleString("en-KE");
    }
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleString("en-KE");
  }

  function renderSection(label, items, hint) {
    return (
      <section className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
          <div>
            <h2 className="text-sm font-semibold text-slate-800">
              {label}
            </h2>
            {hint && (
              <p className="text-[11px] text-slate-500">
                {hint}
              </p>
            )}
          </div>
          <p className="text-xs text-slate-500">
            {items.length} auctions
          </p>
        </div>
        <div className="flex-1 divide-y divide-slate-100">
          {loading ? (
            <p className="px-4 sm:px-6 py-3 text-xs text-slate-500">
              Loading…
            </p>
          ) : items.length === 0 ? (
            <p className="px-4 sm:px-6 py-3 text-xs text-slate-500">
              None.
            </p>
          ) : (
            items.map((a, idx) => (
              <div
                key={a.id || a.auctionId || idx}
                className="px-4 sm:px-6 py-3 text-xs flex justify-between items-center hover:bg-slate-50/70 cursor-default"
              >
                <div className="space-y-0.5">
                  <p className="font-medium text-slate-800">
                    {a.title || a.name || a.id || "Untitled auction"}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    ID: {a.id || a.auctionId || "—"}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Type: {a.type || a.category || "—"}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Starts: {formatDate(a.startTime || a.startAt)} · Ends:{" "}
                    {formatDate(a.endTime || a.endAt)}
                  </p>
                </div>
                <div className="ml-3 flex flex-col items-end gap-1">
                  {statusPill(a.status || label.split(" ")[0].toLowerCase())}
                  {typeof a.highestBid === "number" && (
                    <p className="text-[11px] text-slate-600">
                      Top bid: {a.highestBid}
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    );
  }

  const totalActive = data.active.length;
  const totalScheduled = data.scheduled.length;
  const totalCanceled = data.canceled.length;
  const totalPrevious = data.previous.length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Auctions
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Auction overview
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Monitor all marketplace auctions by lifecycle stage and status.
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
            ← Back to admin dashboard
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Summary chips */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <SummaryChip
            label="Total"
            value={loading ? "…" : data.totalAuctions}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryChip
            label="Active"
            value={loading ? "…" : totalActive}
            color="bg-emerald-100 text-emerald-700"
          />
          <SummaryChip
            label="Scheduled"
            value={loading ? "…" : totalScheduled}
            color="bg-sky-100 text-sky-700"
          />
          <SummaryChip
            label="Previous / canceled"
            value={loading ? "…" : totalPrevious + totalCanceled}
            color="bg-slate-100 text-slate-700"
          />
        </section>

        {/* Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {renderSection(
            "Active auctions",
            data.active,
            "Currently live and accepting bids."
          )}
          {renderSection(
            "Scheduled auctions",
            data.scheduled,
            "Upcoming auctions that have not yet started."
          )}
          {renderSection(
            "Canceled auctions",
            data.canceled,
            "Canceled or suspended by AMAC operations."
          )}
          {renderSection(
            "Previous auctions",
            data.previous,
            "Completed / closed auctions for reference."
          )}
        </div>
      </main>
    </div>
  );
}

function SummaryChip({ label, value, color }) {
  return (
    <div
      className={`rounded-2xl shadow-sm border border-slate-100 px-4 py-3 flex flex-col justify-between ${color}`}
    >
      <p className="text-[11px] uppercase tracking-wide opacity-80">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}

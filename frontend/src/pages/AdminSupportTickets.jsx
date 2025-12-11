// src/pages/AdminSupportTickets.jsx
import { useEffect, useState } from "react";

export default function AdminSupportTickets({ onBack }) {
  const [counts, setCounts] = useState({
    total: 0,
    open: 0,
    pending: 0,
    closed: 0,
  });
  const [tickets, setTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [respondText, setRespondText] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const [countsRes, ticketsRes] = await Promise.all([
          fetch("/api/admin/support/counts"),
          fetch("/api/admin/support/tickets"),
        ]);

        const countsData = await countsRes.json();
        const ticketsData = await ticketsRes.json();

        console.log("ADMIN SUPPORT COUNTS:", countsRes.status, countsData);
        console.log("ADMIN SUPPORT TICKETS:", ticketsRes.status, ticketsData);

        if (!countsRes.ok) {
          setError(countsData.error || "Failed to load support counts.");
          return;
        }
        if (!ticketsRes.ok) {
          setError(ticketsData.error || "Failed to load support tickets.");
          return;
        }

        setCounts({
          total: countsData.total || 0,
          open: countsData.open || 0,
          pending: countsData.pending || 0,
          closed: countsData.closed || 0,
        });

        setTickets(ticketsData.tickets || ticketsData || []);
      } catch (err) {
        console.error(err);
        setError("Network error loading support tickets.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const filteredTickets =
    statusFilter === "all"
      ? tickets
      : tickets.filter(
          (t) => (t.status || "").toLowerCase() === statusFilter
        );

  function formatDate(value) {
    if (!value) return "—";
    if (value.seconds != null || value._seconds != null) {
      const s = value.seconds ?? value._seconds;
      return new Date(s * 1000).toLocaleString("en-KE");
    }
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleString("en-KE");
  }

  function statusBadge(status) {
    const s = (status || "").toLowerCase();
    let cls = "bg-slate-100 text-slate-700";
    if (s === "open") cls = "bg-emerald-50 text-emerald-700";
    else if (s === "pending") cls = "bg-amber-50 text-amber-700";
    else if (s === "closed") cls = "bg-slate-200 text-slate-700";

    return (
      <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium ${cls}`}>
        {status || "—"}
      </span>
    );
  }

  async function handleRespond() {
    if (!selectedTicket || !respondText.trim()) return;
    try {
      setActionError("");
      setActionLoading(true);

      const stored = localStorage.getItem("user");
      if (!stored) {
        setActionError("Not logged in as admin.");
        return;
      }
      const admin = JSON.parse(stored);

      const body = {
        userId: selectedTicket.userId || selectedTicket.requesterId || "",
        ticketId: selectedTicket.ticketId || selectedTicket.id,
        adminId: admin.uid,
        text: respondText.trim(),
      };

      const res = await fetch("/api/admin/support/respond", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      console.log("ADMIN SUPPORT RESPOND:", res.status, data);

      if (!res.ok) {
        setActionError(data.error || "Failed to send response.");
        return;
      }

      setRespondText("");
    } catch (err) {
      console.error(err);
      setActionError("Network error sending response.");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleAssign() {
    if (!selectedTicket) return;
    try {
      setActionError("");
      setActionLoading(true);

      const stored = localStorage.getItem("user");
      if (!stored) {
        setActionError("Not logged in as admin.");
        return;
      }
      const admin = JSON.parse(stored);

      const body = {
        userId: selectedTicket.userId || selectedTicket.requesterId || "",
        ticketId: selectedTicket.ticketId || selectedTicket.id,
        adminId: admin.uid,
      };

      const res = await fetch("/api/admin/support/assign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      console.log("ADMIN SUPPORT ASSIGN:", res.status, data);

      if (!res.ok) {
        setActionError(data.error || "Failed to assign ticket.");
        return;
      }

      // optimistic assign
      setSelectedTicket((prev) =>
        prev ? { ...prev, assignedAdminId: admin.uid } : prev
      );
    } catch (err) {
      console.error(err);
      setActionError("Network error assigning ticket.");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleClose() {
    if (!selectedTicket) return;
    try {
      setActionError("");
      setActionLoading(true);

      const body = {
        userId: selectedTicket.userId || selectedTicket.requesterId || "",
        ticketId: selectedTicket.ticketId || selectedTicket.id,
      };

      const res = await fetch("/api/admin/support/close", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      console.log("ADMIN SUPPORT CLOSE:", res.status, data);

      if (!res.ok) {
        setActionError(data.error || "Failed to close ticket.");
        return;
      }

      // optimistic status update
      setTickets((prev) =>
        prev.map((t) =>
          (t.ticketId || t.id) === (selectedTicket.ticketId || selectedTicket.id)
            ? { ...t, status: "closed" }
            : t
        )
      );
      setSelectedTicket((prev) =>
        prev ? { ...prev, status: "closed" } : prev
      );
    } catch (err) {
      console.error(err);
      setActionError("Network error closing ticket.");
    } finally {
      setActionLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Support
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Support tickets
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Monitor and triage customer support tickets across the platform.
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

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Counts row */}
        <section className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <SupportStat
            label="Total tickets"
            value={loading ? "…" : counts.total}
            color="bg-slate-900 text-slate-50"
          />
          <SupportStat
            label="Open"
            value={loading ? "…" : counts.open}
            color="bg-emerald-100 text-emerald-700"
          />
          <SupportStat
            label="Pending"
            value={loading ? "…" : counts.pending}
            color="bg-amber-100 text-amber-700"
          />
          <SupportStat
            label="Closed"
            value={loading ? "…" : counts.closed}
            color="bg-slate-100 text-slate-700"
          />
        </section>

        {/* Table + detail panel */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Tickets table */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-6 py-3 border-b border-slate-100">
              <div>
                <h2 className="text-sm font-semibold text-slate-800">
                  Tickets
                </h2>
                <p className="text-xs text-slate-500">
                  Click a ticket to view and respond.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <label className="text-slate-500">Filter:</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-2 py-1 rounded-full border border-slate-200 text-slate-700 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="all">All</option>
                  <option value="open">Open</option>
                  <option value="pending">Pending</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                  <tr>
                    <th className="text-left py-2.5 px-4">Ticket</th>
                    <th className="text-left py-2.5 px-4">Requester</th>
                    <th className="text-left py-2.5 px-4">Subject</th>
                    <th className="text-right py-2.5 px-4">Status</th>
                    <th className="text-right py-2.5 px-4">Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-4 px-4 text-xs text-slate-500 text-center"
                      >
                        Loading tickets…
                      </td>
                    </tr>
                  ) : filteredTickets.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-4 px-4 text-xs text-slate-500 text-center"
                      >
                        No tickets found for this filter.
                      </td>
                    </tr>
                  ) : (
                    filteredTickets.map((t, idx) => (
                      <tr
                        key={t.id || t.ticketId || idx}
                        className="hover:bg-slate-50/70 cursor-pointer"
                        onClick={() => {
                          setSelectedTicket(t);
                          setRespondText("");
                          setActionError("");
                        }}
                      >
                        <td className="py-2.5 px-4 text-xs text-slate-800">
                          {t.ticketId || t.id || "—"}
                        </td>
                        <td className="py-2.5 px-4 text-xs text-slate-700">
                          {t.requesterEmail || t.requesterId || "—"}
                        </td>
                        <td className="py-2.5 px-4 text-xs text-slate-700">
                          {t.subject || t.title || "—"}
                        </td>
                        <td className="py-2.5 px-4 text-right text-xs">
                          {statusBadge(t.status)}
                        </td>
                        <td className="py-2.5 px-4 text-right text-xs text-slate-600">
                          {formatDate(t.updatedAt || t.createdAt)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detail + actions */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 space-y-3">
            {!selectedTicket ? (
              <p className="text-xs text-slate-500">
                Select a ticket from the table to view details and respond.
              </p>
            ) : (
              <>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-slate-400">
                      Ticket
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {selectedTicket.subject || selectedTicket.title || "—"}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      ID: {selectedTicket.ticketId || selectedTicket.id || "—"}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Requester:{" "}
                      {selectedTicket.requesterEmail ||
                        selectedTicket.requesterId ||
                        "—"}
                    </p>
                  </div>
                  <div className="text-right">
                    {statusBadge(selectedTicket.status)}
                  </div>
                </div>

                {actionError && (
                  <p className="text-[11px] text-red-600">{actionError}</p>
                )}

                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-700">
                    Quick actions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleAssign}
                      disabled={actionLoading}
                      className="px-3 py-1.5 text-[11px] rounded-full border border-sky-200 text-sky-700 hover:bg-sky-50 disabled:opacity-60"
                    >
                      Assign to me
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      disabled={actionLoading}
                      className="px-3 py-1.5 text-[11px] rounded-full border border-red-200 text-red-700 hover:bg-red-50 disabled:opacity-60"
                    >
                      Close ticket
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-700">
                    Respond to requester
                  </p>
                  <textarea
                    rows={4}
                    value={respondText}
                    onChange={(e) => setRespondText(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    placeholder="Type your message to the requester..."
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleRespond}
                      disabled={actionLoading || !respondText.trim()}
                      className="px-3 py-1.5 text-xs rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 text-white hover:from-emerald-700 hover:to-sky-700 disabled:opacity-60"
                    >
                      {actionLoading ? "Sending…" : "Send response"}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function SupportStat({ label, value, color }) {
  return (
    <div
      className={`rounded-2xl shadow-sm border border-slate-100 p-4 flex flex-col justify-between ${color}`}
    >
      <p className="text-[11px] uppercase tracking-wide opacity-80">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}

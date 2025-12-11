// src/pages/AdminBroadcast.jsx
import { useState } from "react";

export default function AdminBroadcast({ onBack }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [target, setTarget] = useState("all"); // "all" | "group" | "users"
  const [group, setGroup] = useState("");
  const [userIdsText, setUserIdsText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  function buildPayload() {
    const payload = {
      title,
      message,
      target,
    };

    if (target === "group") {
      payload.group = group || "sellers";
    } else if (target === "users") {
      const ids = userIdsText
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      payload.userIds = ids;
    }

    return payload;
  }

  async function handleSend(e) {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (!title.trim() || !message.trim()) {
      setError("Title and message are required.");
      return;
    }

    if (target === "group" && !group.trim()) {
      setError("Please choose a group.");
      return;
    }

    if (target === "users") {
      const ids = userIdsText
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (ids.length === 0) {
        setError("Enter at least one user ID for a user-targeted broadcast.");
        return;
      }
    }

    try {
      setSending(true);
      const payload = buildPayload();
      console.log("ADMIN BROADCAST PAYLOAD:", payload);

      const res = await fetch("/api/admin/broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      console.log("ADMIN BROADCAST:", res.status, data);

      if (!res.ok) {
        setError(data.error || "Failed to send broadcast.");
        return;
      }

      setSuccessMsg(data.message || "Broadcast sent successfully.");
      setTitle("");
      setMessage("");
      setGroup("");
      setUserIdsText("");
      setTarget("all");
    } catch (err) {
      console.error(err);
      setError("Network error sending broadcast.");
    } finally {
      setSending(false);
    }
  }

  const previewPayload = buildPayload();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Broadcast
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Message & notification broadcast
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Send system-wide notices to all users, groups, or specific accounts.
            </p>
            {error && (
              <p className="mt-1 text-[11px] text-amber-200">
                {error}
              </p>
            )}
            {successMsg && (
              <p className="mt-1 text-[11px] text-emerald-100">
                {successMsg}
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
        {/* Top: compose + preview */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Compose */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-800">
                Compose broadcast
              </h2>
              <span className="text-[11px] text-slate-500">
                Endpoint: /admin/broadcast
              </span>
            </div>

            <form onSubmit={handleSend} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  placeholder="System Maintenance"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  placeholder="The system will be down tonight from 12 AM to 2 AM."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Target
                  </label>
                  <select
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
                  >
                    <option value="all">All users</option>
                    <option value="group">User group</option>
                    <option value="users">Specific user IDs</option>
                  </select>
                </div>

                {target === "group" && (
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Group
                    </label>
                    <select
                      value={group}
                      onChange={(e) => setGroup(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
                    >
                      <option value="">Select group</option>
                      <option value="buyers">Buyers</option>
                      <option value="sellers">Sellers</option>
                      <option value="warehouses">Warehouses</option>
                    </select>
                  </div>
                )}

                {target === "users" && (
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      User IDs (comma or space separated)
                    </label>
                    <input
                      type="text"
                      value={userIdsText}
                      onChange={(e) => setUserIdsText(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      placeholder="UID123, UID456"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={sending}
                  className="px-4 py-2 text-xs sm:text-sm rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 text-white font-medium hover:from-emerald-700 hover:to-sky-700 disabled:opacity-60 shadow-sm"
                >
                  {sending ? "Sending…" : "Send broadcast"}
                </button>
              </div>
            </form>
          </div>

          {/* Live preview */}
          <div className="bg-slate-900 text-slate-50 rounded-2xl shadow-sm border border-slate-800 p-4 space-y-3">
            <p className="text-[11px] uppercase tracking-wide text-emerald-200">
              Preview
            </p>
            <div className="bg-slate-800/60 rounded-xl p-3 space-y-1">
              <p className="text-[11px] text-emerald-300">
                Target:{" "}
                {previewPayload.target === "all"
                  ? "All users"
                  : previewPayload.target === "group"
                  ? `Group: ${previewPayload.group || "—"}`
                  : `User IDs: ${(previewPayload.userIds || []).join(", ") ||
                      "—"}`}
              </p>
              <p className="text-sm font-semibold">
                {previewPayload.title || "Broadcast title"}
              </p>
              <p className="text-xs text-slate-100 whitespace-pre-line">
                {previewPayload.message ||
                  "Your message will appear here as a notification to the selected audience."}
              </p>
            </div>
            <p className="text-[11px] text-slate-400">
              This is a visual preview only. Actual delivery will follow the
              backend’s notification channels (email, SMS, in-app, etc).
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

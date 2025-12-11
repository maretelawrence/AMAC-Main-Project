// src/pages/AdminNotifications.jsx
import { useEffect, useState } from "react";

export default function AdminNotifications({ user, onBack }) {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [markingId, setMarkingId] = useState(null);
  const [error, setError] = useState("");

  const userId = user?.uid;

  useEffect(() => {
    async function fetchAll() {
      if (!userId) return;
      try {
        setLoading(true);
        setError("");

        const [listRes, unreadRes] = await Promise.all([
          fetch(`/api/notifications?userId=${encodeURIComponent(userId)}`),
          fetch(`/api/notifications/unread-count?userId=${encodeURIComponent(userId)}`),
        ]);

        const listJson = await listRes.json();
        const unreadJson = await unreadRes.json();
        console.log("ADMIN NOTIFICATIONS:", listRes.status, listJson);
        console.log("ADMIN UNREAD COUNT:", unreadRes.status, unreadJson);

        if (!listRes.ok) {
          setError(listJson.error || "Failed to load notifications.");
          return;
        }
        if (!unreadRes.ok) {
          setError(unreadJson.error || "Failed to load unread count.");
          return;
        }

        setNotifications(listJson.notifications || []);
        setUnreadCount(unreadJson.unread || 0);
      } catch (err) {
        console.error(err);
        setError("Network error loading notifications.");
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, [userId]);

  async function handleMarkRead(id) {
    try {
      setMarkingId(id);
      const res = await fetch("/api/notifications/mark-read", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notificationId: id }),
      });
      const json = await res.json();
      console.log("MARK READ:", res.status, json);

      if (!res.ok) {
        alert(json.error || "Failed to mark notification as read.");
        return;
      }

      setNotifications((prev) =>
        prev.map((n) =>
          n.id === id || n.notificationId === id
            ? { ...n, read: true }
            : n
        )
      );
      setUnreadCount((c) => (c > 0 ? c - 1 : 0));
    } catch (err) {
      console.error(err);
      alert("Network error marking notification as read.");
    } finally {
      setMarkingId(null);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Notifications
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Notifications center
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              System messages, alerts, and updates relevant to your admin account.
            </p>
            {error && (
              <p className="mt-1 text-[11px] text-amber-200">
                {error}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[11px] bg-black/20 px-2 py-0.5 rounded-full">
              Unread: {loading ? "…" : unreadCount}
            </span>
            <button
              onClick={onBack}
              className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
            >
              ← Back to admin dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-4">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">
              Notifications
            </h2>
            <span className="text-[11px] text-slate-500">
              Most recent first
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {loading ? (
              <p className="px-4 sm:px-6 py-4 text-xs text-slate-500">
                Loading…
              </p>
            ) : notifications.length === 0 ? (
              <p className="px-4 sm:px-6 py-4 text-xs text-slate-500">
                No notifications.
              </p>
            ) : (
              notifications.map((n, idx) => {
                const id = n.id || n.notificationId || String(idx);
                const isRead = n.read || n.isRead;
                return (
                  <div
                    key={id}
                    className={`px-4 sm:px-6 py-3 text-xs flex items-start justify-between gap-3 ${
                      !isRead ? "bg-emerald-50/50" : ""
                    }`}
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-slate-800">
                        {n.title || "Notification"}
                      </p>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        {n.message || n.body || "—"}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1">
                        {formatDate(n.createdAt || n.timestamp)}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <StatusPill read={!!isRead} />
                      {!isRead && (
                        <button
                          type="button"
                          disabled={markingId === id}
                          onClick={() => handleMarkRead(id)}
                          className="mt-1 px-2 py-1 rounded-full border border-slate-200 text-[11px] text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function StatusPill({ read }) {
  const label = read ? "Read" : "Unread";
  const cls = read
    ? "bg-slate-100 text-slate-700"
    : "bg-emerald-50 text-emerald-700";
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

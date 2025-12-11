// src/pages/MySubscription.jsx
import { useEffect, useState } from "react";

export default function MySubscription({ user, onBack }) {
  const [status, setStatus] = useState(null); // "active" | "expired" | null
  const [expiresAt, setExpiresAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const role = user?.role; // "seller" or "buyer"
  const userId = user?.uid;

  // Fetch current subscription info (you can wire this to your backend later)
  useEffect(() => {
    async function fetchSub() {
      if (!userId) return;
      try {
        setLoading(true);
        setError("");
        setMessage("");

        const res = await fetch(`/api/my-subscription?userId=${encodeURIComponent(userId)}`);
        const json = await res.json();
        console.log("MY SUBSCRIPTION:", res.status, json);

        if (!res.ok) {
          setError(json.error || "Failed to load subscription.");
          return;
        }

        setStatus(json.status || null);
        setExpiresAt(json.expiresAt || null);
      } catch (err) {
        console.error(err);
        setError("Network error loading subscription.");
      } finally {
        setLoading(false);
      }
    }

    fetchSub();
  }, [userId]);

  async function handlePay() {
    if (!role) return;
    try {
      setPaying(true);
      setError("");
      setMessage("");

      const endpoint =
        role === "seller"
          ? "/api/pay-subscription-seller"
          : "/api/pay-subscription-buyer";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const json = await res.json();
      console.log("PAY SUBSCRIPTION:", res.status, json);

      if (!res.ok) {
        setError(json.error || "Failed to pay subscription.");
        return;
      }

      setMessage(json.message || "Subscription paid successfully.");
      // Optionally update local status if backend returns it
      if (json.status) setStatus(json.status);
      if (json.expiresAt) setExpiresAt(json.expiresAt);
    } catch (err) {
      console.error(err);
      setError("Network error paying subscription.");
    } finally {
      setPaying(false);
    }
  }

  const headingPrefix =
    role === "seller" ? "Seller" : role === "buyer" ? "Buyer" : "Account";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              {headingPrefix} · Subscription
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              My subscription
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Manage your 30-day AMAC marketplace subscription.
            </p>
            {error && (
              <p className="mt-1 text-[11px] text-amber-200">
                {error}
              </p>
            )}
            {message && (
              <p className="mt-1 text-[11px] text-emerald-100">
                {message}
              </p>
            )}
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back to dashboard
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2 text-xs sm:text-sm">
            <p className="text-[11px] font-semibold text-slate-700 uppercase tracking-wide">
              Current plan
            </p>
            <h2 className="text-sm sm:text-base font-semibold text-slate-900">
              AMAC {role === "seller" ? "Seller" : "Buyer"} Subscription · 30 days
            </h2>
            <p className="text-xs text-slate-500">
              Access to AMAC marketplace features, auctions, orders, and wallet tools for 30 days.
            </p>
            <p className="text-xs text-slate-600">
              Status:{" "}
              <StatusPill status={loading ? "loading" : status} />
            </p>
            <p className="text-[11px] text-slate-500">
              {expiresAt
                ? `Expires on: ${formatDate(expiresAt)}`
                : "No active subscription found."}
            </p>
          </div>

          <div className="flex flex-col items-end gap-2 text-xs">
            <p className="text-[11px] text-slate-500">
              Billing period: 30 days · Renewal manual for now.
            </p>
            <button
              type="button"
              disabled={paying}
              onClick={handlePay}
              className="px-4 py-2 rounded-full bg-emerald-600 text-white text-xs sm:text-sm font-medium hover:bg-emerald-700 disabled:opacity-60 shadow-sm"
            >
              {paying
                ? "Processing payment…"
                : role === "seller"
                ? "Pay seller subscription (30 days)"
                : "Pay buyer subscription (30 days)"}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

function StatusPill({ status }) {
  const s = (status || "").toLowerCase();
  let label = "Not subscribed";
  let cls = "bg-slate-100 text-slate-700";

  if (s === "loading") {
    label = "Loading…";
    cls = "bg-slate-100 text-slate-600";
  } else if (s === "active") {
    label = "Active";
    cls = "bg-emerald-50 text-emerald-700";
  } else if (s === "expired") {
    label = "Expired";
    cls = "bg-amber-50 text-amber-700";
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
    : d.toLocaleDateString("en-KE");
}

// src/pages/BuyerWallet.jsx
import { useEffect, useState } from "react";

export default function BuyerWallet({ onBack }) {
  const [transactions, setTransactions] = useState([]);
  const [loadingTx, setLoadingTx] = useState(true);
  const [txError, setTxError] = useState("");
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");
  const [paySuccess, setPaySuccess] = useState("");

  useEffect(() => {
    async function fetchTransactions() {
      try {
        setLoadingTx(true);
        setTxError("");

        const stored = localStorage.getItem("user");
        if (!stored) {
          setTxError("Not logged in.");
          setLoadingTx(false);
          return;
        }
        const user = JSON.parse(stored);
        const buyerId = user.uid;

        const res = await fetch(
          `/api/buyer-transactions-buyer?buyerId=${encodeURIComponent(
            buyerId
          )}`
        );
        const data = await res.json();
        console.log("BUYER WALLET TX:", res.status, data);

        if (!res.ok) {
          setTxError(data.error || "Failed to load transactions.");
          return;
        }

        setTransactions(data.transactions || []);
      } catch (err) {
        console.error(err);
        setTxError("Network error loading transactions.");
      } finally {
        setLoadingTx(false);
      }
    }

    fetchTransactions();
  }, []);

  function formatDateTime(value) {
    if (!value) return "—";
    if (value.seconds != null || value._seconds != null) {
      const seconds = value.seconds ?? value._seconds;
      const d = new Date(seconds * 1000);
      return d.toLocaleString("en-KE", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    if (typeof value === "string") {
      const d = new Date(value);
      if (!Number.isNaN(d.getTime())) {
        return d.toLocaleString("en-KE", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
      }
      return value;
    }
    return String(value);
  }

  async function handlePaySubscription() {
    try {
      setPaying(true);
      setPayError("");
      setPaySuccess("");

      const stored = localStorage.getItem("user");
      if (!stored) {
        setPayError("Not logged in.");
        return;
      }
      const user = JSON.parse(stored);
      const buyerId = user.uid;

      // You can later make this amount dynamic; using a fixed example for now
      const amount = 56000;

      const res = await fetch("/api/pay-subscription-buyer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ buyerId, amount }),
      });
      const data = await res.json();
      console.log("PAY SUBSCRIPTION BUYER:", res.status, data);

      if (!res.ok) {
        setPayError(data.error || "Could not pay subscription.");
        return;
      }

      setPaySuccess("Subscription paid successfully.");
      // Optionally refetch transactions:
      // (left simple; you can extract fetchTransactions into a function)
    } catch (err) {
      console.error(err);
      setPayError("Network error paying subscription.");
    } finally {
      setPaying(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="bg-gradient-to-r from-sky-700 via-emerald-600 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Buyer view
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Buyer wallet & subscription
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Manage your subscription and see your transaction history.
            </p>
            {payError && (
              <p className="mt-1 text-[11px] text-amber-200">{payError}</p>
            )}
            {paySuccess && (
              <p className="mt-1 text-[11px] text-emerald-200">
                {paySuccess}
              </p>
            )}
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-4">
        {/* Subscription card */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-800">
              30-day subscription
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Pay your subscription to access premium buying features.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-sm font-semibold text-slate-800">
              KES 56,000
            </p>
            <button
              type="button"
              onClick={handlePaySubscription}
              disabled={paying}
              className="px-3 py-1.5 text-[11px] rounded-full bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              {paying ? "Processing…" : "Pay subscription"}
            </button>
          </div>
        </section>

        {/* Transactions table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">
                Transactions
              </h2>
              <p className="text-xs text-slate-500">
                Payments related to orders and subscriptions.
              </p>
            </div>
            <p className="text-xs text-slate-500">
              {loadingTx
                ? "Loading transactions…"
                : `${transactions.length} transactions`}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="text-left py-2.5 px-4">Transaction</th>
                  <th className="text-left py-2.5 px-4">Type</th>
                  <th className="text-right py-2.5 px-4">Amount</th>
                  <th className="text-right py-2.5 px-4">Order</th>
                  <th className="text-right py-2.5 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loadingTx ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      Loading your transactions…
                    </td>
                  </tr>
                ) : txError ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 px-4 text-xs text-red-600 text-center"
                    >
                      {txError}
                    </td>
                  </tr>
                ) : transactions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-4 px-4 text-xs text-slate-500 text-center"
                    >
                      No transactions yet.
                    </td>
                  </tr>
                ) : (
                  transactions.map((t) => (
                    <tr key={t.transactionId} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        {t.transactionId}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {t.type}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                        {t.amount != null
                          ? `KES ${t.amount.toLocaleString()}`
                          : "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-600">
                        {t.orderId || "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-600">
                        {formatDateTime(t.timestamp)}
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

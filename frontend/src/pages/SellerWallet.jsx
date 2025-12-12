// src/pages/SellerWallet.jsx
export default function SellerWallet({ onBack }) {
  // For now, static placeholder values – later replace with real fetches
  const balance = 125000; // KES
  const pendingPayouts = 38000;
  const lastPayout = {
    amount: 42000,
    date: "2025-12-08T10:30:00.000Z",
  };
  const subscription = {
    plan: "Standard seller",
    status: "active",
    renewsAt: "2026-01-01T00:00:00.000Z",
  };

  function formatDateTime(value) {
    if (!value) return "—";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleString("en-KE", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function formatCurrency(amount) {
    if (amount == null) return "—";
    return `KES ${amount.toLocaleString()}`;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Seller view
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Wallet & subscription
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              Monitor balances, payouts, and your AMAC seller subscription.
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
          >
            ← Back to dashboard
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Top summary row */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Available balance</p>
            <p className="text-2xl font-semibold text-slate-900">
              {formatCurrency(balance)}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Ready to request payout to your bank or M‑Pesa.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Pending payouts</p>
            <p className="text-lg font-semibold text-slate-900">
              {formatCurrency(pendingPayouts)}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              From recently completed orders, awaiting settlement.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs text-slate-500 mb-1">Last payout</p>
            <p className="text-lg font-semibold text-slate-900">
              {formatCurrency(lastPayout.amount)}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              {formatDateTime(lastPayout.date)}
            </p>
          </div>
        </section>

        {/* Subscription + actions */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Subscription panel */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-800 mb-1">
              Subscription
            </h2>
            <p className="text-xs text-slate-500">
              Your current seller plan and renewal details.
            </p>
            <div className="mt-2 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Plan</span>
                <span className="font-medium text-slate-800">
                  {subscription.plan}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status</span>
                <span className="font-medium text-emerald-700">
                  {subscription.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Renews</span>
                <span className="font-medium text-slate-800">
                  {formatDateTime(subscription.renewsAt)}
                </span>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <button className="px-3 py-2 text-xs rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 text-white font-medium hover:from-emerald-700 hover:to-sky-700 shadow-sm">
                Pay subscription
              </button>
              <button className="px-3 py-2 text-xs rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50">
                View subscription plans
              </button>
            </div>
          </div>

          {/* Transactions & payouts */}
          <div className="lg:col-span-2 space-y-4">
            {/* Recent transactions */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <div>
                  <h2 className="text-sm font-semibold text-slate-800">
                    Recent transactions
                  </h2>
                  <p className="text-xs text-slate-500">
                    Credits from orders and debits for payouts or fees.
                  </p>
                </div>
                <p className="text-xs text-slate-500">Last 10 entries</p>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="text-left py-2.5 px-4">Description</th>
                      <th className="text-right py-2.5 px-4">Date</th>
                      <th className="text-right py-2.5 px-4">Amount</th>
                      <th className="text-right py-2.5 px-4">Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {/* Placeholder rows */}
                    <tr className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-4">
                        <p className="text-slate-800 text-xs sm:text-sm">
                          Payout to bank account
                        </p>
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        08 Dec 2025, 10:30
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-red-600">
                        - {formatCurrency(42000)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-600">
                        Payout
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-4">
                        <p className="text-slate-800 text-xs sm:text-sm">
                          Order #O-10231 settlement
                        </p>
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        07 Dec 2025, 16:15
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-emerald-700">
                        + {formatCurrency(18500)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-600">
                        Credit
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-4">
                        <p className="text-slate-800 text-xs sm:text-sm">
                          Subscription fee – Standard plan
                        </p>
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        01 Dec 2025, 09:00
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-red-600">
                        - {formatCurrency(5000)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-600">
                        Fee
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Payouts history */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <div>
                  <h2 className="text-sm font-semibold text-slate-800">
                    Payouts history
                  </h2>
                  <p className="text-xs text-slate-500">
                    Completed transfers to your settlement accounts.
                  </p>
                </div>
                <button className="text-xs text-slate-500 hover:text-emerald-600">
                  Export CSV
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="text-left py-2.5 px-4">Payout ID</th>
                      <th className="text-right py-2.5 px-4">Date</th>
                      <th className="text-right py-2.5 px-4">Amount</th>
                      <th className="text-right py-2.5 px-4">Destination</th>
                      <th className="text-right py-2.5 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {/* Placeholder rows */}
                    <tr className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        POUT-2025-12-08-01
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        08 Dec 2025, 10:30
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                        {formatCurrency(42000)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-600">
                        Bank – KCB ****1234
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-4 text-xs text-slate-800">
                        POUT-2025-11-20-02
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-500">
                        20 Nov 2025, 15:10
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-800">
                        {formatCurrency(30000)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs text-slate-600">
                        M‑Pesa – 07** **123
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700">
                          Completed
                        </span>
                      </td>
                    </tr>
                    {/* Add more placeholder rows as needed */}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

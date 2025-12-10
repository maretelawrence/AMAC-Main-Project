// src/pages/Dashboard.jsx
export default function Dashboard({
  onLogout,
  onOpenMarketplace,
  onOpenBuyerProducts,
  onOpenSellerAuctions,
  onOpenAdminUsers,
  onOpenWarehouse,
}) {
  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden md:flex md:flex-col w-60 bg-emerald-700 text-emerald-50">
        <div className="h-16 flex items-center px-5 border-b border-emerald-600">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="AMAC logo"
              className="h-8 w-8 rounded-full object-cover"
            />
            <div className="leading-tight">
              <p className="text-sm font-semibold">AMAC Marketplace</p>
              <p className="text-[11px] text-emerald-100">
                Agricultural Trading
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
          <SidebarLink label="Dashboard" active />
          <SidebarLink label="Marketplace" onClick={onOpenMarketplace} />
          <SidebarLink label="Buyer products" onClick={onOpenBuyerProducts} />
          <SidebarLink label="Seller auctions" onClick={onOpenSellerAuctions} />
          <SidebarLink label="Admin users" onClick={onOpenAdminUsers} />
          <SidebarLink label="Warehouse / CMA" onClick={onOpenWarehouse} />
        </nav>

        <div className="px-4 py-4 border-t border-emerald-600 text-xs text-emerald-100">
          <p className="mb-1 font-medium text-emerald-50">Signed in as</p>
          <p>trader@amacmarketplace.co.ke</p>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                AMAC Dashboard
              </h1>
              <p className="text-xs text-slate-500">
                Overview of your trading activity.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-xs font-medium text-slate-800">
                  AMAC User
                </span>
                <span className="text-[11px] text-slate-500">
                  trader@amacmarketplace.co.ke
                </span>
              </div>
              <button
                onClick={onLogout}
                className="px-3 py-1.5 text-xs sm:text-sm rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6">
          {/* Stat cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Transactions"
              value="1,294"
              description="Total processed"
              color="bg-emerald-100 text-emerald-700"
              icon="👥"
            />
            <StatCard
              label="Buyers"
              value="1,303"
              description="Registered accounts"
              color="bg-sky-100 text-sky-700"
              icon="🛒"
            />
            <StatCard
              label="Sellers"
              value="800"
              description="Active suppliers"
              color="bg-orange-100 text-orange-700"
              icon="🚚"
            />
            <StatCard
              label="Active auctions"
              value="1,001"
              description="Live trading events"
              color="bg-emerald-50 text-emerald-700"
              icon="✅"
            />
          </section>

          {/* Middle row */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* User statistics */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <div>
                  <h2 className="text-sm font-semibold text-slate-800">
                    User statistics
                  </h2>
                  <p className="text-xs text-slate-500">
                    Buyers vs sellers over the last 30 days.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-xs rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50">
                    Export
                  </button>
                  <button className="px-3 py-1 text-xs rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50">
                    Print
                  </button>
                </div>
              </div>
              <div className="px-4 sm:px-6 py-6">
                <div className="h-44 border border-dashed border-slate-200 rounded-xl flex items-center justify-center">
                  <span className="text-xs text-slate-400">
                    Chart placeholder (user statistics)
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
                  <LegendDot color="bg-emerald-500" label="Buyers" />
                  <LegendDot color="bg-sky-500" label="Sellers" />
                  <LegendDot color="bg-slate-400" label="Warehouses" />
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-4">
              {/* Daily sales */}
              <div className="bg-gradient-to-br from-emerald-700 to-sky-700 text-white rounded-2xl shadow-sm p-5">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-sm font-semibold">Daily sales</h2>
                  <span className="text-[11px] bg-white/10 px-2 py-0.5 rounded-full">
                    March 25 – April 02
                  </span>
                </div>
                <p className="text-3xl font-semibold mb-1">$4,578.58</p>
                <p className="text-[11px] text-emerald-100 mb-3">
                  +12% vs last period
                </p>
                <div className="h-20 border border-white/20 border-dashed rounded-xl flex items-center justify-center text-xs text-emerald-50/80">
                  Sales chart placeholder
                </div>
              </div>

              {/* Users online */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-medium text-slate-500">
                    Users online
                  </p>
                  <span className="text-xs font-semibold text-emerald-600">
                    +5%
                  </span>
                </div>
                <p className="text-2xl font-bold text-slate-900 mb-3">17</p>
                <div className="h-16 border border-dashed border-slate-200 rounded-xl flex items-center justify-center text-[11px] text-slate-400">
                  Activity sparkline placeholder
                </div>
              </div>
            </div>
          </section>

          {/* Recent auctions & transactions */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent auctions */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 lg:col-span-1">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <h2 className="text-sm font-semibold text-slate-800">
                  Recent auctions
                </h2>
                <button className="text-xs text-slate-500 hover:text-emerald-600">
                  View all
                </button>
              </div>
              <div className="px-4 sm:px-6 py-4 space-y-3 text-sm">
                {["Coffee export lot", "Maize bulk lot", "Tea grade AA"].map(
                  (name, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between border border-slate-100 rounded-xl px-3 py-2 hover:bg-slate-50/70"
                    >
                      <div>
                        <p className="text-slate-800 text-sm">{name}</p>
                        <p className="text-xs text-slate-500">
                          Closing in {2 + i} hours
                        </p>
                      </div>
                      <span className="text-xs rounded-full px-2 py-0.5 bg-emerald-50 text-emerald-700">
                        Live
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Recent transactions */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <h2 className="text-sm font-semibold text-slate-800">
                  Recent transactions
                </h2>
                <button className="text-xs text-slate-500 hover:text-emerald-600">
                  View all
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="text-left py-2.5 px-4">Payment number</th>
                      <th className="text-right py-2.5 px-4">Date &amp; time</th>
                      <th className="text-right py-2.5 px-4">Amount</th>
                      <th className="text-right py-2.5 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <tr key={i} className="hover:bg-slate-50/60">
                        <td className="py-2.5 px-4">
                          <span className="inline-flex items-center gap-2">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs">
                              ✓
                            </span>
                            <span className="text-slate-800">
                              Payment from #1023{i + 1}
                            </span>
                          </span>
                        </td>
                        <td className="py-2.5 px-4 text-right text-slate-500">
                          Mar 19, 2020, 2:45pm
                        </td>
                        <td className="py-2.5 px-4 text-right text-slate-800">
                          $250.00
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700">
                            Completed
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/* Sidebar link */
function SidebarLink({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center px-3 py-2 rounded-lg text-xs ${
        active
          ? "bg-emerald-500 text-white"
          : "text-emerald-50/80 hover:bg-emerald-600"
      }`}
    >
      <span>{label}</span>
    </button>
  );
}

/* Stat card */
function StatCard({ label, value, description, color, icon }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex items-center">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-full ${color}`}
      >
        <span className="text-base">{icon}</span>
      </div>
      <div className="ml-3">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-lg font-semibold text-slate-900">{value}</p>
        {description && (
          <p className="text-[11px] text-slate-400 mt-0.5">{description}</p>
        )}
      </div>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <span className="inline-flex items-center gap-1">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      <span>{label}</span>
    </span>
  );
}

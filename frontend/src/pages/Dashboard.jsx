import Sidebar from "../components/Sidebar.jsx";
// src/pages/Dashboard.jsx
import { useState } from "react";

export default function Dashboard({
  user,
  activeView,
  onLogout,
  onOpenMarketplace,
  // kept for compatibility but not used in admin nav:
  onOpenBuyerProducts,
  onOpenBuyerOrders,
  onOpenBuyerWallet,
  onOpenSellerAuctions,
  onOpenSellerListings,
  onOpenSellerOrders,
  onOpenSellerWallet,
  onOpenAdminUsers,
  onOpenAdminAuctions,
  onOpenAdminOrders,
  onOpenAdminProducts,
  onOpenAdminSupport,
  onOpenAdminBroadcast,
  onOpenWarehouse,
}) {
  const [adminOpen, setAdminOpen] = useState(true);

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden md:flex md:flex-col w-60 bg-emerald-800 text-emerald-50">
        <div className="h-16 flex items-center px-5 border-b border-emerald-700">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="AMAC logo"
              className="h-8 w-8 rounded-full object-cover"
            />
            <div className="leading-tight">
              <p className="text-sm font-semibold">AMAC Marketplace</p>
              <p className="text-[11px] text-emerald-100">Admin console</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-4 text-sm">
          {/* Dashboard */}
          <div className="space-y-1">
            <p className="px-2 text-[10px] uppercase tracking-wide text-emerald-200/70">
              Dashboard
            </p>
            <SidebarLink
              label="Overview"
              active={activeView === "dashboard"}
              onClick={undefined}
            />
          </div>

          {/* Admin management (collapsible) */}
          <div className="space-y-1">
            <SectionHeader
              label="Admin management"
              open={adminOpen}
              onToggle={() => setAdminOpen((v) => !v)}
            />
            {adminOpen && (
              <>
                <SidebarLink
                  label="Users"
                  active={activeView === "admin-users"}
                  onClick={onOpenAdminUsers}
                />
                <SidebarLink
                  label="Auctions"
                  active={activeView === "admin-auctions"}
                  onClick={onOpenAdminAuctions}
                />
                <SidebarLink
                  label="Orders"
                  active={activeView === "admin-orders"}
                  onClick={onOpenAdminOrders}
                />
                <SidebarLink
                  label="Products"
                  active={activeView === "admin-products"}
                  onClick={onOpenAdminProducts}
                />
                <SidebarLink
                  label="Support tickets"
                  active={activeView === "admin-support"}
                  onClick={onOpenAdminSupport}
                />
                <SidebarLink
                  label="Broadcast"
                  active={activeView === "admin-broadcast"}
                  onClick={onOpenAdminBroadcast}
                />
                <SidebarLink
                  label="Warehouse / CMA"
                  active={activeView === "warehouse-dashboard"}
                  onClick={onOpenWarehouse}
                />
              </>
            )}
          </div>
        </nav>

        <div className="px-4 py-4 border-t border-emerald-700 text-xs text-emerald-100">
          <p className="mb-1 font-medium text-emerald-50">Signed in as</p>
          <p>{user?.email || "admin@amacmarketplace.co.ke"}</p>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                {user?.role === "admin" && "AMAC Admin Dashboard"}
                {user?.role === "seller" && "AMAC Seller Dashboard"}
                {user?.role === "buyer" && "AMAC Buyer Dashboard"}
                {user?.role === "warehouse" && "AMAC Warehouse Dashboard"}
              </h1>
              <p className="text-xs text-slate-500">
                High-level view of users, auctions, orders, and marketplace activity.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-xs font-medium text-slate-800">
                  {user?.role?.toUpperCase() || "USER"}
                </span>
                <span className="text-[11px] text-slate-500">
                  {user?.email || "admin@amacmarketplace.co.ke"}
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
          {/* === EVERYTHING BELOW IS 100% UNCHANGED === */}

          {/* Stat cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Transactions"
              value="1,294"
              description="Total processed (demo)"
              color="bg-emerald-100 text-emerald-700"
              icon="👥"
            />
            <StatCard
              label="Buyers"
              value="1,303"
              description="Registered accounts (demo)"
              color="bg-sky-100 text-sky-700"
              icon="🛒"
            />
            <StatCard
              label="Sellers"
              value="800"
              description="Active suppliers (demo)"
              color="bg-orange-100 text-orange-700"
              icon="🚚"
            />
            <StatCard
              label="Active auctions"
              value="1,001"
              description="Live trading events (demo)"
              color="bg-emerald-50 text-emerald-700"
              icon="✅"
            />
          </section>

          {/* Marketplace quick view hero */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-wide text-emerald-600 font-semibold">
                Buyer-facing marketplace
              </p>
              <h2 className="text-sm sm:text-base font-semibold text-slate-900 mt-1">
                Preview the AMAC Marketplace as a buyer
              </h2>
              <p className="text-xs text-slate-500 mt-1 max-w-md">
                Open the live marketplace catalog to see how commodities, prices,
                and trade details appear to buyers in the Marketplace Portal.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenMarketplace}
                className="px-4 py-2 text-xs sm:text-sm rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 text-white font-medium hover:from-emerald-700 hover:to-sky-700 shadow-sm"
              >
                Open marketplace view
              </button>
            </div>
          </section>

          {/* Middle row */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT / MAIN STATISTICS */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <div>
                  <h2 className="text-sm font-semibold text-slate-800">
                    User statistics (placeholder)
                    {user?.role === "admin"
                      ? "User statistics"
                      : user?.role === "seller"
                      ? "Auction performance"
                      : user?.role === "buyer"
                      ? "Buyer activity"
                      : "Warehouse operations"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {user?.role === "admin"
                      ? "Buyers vs sellers vs warehouses over the last 30 days."
                      : user?.role === "seller"
                      ? "Your auctions, bids, and sales over the last 30 days."
                      : user?.role === "buyer"
                      ? "Your bids, wins, and saved auctions over the last 30 days."
                      : "Storage, dispatch, and capacity metrics for the last 30 days."}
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
                    {user?.role === "admin"
                      ? "Chart placeholder (global user stats)"
                      : user?.role === "seller"
                      ? "Chart placeholder (seller auction performance)"
                      : user?.role === "buyer"
                      ? "Chart placeholder (buyer activity)"
                      : "Chart placeholder (warehouse operations)"}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
                  {user?.role === "admin" && (
                    <>
                      <LegendDot color="bg-emerald-500" label="Buyers" />
                      <LegendDot color="bg-sky-500" label="Sellers" />
                      <LegendDot color="bg-slate-400" label="Warehouses" />
                    </>
                  )}
                  {user?.role === "seller" && (
                    <>
                      <LegendDot color="bg-orange-500" label="My Auctions" />
                      <LegendDot color="bg-sky-500" label="Bids Received" />
                      <LegendDot color="bg-emerald-500" label="Items Sold" />
                    </>
                  )}
                  {user?.role === "buyer" && (
                    <>
                      <LegendDot color="bg-sky-500" label="My Bids" />
                      <LegendDot color="bg-emerald-500" label="Auctions Won" />
                      <LegendDot color="bg-yellow-500" label="Saved Auctions" />
                    </>
                  )}
                  {user?.role === "mwarehouse" && (
                    <>
                      <LegendDot color="bg-blue-500" label="Stored Items" />
                      <LegendDot
                        color="bg-orange-500"
                        label="Pending Dispatch"
                      />
                      <LegendDot
                        color="bg-emerald-500"
                        label="Completed Dispatch"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT / SIDE WIDGETS */}
            <div className="space-y-4">
              {/* Daily sales / performance */}
              <div className="bg-gradient-to-br from-emerald-700 to-sky-700 text-white rounded-2xl shadow-sm p-5">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-sm font-semibold">Daily sales (demo)</h2>
                  <h2 className="text-sm font-semibold">
                    {user?.role === "admin"
                      ? "Daily sales"
                      : user?.role === "seller"
                      ? "Your sales today"
                      : user?.role === "buyer"
                      ? "Auctions activity"
                      : "Warehouse activity"}
                  </h2>
                  <span className="text-[11px] bg-white/10 px-2 py-0.5 rounded-full">
                    March 25 – April 02
                  </span>
                </div>
                <p className="text-3xl font-semibold mb-1">
                  {user?.role === "admin"
                    ? "$4,578.58"
                    : user?.role === "seller"
                    ? "$2,345.00"
                    : user?.role === "buyer"
                    ? "12 bids"
                    : "1,200 items"}
                </p>
                <p className="text-[11px] text-emerald-100 mb-3">
                  {user?.role === "admin"
                    ? "+12% vs last period"
                    : user?.role === "seller"
                    ? "+8% vs last period"
                    : user?.role === "buyer"
                    ? "+5% vs last period"
                    : "+10% vs last week"}
                </p>
                <div className="h-20 border border-white/20 border-dashed rounded-xl flex items-center justify-center text-xs text-emerald-50/80">
                  {user?.role === "admin"
                    ? "Sales chart placeholder"
                    : user?.role === "seller"
                    ? "Seller sales chart placeholder"
                    : user?.role === "buyer"
                    ? "Bid activity chart placeholder"
                    : "Warehouse operations chart placeholder"}
                </div>
              </div>

              {/* Users online / active items */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-medium text-slate-500">
                    Users online (demo)
                    {user?.role === "admin"
                      ? "Users online"
                      : user?.role === "seller"
                      ? "Active listings"
                      : user?.role === "buyer"
                      ? "Active bids"
                      : "Items in warehouse"}
                  </p>
                  <span className="text-xs font-semibold text-emerald-600">
                    {user?.role === "admin"
                      ? "+5%"
                      : user?.role === "seller"
                      ? "+3%"
                      : user?.role === "buyer"
                      ? "+2%"
                      : "+4%"}
                  </span>
                </div>
                <p className="text-2xl font-bold text-slate-900 mb-3">
                  {user?.role === "admin"
                    ? "17"
                    : user?.role === "seller"
                    ? "24"
                    : user?.role === "buyer"
                    ? "12"
                    : "1,150"}
                </p>
                <div className="h-16 border border-dashed border-slate-200 rounded-xl flex items-center justify-center text-[11px] text-slate-400">
                  {user?.role === "admin"
                    ? "Activity sparkline placeholder"
                    : user?.role === "seller"
                    ? "Seller listing sparkline placeholder"
                    : user?.role === "buyer"
                    ? "Bid activity sparkline placeholder"
                    : "Warehouse activity sparkline placeholder"}
                </div>
              </div>
            </div>
          </section>

          {/* Recent auctions & transactions */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 lg:col-span-1">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <h2 className="text-sm font-semibold text-slate-800">
                  Recent auctions (demo)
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

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <h2 className="text-sm font-semibold text-slate-800">
                  Recent transactions (demo)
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
                      <th className="text-right py-2.5 px-4">
                        Date &amp; time
                      </th>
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

/* Collapsible section header */
function SectionHeader({ label, open, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex items-center justify-between px-2 py-1 text-[10px] uppercase tracking-wide text-emerald-200/70 hover:text-white"
    >
      <span>{label}</span>
      <span className="text-[9px]">{open ? "−" : "+"}</span>
    </button>
  );
}

/* Sidebar link */
function SidebarLink({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center px-3 py-2 rounded-lg text-xs transition-colors ${
        active
          ? "bg-emerald-500 text-white shadow-sm"
          : "text-emerald-50/80 hover:bg-emerald-600/80"
      }`}
    >
      <span className="truncate">{label}</span>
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

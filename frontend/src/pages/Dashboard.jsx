import Sidebar from "../components/Sidebar.jsx";

// src/pages/Dashboard.jsx
export default function Dashboard({ user, activeView, onLogout, onNavigate }) {
  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <Sidebar user={user} activeView={activeView} onNavigate={onNavigate} />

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
                {user?.role === "admin" &&
                  "Overview of platform activity across users, auctions, and orders."}
                {user?.role === "seller" &&
                  "Overview of your auctions, bids received, sales performance, and active listings."}
                {user?.role === "buyer" &&
                  "Overview of your bids, saved auctions, purchase history, and current engagements."}
                {user?.role === "warehouse" &&
                  "Overview of inventory, stored items, dispatch activities, and warehouse operations."}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <UserChip user={user} />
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
            {/* ADMIN VIEW */}
            {user?.role === "admin" && (
              <>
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
              </>
            )}

            {/* SELLER VIEW */}
            {user?.role === "seller" && (
              <>
                <StatCard
                  label="My Auctions"
                  value="45"
                  description="Auctions you created"
                  color="bg-orange-100 text-orange-700"
                  icon="📦"
                />
                <StatCard
                  label="Bids Received"
                  value="320"
                  description="Total buyer bids"
                  color="bg-sky-100 text-sky-700"
                  icon="📈"
                />
                <StatCard
                  label="Items Sold"
                  value="87"
                  description="Completed sales"
                  color="bg-emerald-100 text-emerald-700"
                  icon="💰"
                />
                <StatCard
                  label="Active Listings"
                  value="12"
                  description="Currently live auctions"
                  color="bg-purple-100 text-purple-700"
                  icon="🟢"
                />
              </>
            )}

            {/* BUYER VIEW */}
            {user?.role === "buyer" && (
              <>
                <StatCard
                  label="My Bids"
                  value="58"
                  description="Total bids placed"
                  color="bg-sky-100 text-sky-700"
                  icon="🎯"
                />
                <StatCard
                  label="Auctions Won"
                  value="14"
                  description="Successful purchases"
                  color="bg-emerald-100 text-emerald-700"
                  icon="🏆"
                />
                <StatCard
                  label="Saved Auctions"
                  value="23"
                  description="Items you're watching"
                  color="bg-yellow-100 text-yellow-700"
                  icon="⭐"
                />
                <StatCard
                  label="Live Auctions"
                  value="250"
                  description="Active marketplace events"
                  color="bg-purple-100 text-purple-700"
                  icon="📡"
                />
              </>
            )}

            {/* WAREHOUSE VIEW */}
            {user?.role === "warehouse" && (
              <>
                <StatCard
                  label="Stored Items"
                  value="540"
                  description="Current inventory"
                  color="bg-blue-100 text-blue-700"
                  icon="📦"
                />
                <StatCard
                  label="Pending Dispatch"
                  value="32"
                  description="Awaiting shipment"
                  color="bg-orange-100 text-orange-700"
                  icon="🚚"
                />
                <StatCard
                  label="Completed Dispatch"
                  value="120"
                  description="Delivered items"
                  color="bg-emerald-100 text-emerald-700"
                  icon="✔️"
                />
                <StatCard
                  label="Warehouse Capacity"
                  value="78%"
                  description="Utilization level"
                  color="bg-purple-100 text-purple-700"
                  icon="📊"
                />
              </>
            )}
          </section>

          {/* Middle row */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT / MAIN STATISTICS */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100">
                <div>
                  <h2 className="text-sm font-semibold text-slate-800">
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
                <ChartContainer
                  title={
                    user?.role === "admin"
                      ? "Global user stats"
                      : user?.role === "seller"
                      ? "Seller auction performance"
                      : user?.role === "buyer"
                      ? "Buyer activity"
                      : "Warehouse operations"
                  }
                />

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
                <div className="h-20 border border-white/20 border-dashed rounded-xl overflow-hidden bg-white/5">
                  <MiniBarChart />
                </div>
              </div>

              {/* Users online / active items */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-medium text-slate-500">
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
                    ? "Activity sparkline coming soon"
                    : user?.role === "seller"
                    ? "Listing activity sparkline coming soon"
                    : user?.role === "buyer"
                    ? "Bid activity sparkline coming soon"
                    : "Warehouse activity sparkline coming soon"}
                </div>
              </div>
            </div>
          </section>

          {/* Recent auctions & transactions */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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

/* Small profile chip in header */
function UserChip({ user }) {
  const role = user?.role || "User";
  const initials =
    (user?.firstName?.[0] || user?.email?.[0] || "U").toUpperCase();

  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-semibold overflow-hidden">
        {user?.profileImage ? (
          <img
            src={user.profileImage}
            alt="Profile"
            className="h-full w-full object-cover"
          />
        ) : (
          initials
        )}
      </div>
      <div className="leading-tight hidden sm:block">
        <p className="text-[11px] font-medium text-slate-800 truncate max-w-[140px]">
          {user?.email || "admin@amacmarketplace.co.ke"}
        </p>
        <p className="text-[10px] text-slate-500">{role}</p>
      </div>
    </div>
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

/* Reusable chart container (real chart later) */
function ChartContainer({ title }) {
  return (
    <div className="h-44 border border-dashed border-slate-200 rounded-xl flex flex-col bg-slate-50">
      <div className="px-3 pt-2 pb-1 flex items-center justify-between">
        <p className="text-[11px] font-medium text-slate-600">{title}</p>
        <span className="text-[10px] text-slate-400">Chart coming soon</span>
      </div>
      <div className="flex-1 flex items-center justify-center text-[11px] text-slate-400">
        Connect real data and charts here later.
      </div>
    </div>
  );
}

/* Simple mini bar chart for the small card */
function MiniBarChart() {
  const bars = [40, 65, 55, 80, 50, 70, 60];
  return (
    <div className="flex items-end gap-1 w-full h-full px-3 py-2">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-full bg-emerald-400/80"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

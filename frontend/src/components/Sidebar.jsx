// src/components/Sidebar.jsx
export default function Sidebar({ user, activeView, onNavigate }) {
  const role = user?.role?.toLowerCase() || "buyer"; // fallback

  const canAdmin = role === "admin";
  const canSeller = role === "seller";
  const canBuyer = role === "buyer";
  const canWarehouse = role === "warehouse" || role === "mwarehouse";

  const navItems = [
    {
      title: "Overview",
      items: [{ label: "Dashboard", view: "dashboard" }],
    },
    {
      title: "Marketplace",
      items: [
        { label: "Marketplace (view)", view: "marketplace" },
        ...(canBuyer || canAdmin
          ? [{ label: "Buyer Products", view: "buyer-products" }]
          : []),
      ],
    },
    ...(canSeller || canAdmin
      ? [
          {
            title: "Auctions",
            items: [
              ...(canAdmin
                ? [{ label: "All Auctions", view: "admin-auctions" }]
                : []),
              ...(canSeller
                ? [{ label: "My Auctions", view: "seller-auctions" }]
                : []),

              // Product Listings
              ...(canAdmin
                ? [{ label: "All Product Listings", view: "admin-products" }]
                : []),
              ...(canSeller
                ? [{ label: "My Product Listings", view: "seller-listings" }]
                : []),

              // Orders (Admin tracks all, Seller sees their own)
              ...(canAdmin
                ? [{ label: "All Orders", view: "admin-orders" }]
                : []),
              ...(canSeller
                ? [{ label: "Order Requests", view: "seller-orders" }]
                : []),

              // Wallet (Seller only)
              ...(canSeller
                ? [{ label: "Wallet", view: "seller-wallet" }]
                : []),
            ],
          },
        ]
      : []),
    ...(canAdmin
      ? [
          {
            title: "Admin Tools",
            items: [
              { label: "Admin Users", view: "admin-users" },
              { label: "Warehouse / CMA", view: "warehouse-dashboard" },
              { label: "Analytics: Users", view: "analytics-users" },
              {
                label: "Analytics: Transactions",
                view: "analytics-transactions",
              },
              { label: "Analytics: Auctions", view: "analytics-auctions" },
              { label: "All Subscriptions", view: "all-subscriptions" },
            ],
          },
        ]
      : []),
    ...(canSeller
      ? [
          {
            title: "Seller Analytics",
            items: [
              { label: "Sales analytics", view: "analytics-sales" },
              { label: "Auction analytics", view: "analytics-my-auctions" },
            ],
          },
        ]
      : []),
    ...(canBuyer || canSeller
      ? [
          {
            title: "Subscriptions",
            items: [{ label: "My Subscription", view: "my-subscription" }],
          },
        ]
      : []),
    ...(canWarehouse
      ? [
          {
            title: "Warehouse",
            items: [
              { label: "Received Products", view: "warehouse-received" },
              { label: "Stock Management", view: "warehouse-stock" },
              { label: "Dispatch Products", view: "warehouse-dispatch" },
            ],
          },
        ]
      : []),
    {
      title: "Profile",
      items: [{ label: "My Profile", view: "profile" }],
    },
    ...(canAdmin || canSeller || canBuyer
      ? [
          {
            title: "Transactions / Orders",
            items: [
              ...(canAdmin
                ? [{ label: "All Transactions", view: "all-transactions" }]
                : [{ label: "My Transactions", view: "my-transactions" }]),
              ...(canAdmin
                ? [{ label: "All Orders", view: "all-orders" }]
                : canSeller
                ? [{ label: "Order Requests", view: "seller-orders" }]
                : canBuyer
                ? [{ label: "My Orders", view: "my-orders" }]
                : []),
            ],
          },
        ]
      : []),
    {
      title: "Bank Details",
      items: canWarehouse
        ? []
        : [{ label: "Bank Details", view: "bank-details" }],
    },
    {
      title: "Notifications",
      items: [{ label: "Notifications", view: "notifications" }],
    },
  ];

  return (
    <aside className="hidden md:flex md:flex-col w-60 bg-emerald-800 text-emerald-50">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-emerald-700">
        <div className="flex items-center gap-2">
          <img
            src="/images/logo.png"
            alt="AMAC logo"
            className="h-8 w-8 rounded-full object-cover"
          />
          <div className="leading-tight">
            <p className="text-sm font-semibold">AMAC Marketplace</p>
            <p className="text-[11px] text-emerald-100">
              {role.charAt(0).toUpperCase() + role.slice(1)} Console
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-4 text-sm">
        {navItems.map((section, idx) => (
          <div className="space-y-1" key={idx}>
            <p className="px-2 text-[10px] uppercase tracking-wide text-emerald-200/70">
              {section.title}
            </p>
            {section.items.map((item) => (
              <SidebarLink
                key={item.view}
                label={item.label}
                active={activeView === item.view}
                onClick={() => onNavigate(item.view)}
              />
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-emerald-700 text-xs text-emerald-100">
        <p className="mb-1 font-medium text-emerald-50">Signed in as</p>
        <p>{user?.email || "admin@amacmarketplace.co.ke"}</p>
      </div>
    </aside>
  );
}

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

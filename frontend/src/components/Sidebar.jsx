// src/components/Sidebar.jsx
export default function Sidebar({ user, activeView, onNavigate }) {
  // Make role checks robust
  const role = user?.role?.toLowerCase() || "buyer"; // fallback
  const canAdmin = role === "admin";
  const canSeller = role === "seller";
  const canBuyer = role === "buyer";
  const canWarehouse = role === "mwarehouse";

  const navItems = [
    {
      title: "Overview",
      items: [{ label: "Dashboard overview", view: "dashboard" }],
    },
    {
      title: "Marketplace views",
      items: [
        { label: "Marketplace (view)", view: "marketplace" },
        // Buyer Products should be visible for buyers AND admins
        ...(canBuyer || canAdmin
          ? [{ label: "Buyer products (view)", view: "buyer-products" }]
          : []),
      ],
    },
    // Seller section
    ...(canSeller || canAdmin
      ? [
          {
            title: "Seller",
            items: [
              { label: "Seller auctions", view: "seller-auctions" },
              { label: "Seller product listings", view: "seller-listings" },
              { label: "Seller orders", view: "seller-orders" },
              { label: "Seller wallet", view: "seller-wallet" },
            ],
          },
        ]
      : []),
    // Admin tools
    ...(canAdmin
      ? [
          {
            title: "Admin tools",
            items: [
              { label: "Admin users", view: "admin-users" },
              { label: "Warehouse / CMA", view: "warehouse-dashboard" },
            ],
          },
        ]
      : []),
    // Warehouse section
    ...(canWarehouse
      ? [
          {
            title: "Warehouse",
            items: [{ label: "Warehouse / CMA", view: "warehouse-dashboard" }],
          },
        ]
      : []),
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

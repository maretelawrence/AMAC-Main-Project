import { useState } from "react";

const MOCK_USERS = [
  {
    id: "U-001",
    firstName: "Alice",
    lastName: "Admin",
    username: "alice.admin",
    email: "alice@amacmarketplace.co.ke",
    phone: "+254712345678",
    role: "admin",
    status: "Active",
    createdAt: "2025-03-10 09:30:00",
  },
  {
    id: "U-002",
    firstName: "Buyer",
    lastName: "Co",
    username: "buyerco",
    email: "buyer@buyerco.com",
    phone: "+254711000111",
    role: "buyer",
    status: "Active",
    createdAt: "2025-03-09 15:10:00",
  },
  {
    id: "U-003",
    firstName: "Highland",
    lastName: "Tea",
    username: "highland.tea",
    email: "contact@highlandtea.com",
    phone: "+254722222333",
    role: "seller",
    status: "Pending",
    createdAt: "2025-03-08 11:05:00",
  },
  {
    id: "U-004",
    firstName: "Nairobi",
    lastName: "Warehouse 1",
    username: "wh-nairobi-1",
    email: "wh1@amacwarehouse.com",
    phone: "+254733444555",
    role: "warehouse",
    status: "Active",
    createdAt: "2025-03-07 08:45:00",
  },
];

const ROLE_OPTIONS = [
  { value: "all", label: "All roles" },
  { value: "admin", label: "Admin" },
  { value: "buyer", label: "Buyer" },
  { value: "seller", label: "Seller" },
  { value: "warehouse", label: "Warehouse" },
];

export default function AdminUsers({ onBack }) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [showAdd, setShowAdd] = useState(false);

  const [form, setForm] = useState({
    role: "admin",
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    phone: "",
    address: "",
    profileImage: "",
  });

  const filtered = MOCK_USERS.filter(u => {
    const matchesRole =
      roleFilter === "all" || u.role === roleFilter;
    const term = search.toLowerCase();
    const matchesSearch =
      !term ||
      u.username.toLowerCase().includes(term) ||
      `${u.firstName} ${u.lastName}`.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term) ||
      u.phone.toLowerCase().includes(term);
    return matchesRole && matchesSearch;
  });

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleAddSubmit(e) {
    e.preventDefault();
    console.log("Add user payload (maps to /add-user):", {
      ...form,
      role: form.role, // admin/buyer/seller/warehouse
    });
    // later: POST to /add-user
    setShowAdd(false);
    setForm({
      role: "admin",
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      phone: "",
      address: "",
      profileImage: "",
    });
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Admin – Users
            </h1>
            <p className="text-sm text-slate-500">
              Manage AMAC admin, buyer, seller and warehouse users.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAdd(true)}
              className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-emerald-600 text-white hover:bg-emerald-700"
            >
              + Add user
            </button>
            <button
              onClick={onBack}
              className="px-3 py-1.5 text-xs sm:text-sm rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              ← Back to admin dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Filters + table */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-4">
        {/* Filters */}
        <section className="bg-white rounded-2xl border border-slate-100 p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">Role:</span>
            <div className="flex flex-wrap gap-1">
              {ROLE_OPTIONS.map(r => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRoleFilter(r.value)}
                  className={`px-2.5 py-1 rounded-full border text-[11px] ${
                    roleFilter === r.value
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
          <div className="w-full sm:w-64">
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                🔍
              </span>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search name, username, email…"
                className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </section>

        {/* Table */}
        <section className="bg-white rounded-2xl border border-slate-100">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-700">
              Users ({filtered.length})
            </p>
            <p className="text-[11px] text-slate-500">
              Showing static data – ready for /admin-users, /buyer-users, etc.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase">
                <tr>
                  <th className="text-left py-2.5 px-3">Full name</th>
                  <th className="text-left py-2.5 px-3">Username</th>
                  <th className="text-left py-2.5 px-3">Email</th>
                  <th className="text-left py-2.5 px-3">Role</th>
                  <th className="text-left py-2.5 px-3">Phone</th>
                  <th className="text-left py-2.5 px-3">Status</th>
                  <th className="text-right py-2.5 px-3">Created at</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50/60">
                    <td className="py-2.5 px-3 text-slate-800">
                      {u.firstName} {u.lastName}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">
                      {u.username}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">
                      {u.email}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 capitalize">
                      {u.role}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">
                      {u.phone}
                    </td>
                    <td className="py-2.5 px-3">
                      <StatusPill status={u.status} />
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-500">
                      {u.createdAt}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-6 px-3 text-center text-slate-400"
                    >
                      No users found for this filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Add user modal (simple overlay) */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-40">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md border border-slate-200">
            <form onSubmit={handleAddSubmit} className="p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-sm font-semibold text-slate-800">
                  Add platform user
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="text-xs text-slate-500 hover:text-slate-700"
                >
                  ✕
                </button>
              </div>
              <p className="text-[11px] text-slate-500">
                This maps to the /add-user API used by admin, buyer, seller and warehouse pages.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Role
                  </label>
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleFormChange}
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="admin">Admin</option>
                    <option value="buyer">Buyer</option>
                    <option value="seller">Seller</option>
                    <option value="warehouse">Warehouse</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleFormChange}
                    required
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    First name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleFormChange}
                    required
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Last name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleFormChange}
                    required
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleFormChange}
                    required
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleFormChange}
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleFormChange}
                    required
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    Profile image URL (optional)
                  </label>
                  <input
                    type="text"
                    name="profileImage"
                    value={form.profileImage}
                    onChange={handleFormChange}
                    className="w-full px-2.5 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="px-3 py-1.5 text-[11px] rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-[11px] rounded-full bg-emerald-600 text-white font-medium hover:bg-emerald-700"
                >
                  Add user
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusPill({ status }) {
  const base =
    "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium";
  if (status === "Active") {
    return (
      <span className={`${base} bg-emerald-50 text-emerald-700`}>Active</span>
    );
  }
  if (status === "Pending") {
    return (
      <span className={`${base} bg-amber-50 text-amber-700`}>Pending</span>
    );
  }
  return <span className={`${base} bg-slate-100 text-slate-600`}>Disabled</span>;
}

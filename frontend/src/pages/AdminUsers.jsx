// src/pages/AdminUsers.jsx
import { useEffect, useState } from "react";

const ROLE_OPTIONS = [
  { value: "all", label: "All roles" },
  { value: "admin", label: "Admin" },
  { value: "buyer", label: "Buyer" },
  { value: "seller", label: "Seller" },
  { value: "warehouse", label: "Warehouse" },
];

export default function AdminUsers({ onBack }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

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
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveSuccess, setSaveSuccess] = useState("");

  // Format date (Firestore timestamp or string)
  function formatDate(value) {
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

  // Fetch all user groups and merge
  useEffect(() => {
    async function fetchAllUsers() {
      try {
        setLoading(true);
        setLoadError("");

        const endpoints = [
          { role: "admin", url: "/api/admin-users" },
          { role: "buyer", url: "/api/buyer-users" },
          { role: "seller", url: "/api/seller-users" },
          { role: "warehouse", url: "/api/warehouse-users" },
        ];

        const responses = await Promise.all(
          endpoints.map((e) =>
            fetch(e.url, { headers: { "Content-Type": "application/json" } })
          )
        );

        const jsons = await Promise.all(responses.map((r) => r.json()));
        console.log(
          "ADMIN USERS MERGED:",
          responses.map((r) => r.status),
          jsons
        );

        const anyError = responses.find((r) => !r.ok);
        if (anyError) {
          setLoadError("Some user lists failed to load. Showing partial data.");
        }

        const merged = jsons.flatMap((data, idx) => {
          const role = endpoints[idx].role;
          const list =
            data.users ||
            data.admins ||
            data.sellers ||
            data.buyers ||
            data.warehouses ||
            [];
          return list.map((u) => ({
            ...u,
            role: u.role || role,
          }));
        });

        setUsers(merged);
      } catch (err) {
        console.error(err);
        setLoadError("Network error loading users.");
      } finally {
        setLoading(false);
      }
    }

    fetchAllUsers();
  }, []);

  const filtered = users.filter((u) => {
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const term = search.toLowerCase().trim();
    const matchesSearch =
      !term ||
      (u.username && u.username.toLowerCase().includes(term)) ||
      `${u.firstName || ""} ${u.lastName || ""}`
        .toLowerCase()
        .includes(term) ||
      (u.email && u.email.toLowerCase().includes(term)) ||
      (u.phone && u.phone.toLowerCase().includes(term));
    return matchesRole && matchesSearch;
  });

  // simple counts for summary chips
  const totalAdmins = users.filter((u) => u.role === "admin").length;
  const totalBuyers = users.filter((u) => u.role === "buyer").length;
  const totalSellers = users.filter((u) => u.role === "seller").length;
  const totalWarehouses = users.filter((u) => u.role === "warehouse").length;

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleAddSubmit(e) {
    e.preventDefault();
    setSaveError("");
    setSaveSuccess("");

    const payload = {
      username: form.username,
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      address: form.address,
      role: form.role,
      profileImage: form.profileImage || undefined,
    };

    try {
      setSaving(true);
      const res = await fetch("/api/add-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("ADD USER:", res.status, data);

      if (!res.ok) {
        setSaveError(data.error || "Failed to create user.");
        return;
      }

      setSaveSuccess("User created successfully.");

      if (data.user) {
        const newUser = { ...data.user, role: data.user.role || form.role };
        setUsers((prev) => [...prev, newUser]);
      }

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
    } catch (err) {
      console.error(err);
      setSaveError("Network error creating user.");
    } finally {
      setSaving(false);
    }
  }

  function avatarInitials(u) {
    const first = (u.firstName || "").trim();
    const last = (u.lastName || "").trim();
    const initials =
      (first ? first[0] : "") + (last ? last[0] : !first && u.username ? u.username[0] : "");
    return initials.toUpperCase() || "U";
  }

  function rolePill(role) {
    const base =
      "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium";
    if (role === "admin") {
      return (
        <span className={`${base} bg-emerald-50 text-emerald-700`}>
          Admin
        </span>
      );
    }
    if (role === "buyer") {
      return (
        <span className={`${base} bg-sky-50 text-sky-700`}>
          Buyer
        </span>
      );
    }
    if (role === "seller") {
      return (
        <span className={`${base} bg-orange-50 text-orange-700`}>
          Seller
        </span>
      );
    }
    if (role === "warehouse") {
      return (
        <span className={`${base} bg-slate-100 text-slate-700`}>
          Warehouse
        </span>
      );
    }
    return (
      <span className={`${base} bg-slate-100 text-slate-600`}>
        {role || "Unknown"}
      </span>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Admin · Users
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              Platform users
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              View and manage AMAC admins, buyers, sellers, and warehouse
              accounts.
            </p>
            {loadError && (
              <p className="text-[11px] text-amber-200 mt-1">
                {loadError}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setShowAdd(true);
                setSaveError("");
                setSaveSuccess("");
              }}
              className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/95 text-emerald-700 border border-white/60 hover:bg-white shadow-sm"
            >
              + Add user
            </button>
            <button
              onClick={onBack}
              className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/10 text-white border border-white/40 hover:bg-white/20"
            >
              ← Back to admin dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Summary chips */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <SummaryChip
            label="Total users"
            value={loading ? "…" : users.length}
            color="bg-slate-900 text-slate-50"
          />
          <SummaryChip
            label="Admins"
            value={loading ? "…" : totalAdmins}
            color="bg-emerald-100 text-emerald-700"
          />
          <SummaryChip
            label="Buyers"
            value={loading ? "…" : totalBuyers}
            color="bg-sky-100 text-sky-700"
          />
          <SummaryChip
            label="Sellers / warehouses"
            value={loading ? "…" : totalSellers + totalWarehouses}
            color="bg-orange-50 text-orange-800"
          />
        </section>

        {/* Filters */}
        <section className="bg-white rounded-2xl border border-slate-100 p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">Role:</span>
            <div className="flex flex-wrap gap-1">
              {ROLE_OPTIONS.map((r) => (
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
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 text-xs">
                🔍
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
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
              {loading ? "Loading users…" : `Users (${filtered.length})`}
            </p>
            <p className="text-[11px] text-slate-500">
              Data merged from admin, buyer, seller, and warehouse user APIs.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase">
                <tr>
                  <th className="text-left py-2.5 px-3">User</th>
                  <th className="text-left py-2.5 px-3">Role</th>
                  <th className="text-left py-2.5 px-3">Contact</th>
                  <th className="text-left py-2.5 px-3">Status</th>
                  <th className="text-right py-2.5 px-3">Created at</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-6 px-3 text-center text-slate-400"
                    >
                      Loading users…
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-6 px-3 text-center text-slate-400"
                    >
                      No users found for this filter.
                    </td>
                  </tr>
                ) : (
                  filtered.map((u, idx) => (
                    <tr key={u.id || u.userId || idx} className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[11px] font-semibold">
                            {avatarInitials(u)}
                          </div>
                          <div>
                            <p className="text-xs font-medium text-slate-800">
                              {(u.firstName || "") + " " + (u.lastName || "") || u.username || "—"}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              @{u.username || "—"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5 px-3">
                        {rolePill(u.role)}
                      </td>
                      <td className="py-2.5 px-3">
                        <p className="text-[11px] text-slate-700">
                          {u.email || "—"}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {u.phone || "—"}
                        </p>
                      </td>
                      <td className="py-2.5 px-3">
                        <StatusPill status={u.status} />
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-500">
                        {formatDate(u.createdAt || u.createdOn)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Add user modal */}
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
              {saveError && (
                <p className="text-[11px] text-red-600">{saveError}</p>
              )}
              {saveSuccess && (
                <p className="text-[11px] text-emerald-600">{saveSuccess}</p>
              )}
              <p className="text-[11px] text-slate-500">
                Uses the /add-user API to create admin, buyer, seller, or
                warehouse accounts.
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
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-1.5 text-[11px] rounded-full bg-emerald-600 text-white font-medium hover:bg-emerald-700 disabled:opacity-60"
                >
                  {saving ? "Adding…" : "Add user"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryChip({ label, value, color }) {
  return (
    <div
      className={`rounded-2xl shadow-sm border border-slate-100 px-4 py-3 flex flex-col justify-between ${color}`}
    >
      <p className="text-[11px] uppercase tracking-wide opacity-80">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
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
  if (status === "Disabled") {
    return (
      <span className={`${base} bg-slate-200 text-slate-700`}>Disabled</span>
    );
  }
  return (
    <span className={`${base} bg-slate-100 text-slate-600`}>
      {status || "Unknown"}
    </span>
  );
}

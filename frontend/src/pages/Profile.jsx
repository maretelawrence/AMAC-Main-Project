// src/pages/Profile.jsx
import { useState, useEffect } from "react";

export default function Profile({ user, onBack, onUserUpdate }) {
  const role = user?.role || "User";
  const [form, setForm] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    username: user?.username || "",
    phone: user?.phone || "",
    address: user?.address || "",
    profileImage: user?.profileImage || "",
  });
  const [previewImage, setPreviewImage] = useState(user?.profileImage || "");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveSuccess, setSaveSuccess] = useState("");
  const [resetMsg, setResetMsg] = useState("");
  const [resetError, setResetError] = useState("");
  const [resetting, setResetting] = useState(false);

  // NEW: when `user` changes (after save), re-fill the form
  useEffect(() => {
    if (!user) return;
    setForm({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      username: user.username || "",
      phone: user.phone || "",
      address: user.address || "",
      profileImage: user.profileImage || "",
    });
    setPreviewImage(user.profileImage || "");
  }, [user]);

  const initials =
    (!previewImage &&
      ((form.firstName?.[0] || user?.email?.[0] || "U").toUpperCase())) ||
    "";

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSaveError("");
    setSaveSuccess("");
  }

  function handleImageFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviewImage(url);
    // This is still only a session preview; it won’t persist after reload.
    setForm((prev) => ({ ...prev, profileImage: url }));
    setSaveError("");
    setSaveSuccess("");
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaveError("");
    setSaveSuccess("");

    if (!user?.uid) {
      setSaveError("Missing user ID; cannot update profile.");
      return;
    }

    const payload = {
      uid: user.uid,
      firstName: form.firstName,
      lastName: form.lastName,
      username: form.username,
      phone: form.phone,
      address: form.address,
      profileImage: form.profileImage || undefined,
    };

    try {
      setSaving(true);
      const res = await fetch("/api/update-user", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        // ignore JSON parse error if body is empty
      }

      if (!res.ok) {
        setSaveError(data.error || "Failed to update profile.");
        return;
      }

      setSaveSuccess(data.message || "Profile updated successfully.");

      if (data.user && onUserUpdate) {
        onUserUpdate(data.user);
      }
    } catch (err) {
      console.error(err);
      setSaveError("Network error updating profile.");
    } finally {
      setSaving(false);
    }
  }

  async function handleResetPassword() {
    setResetMsg("");
    setResetError("");

    if (!user?.email) {
      setResetError("No email available for this account.");
      return;
    }

    try {
      setResetting(true);
      const res = await fetch("/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email }),
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        // ignore JSON parse error if body is empty
      }

      if (!res.ok) {
        setResetError(data.error || "Error sending password reset email.");
        return;
      }
      setResetMsg(data.message || "Password reset email sent!");
    } catch (err) {
      console.error(err);
      setResetError("Network error sending password reset email.");
    } finally {
      setResetting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 via-sky-700 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <p className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-black/20">
              Account · Profile
            </p>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">
              My profile
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              View and update your account details, role, and contact information.
            </p>
          </div>
          {onBack && (
            <button
              onClick={onBack}
              className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-white/90 text-slate-800 border border-white/60 hover:bg-white shadow-sm"
            >
              ← Back to dashboard
            </button>
          )}
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Top card */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            {previewImage ? (
              <img
                src={previewImage}
                alt="Profile"
                className="h-16 w-16 rounded-full object-cover border border-emerald-100"
              />
            ) : (
              <div className="h-16 w-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-lg font-semibold">
                {initials}
              </div>
            )}
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {(form.firstName || user?.firstName || "") +
                  " " +
                  (form.lastName || user?.lastName || "") || "Unnamed user"}
              </p>
              <p className="text-xs text-slate-500">
                {user?.email || "No email on file"}
              </p>
              <p className="text-[11px] text-emerald-700 mt-0.5 inline-flex px-2 py-0.5 rounded-full bg-emerald-50">
                Role: {role}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Signed in as:{" "}
                <span className="font-medium text-slate-800">
                  {user?.email || "admin@amacmarketplace.co.ke"}
                </span>
              </p>
            </div>
          </div>
          <div className="text-xs text-slate-500 space-y-2">
            <label className="block text-[11px] font-medium text-slate-600">
              Change profile picture
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageFile}
              className="block w-full text-[11px] text-slate-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[11px] file:font-medium file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
            />
          </div>
        </section>

        {/* Editable form */}
        <form
          onSubmit={handleSave}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-800">
              Account details
            </h2>
            <div className="space-y-3 text-xs">
              <Field
                label="First name"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
              />
              <Field
                label="Last name"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
              />
              <Field
                label="Username"
                name="username"
                value={form.username}
                onChange={handleChange}
              />
              <Field
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
              <Field
                label="Address"
                name="address"
                value={form.address}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-4 sm:p-5 space-y-2 text-xs text-slate-600">
              <h2 className="text-sm font-semibold text-slate-800">
                Security & password
              </h2>
              <p>
                For security reasons, password changes are handled via email.
                Use the button below to receive a password reset link.
              </p>
              {resetError && (
                <p className="text-[11px] text-red-600">{resetError}</p>
              )}
              {resetMsg && (
                <p className="text-[11px] text-emerald-600">{resetMsg}</p>
              )}
              <button
                type="button"
                onClick={handleResetPassword}
                disabled={resetting}
                className="mt-1 inline-flex items-center px-3 py-1.5 rounded-full border border-slate-200 text-[11px] text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                {resetting ? "Sending reset email…" : "Send password reset email"}
              </button>
            </div>
          </div>

          <div className="md:col-span-2 flex items-center justify-between pt-2">
            <div className="text-[11px]">
              {saveError && <p className="text-red-600">{saveError}</p>}
              {saveSuccess && <p className="text-emerald-600">{saveSuccess}</p>}
            </div>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 text-xs sm:text-sm rounded-full bg-emerald-600 text-white font-medium hover:bg-emerald-700 disabled:opacity-60 shadow-sm"
            >
              {saving ? "Saving…" : "Save changes"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

function Field({ label, name, value, onChange }) {
  return (
    <div>
      <label className="block text-[11px] font-medium text-slate-600 mb-1">
        {label}
      </label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
      />
    </div>
  );
}

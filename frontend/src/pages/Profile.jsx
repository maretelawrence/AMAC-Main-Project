// src/pages/Profile.jsx
import { useState, useEffect } from "react";
import Modal from "../components/Modal";

export default function Profile({ user, onBack, onUserUpdate }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const role = user?.role || "User";
  const [form, setForm] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    username: user?.username || "",
    phone: user?.phone || "",
    profileImage: user?.profileImage || "",
  });
  const [previewImage, setPreviewImage] = useState(user?.profileImage || "");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveSuccess, setSaveSuccess] = useState("");
  const [resetMsg, setResetMsg] = useState("");
  const [resetError, setResetError] = useState("");
  const [resetting, setResetting] = useState(false);

  // Re-fill form when user changes or modal opens
  useEffect(() => {
    if (!user) return;
    setForm({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      username: user.username || "",
      phone: user.phone || "",
      profileImage: user.profileImage || "",
    });
    setPreviewImage(user.profileImage || "");
  }, [user, isModalOpen]);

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

  // Convert image to Base64 for storage
  async function handleImageFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setSaveError('Image size must be less than 5MB');
      return;
    }
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
      setSaveError('Please upload an image file');
      return;
    }
    
    // Show preview immediately
    const previewUrl = URL.createObjectURL(file);
    setPreviewImage(previewUrl);
    setSaveError("");
    setSaveSuccess("");
    
    // Convert to Base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      setForm((prev) => ({ ...prev, profileImage: base64String }));
    };
    reader.onerror = () => {
      setSaveError('Failed to read image file');
    };
    reader.readAsDataURL(file);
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
      } catch {}

      if (!res.ok) {
        setSaveError(data.error || "Failed to update profile.");
        return;
      }

      setSaveSuccess(data.message || "Profile updated successfully.");

      if (data.user && onUserUpdate) {
        onUserUpdate(data.user);
      }
      
      // Close modal after successful save
      setTimeout(() => {
        setIsModalOpen(false);
        setSaveSuccess("");
      }, 1500);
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
      } catch {}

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
            <h1 className="mt-2 text-xl sm:text-2xl font-bold">My profile</h1>
            <p className="text-xs sm:text-sm text-emerald-50 mt-1">
              View your account details and role information.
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

      {/* Main - Profile View */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              {user?.profileImage || previewImage ? (
                <img
                  src={user?.profileImage || previewImage}
                  alt="Profile"
                  className="h-20 w-20 rounded-full object-cover border-2 border-emerald-100"
                />
              ) : (
                <div className="h-20 w-20 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl font-semibold">
                  {initials}
                </div>
              )}
              <div>
                <p className="text-lg font-semibold text-slate-900">
                  {user?.firstName && user?.lastName
                    ? `${user.firstName} ${user.lastName}`
                    : user?.email || "Unnamed user"}
                </p>
                <p className="text-sm text-slate-500">
                  {user?.email || "No email on file"}
                </p>
                <p className="text-xs text-emerald-700 mt-1 inline-flex px-2 py-0.5 rounded-full bg-emerald-50">
                  Role: {role}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 text-sm rounded-full bg-emerald-600 text-white font-medium hover:bg-emerald-700 shadow-sm"
            >
              Edit Profile
            </button>
          </div>

          {/* Profile Details Display */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <DetailItem label="Username" value={user?.username || "Not set"} />
            <DetailItem label="Phone" value={user?.phone || "Not set"} />
            <DetailItem label="Email" value={user?.email || "Not set"} />
          </div>
        </section>
      </main>

      {/* Edit Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="relative">
                {previewImage ? (
                  <img
                    src={previewImage}
                    alt="Profile preview"
                    className="h-24 w-24 rounded-full object-cover border-2 border-emerald-200"
                  />
                ) : (
                  <div className="h-24 w-24 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-3xl font-semibold">
                    {initials}
                  </div>
                )}
                <label className="absolute bottom-0 right-0 bg-emerald-600 text-white rounded-full p-2 cursor-pointer hover:bg-emerald-700">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageFile}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="First name"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
              />
              <Field
                label="Last name"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
              />
              <Field
                label="Username"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter username"
              />
              <Field
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-slate-800 mb-2">
                Password Reset
              </h3>
              <p className="text-xs text-slate-600 mb-3">
                To change your password, request a reset email.
              </p>
              {resetError && (
                <p className="text-xs text-red-600 mb-2">{resetError}</p>
              )}
              {resetMsg && (
                <p className="text-xs text-emerald-600 mb-2">{resetMsg}</p>
              )}
              <button
                type="button"
                onClick={handleResetPassword}
                disabled={resetting}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                {resetting ? "Sending..." : "Send reset email"}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            <div className="text-xs">
              {saveError && <p className="text-red-600">{saveError}</p>}
              {saveSuccess && <p className="text-emerald-600">{saveSuccess}</p>}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 text-sm rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function Field({ label, name, value, onChange, placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-700 mb-1">
        {label}
      </label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
    </div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div>
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className="text-sm text-slate-900 font-medium">{value}</p>
    </div>
  );
}

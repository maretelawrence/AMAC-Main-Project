import { useState } from "react";

export default function Login({ onSuccess }) {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!isSignup) {
        // LOGIN via API
        const res = await fetch("/api/login/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        console.log("LOGIN response:", res.status, data);
        if (res.ok) {
          // Build a user object from API response
          const user = {
            uid: data.uid,
            email: data.email,
            role: data.role,
            name: data.name,
          };

          // Optional: remember me -> localStorage
          if (remember) {
            localStorage.setItem("user", JSON.stringify(user));
          }

          // Pass user up to App
          if (onSuccess) onSuccess(user);
        } else {
          setError(
            data.error || "Login failed. Please check your email and password."
          );
        }
      } else {
        // SIGNUP via API
        const res = await fetch("/api/register/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (res.ok) {
          setIsSignup(false);
          setPassword("");
          setError("Account created. Please log in.");
        } else {
          setError(data.error || "Error creating account.");
        }
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleForgotSubmit(e) {
    e.preventDefault();
    setShowForgot(false);
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* LEFT: Login / Signup form */}
      <div className="flex-1 flex flex-col justify-center py-10 px-4 sm:px-6 lg:flex-none lg:px-16 xl:px-20 bg-white">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          {/* Brand */}
          <div className="mb-8">
            <a href="/" className="flex items-center space-x-2 mb-6">
              <img src="/images/logo.png" alt="AMAC" className="h-10 w-auto" />
              <div className="flex flex-col leading-tight">
                <span className="text-xs font-semibold tracking-[0.3em] uppercase text-emerald-700">
                  AMAC
                </span>
                <span className="text-base font-semibold text-slate-800">
                  Agricultural Marketplace
                </span>
              </div>
            </a>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              {isSignup ? "Create your AMAC account" : "Sign In to AMAC"}
            </h2>
            <p className="text-sm text-slate-600">
              {isSignup
                ? "Start using AMAC with a simple account. Admins can complete your profile later."
                : "Delivering trusted agricultural solutions, quality products, and seamless trading for everyone."}
            </p>
          </div>

          {error && <p className="text-xs text-red-600 mb-3">{error}</p>}

          {/* FORM */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Enter Email
              </label>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="block w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder={isSignup ? "Create a password" : "Enter password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="block w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>

            {!isSignup && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 text-emerald-600 border-slate-300 rounded"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  className="text-xs text-emerald-600 hover:underline"
                  onClick={() => setShowForgot(true)}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 py-2.5 text-sm font-medium rounded-full text-white bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-700 hover:to-sky-700 disabled:opacity-60 transition-all shadow-md hover:shadow-lg"
            >
              {loading && (
                <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
              )}
              <span>
                {loading
                  ? isSignup
                    ? "Creating account..."
                    : "Logging in..."
                  : isSignup
                  ? "Create account"
                  : "Log In"}
              </span>
            </button>

            {/* Toggle between Login and Signup */}
            <p className="text-center text-xs text-slate-500">
              {isSignup ? (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setIsSignup(false)}
                    className="text-emerald-600 hover:underline"
                  >
                    Log in
                  </button>
                </>
              ) : (
                <>
                  New here?{" "}
                  <button
                    type="button"
                    onClick={() => setIsSignup(true)}
                    className="text-emerald-600 hover:underline"
                  >
                    Create account
                  </button>
                </>
              )}
            </p>

            {!isSignup && (
              <p className="text-center text-xs text-slate-500">
                <a href="/" className="hover:text-emerald-600">
                  ← Back to homepage
                </a>
              </p>
            )}
          </form>
        </div>
      </div>

      {/* RIGHT: Illustration */}
      <div className="hidden lg:block relative w-0 flex-1 bg-gradient-to-br from-emerald-700 via-sky-700 to-slate-900">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex flex-col justify-center text-white p-12">
          <div className="max-w-md">
            <h1 className="text-3xl font-bold mb-4">
              Digitizing agricultural trade, end‑to‑end.
            </h1>
            <p className="text-sm md:text-base text-emerald-50 mb-6 leading-relaxed">
              From farm aggregation to export settlement, AMAC connects farmers,
              buyers, processors, logistics providers and financiers in a
              single, trusted workflow.
            </p>
            <ul className="space-y-2 text-sm text-emerald-50">
              <li>• Structured auctions with full traceability</li>
              <li>• Real‑time logistics and warehouse visibility</li>
              <li>• Finance‑ready documentation and workflows</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Forgot password popup */}
      {showForgot && (
        <div
          className="popup-overlay"
          onClick={(e) =>
            e.target === e.currentTarget && setShowForgot(false)
          }
        >
          <div className="popup-content">
            <span className="close-btn" onClick={() => setShowForgot(false)}>
              &times;
            </span>
            <h2>Forgot Password</h2>
            <p>Enter your email to reset your password.</p>
            <form onSubmit={handleForgotSubmit}>
              <div className="input-group">
                <label>Email</label>
                <input type="email" placeholder="you@company.com" required />
              </div>
              <button type="submit" className="btn-login">
                Send reset link
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

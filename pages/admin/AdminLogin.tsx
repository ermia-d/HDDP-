import { useState } from "react";
import { useLocation } from "wouter";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function AdminLogin() {
  const [, setLocation] = useLocation();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${BASE}/api/admin/auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Invalid username or password");
        return;
      }
      const { token } = await res.json();
      localStorage.setItem("hddp_admin_token", token);
      setLocation("/admin");
    } catch {
      setError("Could not connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-8 justify-center">
          <div className="w-7 h-7 bg-foreground rounded-md flex items-center justify-center p-1">
            <svg width="100%" height="100%" viewBox="0 0 18 18" fill="none">
              <rect x="0"   y="0"   width="5" height="5" rx="1" fill="white" opacity="0.3"/>
              <rect x="6.5" y="0"   width="5" height="5" rx="1" fill="white" opacity="0.6"/>
              <rect x="13"  y="0"   width="5" height="5" rx="1" fill="white" opacity="1"/>
              <rect x="0"   y="6.5" width="5" height="5" rx="1" fill="white" opacity="0.6"/>
              <rect x="6.5" y="6.5" width="5" height="5" rx="1" fill="white" opacity="1"/>
              <rect x="13"  y="6.5" width="5" height="5" rx="1" fill="white" opacity="0.6"/>
              <rect x="0"   y="13"  width="5" height="5" rx="1" fill="white" opacity="1"/>
              <rect x="6.5" y="13"  width="5" height="5" rx="1" fill="white" opacity="0.6"/>
              <rect x="13"  y="13"  width="5" height="5" rx="1" fill="white" opacity="0.3"/>
            </svg>
          </div>
          <span className="font-bold text-sm tracking-widest uppercase text-foreground">HDDP</span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 border border-border rounded px-1.5 py-0.5">Admin</span>
        </div>

        <div className="bg-secondary/60 border border-border rounded-xl p-8">
          <h1 className="text-lg font-bold text-foreground mb-1">Sign in to admin</h1>
          <p className="text-xs text-foreground/45 mb-6">Enter your admin credentials to continue.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-foreground/60">Username</label>
              <input
                type="text"
                autoComplete="username"
                value={form.username}
                onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                className="w-full px-3 py-2.5 text-sm rounded border border-border bg-background text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-1 focus:ring-foreground/20"
                placeholder="Enter username"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-foreground/60">Password</label>
              <input
                type="password"
                autoComplete="current-password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                className="w-full px-3 py-2.5 text-sm rounded border border-border bg-background text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-1 focus:ring-foreground/20"
                placeholder="Enter password"
                required
              />
            </div>

            {error && (
              <p className="text-xs text-brand-coral font-medium">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 text-sm font-semibold rounded bg-foreground text-background hover:bg-foreground/85 transition-colors disabled:opacity-50 mt-2"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-foreground/35 mt-6">
          <a href="/" className="hover:text-foreground/60 transition-colors">← Back to site</a>
        </p>
      </div>
    </div>
  );
}

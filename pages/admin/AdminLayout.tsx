import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { BookOpen, Users, MessageSquare, FileText, LayoutDashboard, LogOut, ChevronRight, Database } from "lucide-react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/case-studies", label: "Case Studies", icon: FileText },
  { href: "/admin/tutorials", label: "Tutorials", icon: BookOpen },
  { href: "/admin/team", label: "Team", icon: Users },
  { href: "/admin/community", label: "Community", icon: MessageSquare },
  { href: "/admin/datasets", label: "Datasets", icon: Database },
];

export function getAdminToken() {
  return localStorage.getItem("hddp_admin_token") ?? "";
}

export function signOutAdmin() {
  localStorage.removeItem("hddp_admin_token");
  window.location.href = "/admin/login";
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setLocation("/admin/login");
      return;
    }
    fetch(`${BASE}/api/admin/auth/verify`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => {
        if (!r.ok) {
          localStorage.removeItem("hddp_admin_token");
          setLocation("/admin/login");
        } else {
          setChecked(true);
        }
      })
      .catch(() => setChecked(true));
  }, []);

  if (!checked) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <span className="text-sm text-foreground/40">Checking credentials…</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 border-r border-border bg-secondary/30 flex flex-col">
        <div className="px-5 py-5 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-sm font-bold text-foreground">HDDP</span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 border border-border rounded px-1.5 py-0.5">Admin</span>
          </Link>
        </div>
        <nav className="flex-1 py-4 px-3 space-y-0.5">
          {nav.map((item) => {
            const active = item.exact ? location === item.href : location.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded text-sm font-medium transition-colors ${
                  active
                    ? "bg-foreground text-background"
                    : "text-foreground/60 hover:text-foreground hover:bg-secondary/60"
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="px-3 pb-5 border-t border-border pt-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 px-3 py-2 rounded text-sm font-medium text-foreground/50 hover:text-foreground hover:bg-secondary/60 transition-colors mb-1"
          >
            <ChevronRight className="w-4 h-4" />
            View site
          </Link>
          <button
            onClick={signOutAdmin}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded text-sm font-medium text-foreground/50 hover:text-foreground hover:bg-secondary/60 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-auto">
        {children}
      </main>
    </div>
  );
}

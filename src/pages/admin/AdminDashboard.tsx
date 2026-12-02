import { useQuery } from "@tanstack/react-query";
import { FileText, BookOpen, Users, MessageSquare } from "lucide-react";
import { AdminLayout } from "./AdminLayout";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const sections = [
  { label: "Case Studies", icon: FileText, href: "/admin/case-studies", endpoint: "/api/case-studies" },
  { label: "Tutorials",    icon: BookOpen,  href: "/admin/tutorials",    endpoint: "/api/tutorials" },
  { label: "Team Members", icon: Users,     href: "/admin/team",         endpoint: "/api/team" },
  { label: "Events",       icon: MessageSquare, href: "/admin/community", endpoint: "/api/community/events" },
];

function StatCard({ label, icon: Icon, href, endpoint }: typeof sections[0]) {
  const { data, isLoading } = useQuery<unknown[]>({
    queryKey: [endpoint],
    queryFn: () => fetch(`${BASE}${endpoint}`).then((r) => r.json()),
  });
  return (
    <a
      href={href}
      className="group flex flex-col bg-secondary/60 border border-border rounded-xl p-6 hover:bg-secondary/80 transition-colors"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-9 h-9 rounded-lg bg-background border border-border flex items-center justify-center">
          <Icon className="w-4 h-4 text-foreground/60" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">Manage →</span>
      </div>
      <p className="text-2xl font-bold text-foreground mb-1">
        {isLoading ? "—" : (data?.length ?? 0)}
      </p>
      <p className="text-xs text-foreground/55">{label}</p>
    </a>
  );
}

export function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="px-8 py-8">
        <div className="mb-8">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-2">Content Management</p>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-foreground/55 mt-1">Manage all website content from here.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {sections.map((s) => <StatCard key={s.label} {...s} />)}
        </div>
      </div>
    </AdminLayout>
  );
}

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { AdminLayout } from "./AdminLayout";
import { ItemModal } from "@/components/admin/ItemModal";
import { Field, Input, Textarea, Select } from "@/components/admin/Field";
import { buildAdminHeaders } from "@/utils/adminHeaders";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const ENDPOINT = `${BASE}/api/team`;

interface TeamMember {
  id: number; name: string; role: string; bio: string;
  linkedin: string; imageUrl: string | null; group: string;
}

const empty: Omit<TeamMember, "id"> = {
  name: "", role: "", bio: "", linkedin: "#", imageUrl: null, group: "core",
};

const groupOptions = [
  { value: "core", label: "Core team" },
  { value: "collaborators", label: "Partners & Collaborators" },
];

const groupLabel: Record<string, string> = {
  core: "Core",
  collaborators: "Partner",
};

export function AdminTeam() {
  const qc = useQueryClient();
  const [modal, setModal] = useState<{ open: boolean; item: Omit<TeamMember, "id"> & { id?: number } }>({ open: false, item: empty });

  const { data = [], isLoading } = useQuery<TeamMember[]>({
    queryKey: [ENDPOINT],
    queryFn: () => fetch(ENDPOINT).then((r) => r.json()),
  });

  const save = useMutation({
    mutationFn: async (item: typeof modal.item) => {
      const url = item.id ? `${ENDPOINT}/${item.id}` : ENDPOINT;
      const method = item.id ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: buildAdminHeaders(), body: JSON.stringify(item) });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: [ENDPOINT] }); setModal({ open: false, item: empty }); },
  });

  const del = useMutation({
    mutationFn: (id: number) => fetch(`${ENDPOINT}/${id}`, { method: "DELETE", headers: buildAdminHeaders() }),
    onSuccess: () => qc.invalidateQueries({ queryKey: [ENDPOINT] }),
  });

  const item = modal.item;
  const setItem = (patch: Partial<typeof item>) => setModal((m) => ({ ...m, item: { ...m.item, ...patch } }));

  const core = data.filter((m) => m.group === "core");
  const collaborators = data.filter((m) => m.group === "collaborators");

  return (
    <AdminLayout>
      <div className="px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-1">CMS</p>
            <h1 className="text-2xl font-bold text-foreground">Team Members</h1>
          </div>
          <button
            onClick={() => setModal({ open: true, item: empty })}
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
          >
            <Plus className="w-4 h-4" /> Add member
          </button>
        </div>

        {isLoading ? (
          <p className="text-sm text-foreground/40">Loading…</p>
        ) : (
          <div className="space-y-6">
            {[{ label: "Core Team", members: core }, { label: "Partners & Collaborators", members: collaborators }].map(({ label, members }) => (
              <div key={label}>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">{label}</p>
                <div className="rounded-xl border border-border bg-secondary/60 divide-y divide-border/60 overflow-hidden">
                  {members.length === 0 && (
                    <p className="px-6 py-5 text-sm text-foreground/40">None yet.</p>
                  )}
                  {members.map((m) => (
                    <div key={m.id} className="flex items-start justify-between gap-4 px-6 py-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 bg-background border border-border rounded px-1.5 py-0.5">{groupLabel[m.group]}</span>
                          <p className="text-sm font-semibold text-foreground">{m.name}</p>
                        </div>
                        <p className="text-xs text-foreground/45">{m.role}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => setModal({ open: true, item: { ...m } })} className="p-1.5 rounded hover:bg-secondary transition-colors text-foreground/50 hover:text-foreground">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => { if (confirm("Remove this team member?")) del.mutate(m.id); }} className="p-1.5 rounded hover:bg-brand-coral/10 transition-colors text-foreground/50 hover:text-brand-coral">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <ItemModal
          title={item.id ? "Edit team member" : "New team member"}
          open={modal.open}
          onClose={() => setModal({ open: false, item: empty })}
        >
          <form onSubmit={(e) => { e.preventDefault(); save.mutate(item); }} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Name">
                <Input value={item.name} onChange={(e) => setItem({ name: e.target.value })} placeholder="Bin Yu" required />
              </Field>
              <Field label="Group">
                <Select value={item.group} onChange={(e) => setItem({ group: e.target.value })} options={groupOptions} />
              </Field>
            </div>
            <Field label="Role">
              <Input value={item.role} onChange={(e) => setItem({ role: e.target.value })} placeholder="Project Lead & Design Researcher" required />
            </Field>
            <Field label="Bio">
              <Textarea rows={4} value={item.bio} onChange={(e) => setItem({ bio: e.target.value })} placeholder="Short bio paragraph…" required />
            </Field>
            <Field label="LinkedIn URL">
              <Input value={item.linkedin} onChange={(e) => setItem({ linkedin: e.target.value })} placeholder="https://linkedin.com/in/…" />
            </Field>
            <Field label="Photo URL" hint="Paste a direct image URL (https://…)">
              <Input value={item.imageUrl ?? ""} onChange={(e) => setItem({ imageUrl: e.target.value || null })} placeholder="https://…" />
            </Field>
            <div className="flex justify-end gap-3 pt-2 border-t border-border">
              <button type="button" onClick={() => setModal({ open: false, item: empty })} className="text-sm px-4 py-2 rounded border border-border hover:bg-secondary/60 transition-colors">Cancel</button>
              <button type="submit" disabled={save.isPending} className="text-sm font-semibold px-4 py-2 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors disabled:opacity-50">
                {save.isPending ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </ItemModal>
      </div>
    </AdminLayout>
  );
}

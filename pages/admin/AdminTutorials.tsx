import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import { AdminLayout } from "./AdminLayout";
import { ItemModal } from "@/components/admin/ItemModal";
import { Field, Input, Textarea, Select } from "@/components/admin/Field";
import { buildAdminHeaders } from "@/utils/adminHeaders";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const ENDPOINT = `${BASE}/api/tutorials`;

interface Tutorial {
  id: number; title: string; description: string; duration: string;
  level: string; tags: string[]; featured: boolean;
}

const empty: Omit<Tutorial, "id"> = {
  title: "", description: "", duration: "", level: "Beginner", tags: [], featured: false,
};

const levelOptions = [
  { value: "Beginner", label: "Beginner" },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Advanced", label: "Advanced" },
];

const levelColor: Record<string, string> = {
  Beginner: "bg-brand-green/10 text-brand-green border-brand-green/20",
  Intermediate: "bg-brand-yellow/20 text-amber-700 border-amber-200",
  Advanced: "bg-brand-coral/10 text-brand-coral border-brand-coral/20",
};

export function AdminTutorials() {
  const qc = useQueryClient();
  const [modal, setModal] = useState<{ open: boolean; item: Omit<Tutorial, "id"> & { id?: number } }>({ open: false, item: empty });

  const { data = [], isLoading } = useQuery<Tutorial[]>({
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

  return (
    <AdminLayout>
      <div className="px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-1">CMS</p>
            <h1 className="text-2xl font-bold text-foreground">Tutorials</h1>
          </div>
          <button
            onClick={() => setModal({ open: true, item: empty })}
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
          >
            <Plus className="w-4 h-4" /> Add tutorial
          </button>
        </div>

        {isLoading ? (
          <p className="text-sm text-foreground/40">Loading…</p>
        ) : (
          <div className="rounded-xl border border-border bg-secondary/60 divide-y divide-border/60 overflow-hidden">
            {data.length === 0 && (
              <p className="px-6 py-8 text-sm text-foreground/40 text-center">No tutorials yet.</p>
            )}
            {data.map((t) => (
              <div key={t.id} className="flex items-start justify-between gap-4 px-6 py-4">
                <div className="min-w-0 flex items-start gap-3">
                  <span className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded border mt-0.5 ${levelColor[t.level]}`}>{t.level}</span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      {t.featured && <Star className="w-3 h-3 text-amber-500 fill-amber-500 shrink-0" />}
                      <p className="text-sm font-semibold text-foreground truncate">{t.title}</p>
                    </div>
                    <p className="text-xs text-foreground/45">{t.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => setModal({ open: true, item: { ...t } })} className="p-1.5 rounded hover:bg-secondary transition-colors text-foreground/50 hover:text-foreground">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => { if (confirm("Delete this tutorial?")) del.mutate(t.id); }} className="p-1.5 rounded hover:bg-brand-coral/10 transition-colors text-foreground/50 hover:text-brand-coral">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <ItemModal
          title={item.id ? "Edit tutorial" : "New tutorial"}
          open={modal.open}
          onClose={() => setModal({ open: false, item: empty })}
        >
          <form onSubmit={(e) => { e.preventDefault(); save.mutate(item); }} className="space-y-5">
            <Field label="Title">
              <Input value={item.title} onChange={(e) => setItem({ title: e.target.value })} placeholder="Reading heart rate data with Arduino" required />
            </Field>
            <Field label="Description">
              <Textarea rows={3} value={item.description} onChange={(e) => setItem({ description: e.target.value })} placeholder="What will learners accomplish?" required />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Duration">
                <Input value={item.duration} onChange={(e) => setItem({ duration: e.target.value })} placeholder="12 min" required />
              </Field>
              <Field label="Level">
                <Select value={item.level} onChange={(e) => setItem({ level: e.target.value })} options={levelOptions} />
              </Field>
            </div>
            <Field label="Tags" hint="Comma-separated">
              <Input
                value={item.tags.join(", ")}
                onChange={(e) => setItem({ tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })}
                placeholder="Arduino, PPG, Serial"
              />
            </Field>
            <label className="flex items-center gap-2 text-sm text-foreground/70 cursor-pointer">
              <input type="checkbox" checked={item.featured} onChange={(e) => setItem({ featured: e.target.checked })} className="rounded" />
              Featured tutorial
            </label>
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

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import { AdminLayout } from "./AdminLayout";
import { ItemModal } from "@/components/admin/ItemModal";
import { Field, Input, Textarea } from "@/components/admin/Field";
import { buildAdminHeaders } from "@/utils/adminHeaders";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const ENDPOINT = `${BASE}/api/case-studies`;

interface Metric { label: string; value: string; }
interface CaseStudy {
  id: number; company: string; industry: string; headline: string;
  summary: string; tags: string[]; metrics: Metric[]; featured: boolean;
}

const empty: Omit<CaseStudy, "id"> = {
  company: "", industry: "", headline: "", summary: "",
  tags: [], metrics: [{ label: "", value: "" }, { label: "", value: "" }, { label: "", value: "" }],
  featured: false,
};

export function AdminCaseStudies() {
  const qc = useQueryClient();
  const [modal, setModal] = useState<{ open: boolean; item: Omit<CaseStudy, "id"> & { id?: number } }>({ open: false, item: empty });

  const { data = [], isLoading } = useQuery<CaseStudy[]>({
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
            <h1 className="text-2xl font-bold text-foreground">Case Studies</h1>
          </div>
          <button
            onClick={() => setModal({ open: true, item: empty })}
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
          >
            <Plus className="w-4 h-4" /> Add case study
          </button>
        </div>

        {isLoading ? (
          <p className="text-sm text-foreground/40">Loading…</p>
        ) : (
          <div className="rounded-xl border border-border bg-secondary/60 divide-y divide-border/60 overflow-hidden">
            {data.length === 0 && (
              <p className="px-6 py-8 text-sm text-foreground/40 text-center">No case studies yet. Add your first one.</p>
            )}
            {data.map((cs) => (
              <div key={cs.id} className="flex items-start justify-between gap-4 px-6 py-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    {cs.featured && <Star className="w-3 h-3 text-amber-500 fill-amber-500 shrink-0" />}
                    <p className="text-sm font-semibold text-foreground truncate">{cs.headline}</p>
                  </div>
                  <p className="text-xs text-foreground/45">{cs.company} · {cs.industry}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setModal({ open: true, item: { ...cs } })}
                    className="p-1.5 rounded hover:bg-secondary transition-colors text-foreground/50 hover:text-foreground"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => { if (confirm("Delete this case study?")) del.mutate(cs.id); }}
                    className="p-1.5 rounded hover:bg-brand-coral/10 transition-colors text-foreground/50 hover:text-brand-coral"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <ItemModal
          title={item.id ? "Edit case study" : "New case study"}
          open={modal.open}
          onClose={() => setModal({ open: false, item: empty })}
        >
          <form
            onSubmit={(e) => { e.preventDefault(); save.mutate(item); }}
            className="space-y-5"
          >
            <div className="grid grid-cols-2 gap-4">
              <Field label="Company">
                <Input value={item.company} onChange={(e) => setItem({ company: e.target.value })} placeholder="HeartBloom — HvA FDMCI" required />
              </Field>
              <Field label="Industry">
                <Input value={item.industry} onChange={(e) => setItem({ industry: e.target.value })} placeholder="Wearable Health Design" required />
              </Field>
            </div>
            <Field label="Headline">
              <Input value={item.headline} onChange={(e) => setItem({ headline: e.target.value })} placeholder="Turning heart rate into…" required />
            </Field>
            <Field label="Summary">
              <Textarea rows={4} value={item.summary} onChange={(e) => setItem({ summary: e.target.value })} placeholder="Describe the project…" required />
            </Field>
            <Field label="Tags" hint="Comma-separated">
              <Input
                value={item.tags.join(", ")}
                onChange={(e) => setItem({ tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })}
                placeholder="Biofeedback, PPG Sensor, p5.js"
              />
            </Field>
            <Field label="Metrics (3)">
              <div className="space-y-2">
                {item.metrics.map((m, i) => (
                  <div key={i} className="flex gap-2">
                    <Input className="flex-1" value={m.label} onChange={(e) => { const ms = [...item.metrics]; ms[i] = { ...ms[i], label: e.target.value }; setItem({ metrics: ms }); }} placeholder="Label" />
                    <Input className="w-24" value={m.value} onChange={(e) => { const ms = [...item.metrics]; ms[i] = { ...ms[i], value: e.target.value }; setItem({ metrics: ms }); }} placeholder="Value" />
                  </div>
                ))}
              </div>
            </Field>
            <label className="flex items-center gap-2 text-sm text-foreground/70 cursor-pointer">
              <input type="checkbox" checked={item.featured} onChange={(e) => setItem({ featured: e.target.checked })} className="rounded" />
              Featured (shown in the hero card)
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

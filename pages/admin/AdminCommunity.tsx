import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { AdminLayout } from "./AdminLayout";
import { ItemModal } from "@/components/admin/ItemModal";
import { Field, Input, Select } from "@/components/admin/Field";
import { buildAdminHeaders } from "@/utils/adminHeaders";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const EVENTS_ENDPOINT = `${BASE}/api/community/events`;
const STATS_ENDPOINT = `${BASE}/api/community/stats`;

interface CommunityEvent { id: number; title: string; type: string; date: string; }
interface CommunityStat  { id: number; label: string; value: string; }

const emptyEvent: Omit<CommunityEvent, "id"> = { title: "", type: "Workshop", date: "" };
const typeOptions = [
  { value: "Workshop", label: "Workshop" },
  { value: "Office Hours", label: "Office Hours" },
  { value: "Exhibition", label: "Exhibition" },
  { value: "Meetup", label: "Meetup" },
  { value: "Lecture", label: "Lecture" },
];

export function AdminCommunity() {
  const qc = useQueryClient();
  const [eventModal, setEventModal] = useState<{ open: boolean; item: Omit<CommunityEvent, "id"> & { id?: number } }>({ open: false, item: emptyEvent });
  const [editStat, setEditStat] = useState<CommunityStat | null>(null);

  const { data: events = [], isLoading: evLoading } = useQuery<CommunityEvent[]>({
    queryKey: [EVENTS_ENDPOINT],
    queryFn: () => fetch(EVENTS_ENDPOINT).then((r) => r.json()),
  });

  const { data: stats = [], isLoading: stLoading } = useQuery<CommunityStat[]>({
    queryKey: [STATS_ENDPOINT],
    queryFn: () => fetch(STATS_ENDPOINT).then((r) => r.json()),
  });

  const saveEvent = useMutation({
    mutationFn: async (item: typeof eventModal.item) => {
      const url = item.id ? `${EVENTS_ENDPOINT}/${item.id}` : EVENTS_ENDPOINT;
      const res = await fetch(url, { method: item.id ? "PUT" : "POST", headers: buildAdminHeaders(), body: JSON.stringify(item) });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: [EVENTS_ENDPOINT] }); setEventModal({ open: false, item: emptyEvent }); },
  });

  const delEvent = useMutation({
    mutationFn: (id: number) => fetch(`${EVENTS_ENDPOINT}/${id}`, { method: "DELETE", headers: buildAdminHeaders() }),
    onSuccess: () => qc.invalidateQueries({ queryKey: [EVENTS_ENDPOINT] }),
  });

  const saveStat = useMutation({
    mutationFn: async (stat: CommunityStat) => {
      const res = await fetch(`${STATS_ENDPOINT}/${stat.id}`, { method: "PUT", headers: buildAdminHeaders(), body: JSON.stringify({ label: stat.label, value: stat.value }) });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: [STATS_ENDPOINT] }); setEditStat(null); },
  });

  const ev = eventModal.item;
  const setEv = (patch: Partial<typeof ev>) => setEventModal((m) => ({ ...m, item: { ...m.item, ...patch } }));

  return (
    <AdminLayout>
      <div className="px-8 py-8 space-y-10">

        {/* Stats */}
        <section>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-1">CMS</p>
          <h1 className="text-2xl font-bold text-foreground mb-5">Community</h1>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">Stats</p>
          {stLoading ? <p className="text-sm text-foreground/40">Loading…</p> : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {stats.map((s) => (
                <div key={s.id} className="bg-secondary/60 border border-border rounded-xl p-4">
                  {editStat?.id === s.id ? (
                    <div className="space-y-2">
                      <input className="w-full text-xl font-bold bg-transparent border-b border-border focus:outline-none" value={editStat.value} onChange={(e) => setEditStat({ ...editStat, value: e.target.value })} />
                      <input className="w-full text-[10px] uppercase tracking-widest bg-transparent border-b border-border focus:outline-none" value={editStat.label} onChange={(e) => setEditStat({ ...editStat, label: e.target.value })} />
                      <div className="flex gap-2 pt-1">
                        <button onClick={() => saveStat.mutate(editStat)} className="text-xs font-semibold px-2 py-1 rounded bg-foreground text-background">Save</button>
                        <button onClick={() => setEditStat(null)} className="text-xs px-2 py-1 rounded border border-border">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div className="cursor-pointer group" onClick={() => setEditStat(s)}>
                      <p className="text-2xl font-bold text-foreground">{s.value}</p>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">{s.label}</p>
                      <p className="text-[10px] text-foreground/30 group-hover:text-foreground/50 mt-1 transition-colors">Click to edit</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Events */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">Upcoming Events</p>
            <button
              onClick={() => setEventModal({ open: true, item: emptyEvent })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> Add event
            </button>
          </div>
          {evLoading ? <p className="text-sm text-foreground/40">Loading…</p> : (
            <div className="rounded-xl border border-border bg-secondary/60 divide-y divide-border/60 overflow-hidden">
              {events.length === 0 && <p className="px-6 py-5 text-sm text-foreground/40">No events yet.</p>}
              {events.map((e) => (
                <div key={e.id} className="flex items-center justify-between gap-4 px-6 py-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-14 shrink-0 text-center rounded-lg bg-background border border-border py-2">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/40">{e.date.split(" ")[0]}</p>
                      <p className="text-lg font-bold text-foreground">{e.date.split(" ")[1]?.replace(",", "")}</p>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">{e.type}</p>
                      <p className="text-sm font-semibold text-foreground truncate">{e.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => setEventModal({ open: true, item: { ...e } })} className="p-1.5 rounded hover:bg-secondary transition-colors text-foreground/50 hover:text-foreground">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => { if (confirm("Delete this event?")) delEvent.mutate(e.id); }} className="p-1.5 rounded hover:bg-brand-coral/10 transition-colors text-foreground/50 hover:text-brand-coral">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <ItemModal
          title={ev.id ? "Edit event" : "New event"}
          open={eventModal.open}
          onClose={() => setEventModal({ open: false, item: emptyEvent })}
        >
          <form onSubmit={(e) => { e.preventDefault(); saveEvent.mutate(ev); }} className="space-y-5">
            <Field label="Title">
              <Input value={ev.title} onChange={(e) => setEv({ title: e.target.value })} placeholder="Live workshop: Building your first biosensor visualisation" required />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Type">
                <Select value={ev.type} onChange={(e) => setEv({ type: e.target.value })} options={typeOptions} />
              </Field>
              <Field label="Date" hint='Format: "May 22, 2026"'>
                <Input value={ev.date} onChange={(e) => setEv({ date: e.target.value })} placeholder="May 22, 2026" required />
              </Field>
            </div>
            <div className="flex justify-end gap-3 pt-2 border-t border-border">
              <button type="button" onClick={() => setEventModal({ open: false, item: emptyEvent })} className="text-sm px-4 py-2 rounded border border-border hover:bg-secondary/60 transition-colors">Cancel</button>
              <button type="submit" disabled={saveEvent.isPending} className="text-sm font-semibold px-4 py-2 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors disabled:opacity-50">
                {saveEvent.isPending ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </ItemModal>

      </div>
    </AdminLayout>
  );
}

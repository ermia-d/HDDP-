import { useState, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Upload, File, Tag, X, ChevronDown, ChevronRight, Pencil, Database } from "lucide-react";
import { AdminLayout } from "./AdminLayout";
import { Field, Input, Textarea } from "@/components/admin/Field";
import { adminFetch, SessionExpiredError } from "@/utils/adminHeaders";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const DATASETS_EP = `${BASE}/api/datasets`;
const CATS_EP = `${BASE}/api/datasets/categories`;

interface DatasetCategory { id: number; name: string; slug: string; }
interface DatasetFileRecord { id: number; datasetId: number; name: string; label: string; fileSize: string; mimeType: string; }
interface DatasetRecord {
  id: number; name: string; description: string; category: string;
  tags: string[]; badge: string | null; source: string; format: string;
  license: string; records: string; files: DatasetFileRecord[];
}

const EMPTY_DS = {
  name: "", description: "", category: "", tags: [] as string[],
  badge: "", source: "Internal", format: "Mixed",
  license: "HvA Research License", records: "",
};


// ── Category pill ──────────────────────────────────────────────────────────────
function CategoryBadge({ name, onDelete }: { name: string; onDelete: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-secondary border border-border text-foreground/70">
      {name}
      <button onClick={onDelete} className="text-foreground/30 hover:text-brand-coral transition-colors ml-0.5">
        <X className="w-3 h-3" />
      </button>
    </span>
  );
}

// ── Tag input ──────────────────────────────────────────────────────────────────
function TagInput({ tags, onChange }: { tags: string[]; onChange: (t: string[]) => void }) {
  const [val, setVal] = useState("");
  function add() {
    const t = val.trim();
    if (t && !tags.includes(t)) onChange([...tags, t]);
    setVal("");
  }
  return (
    <div className="flex flex-wrap gap-1.5 items-center min-h-[36px] px-3 py-2 rounded border border-border bg-background">
      {tags.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-secondary border border-border text-foreground/60">
          {t}<button onClick={() => onChange(tags.filter((x) => x !== t))} className="text-foreground/30 hover:text-brand-coral"><X className="w-2.5 h-2.5" /></button>
        </span>
      ))}
      <input
        className="flex-1 min-w-[120px] bg-transparent text-sm text-foreground outline-none placeholder:text-foreground/30"
        placeholder="Type and press Enter…"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }}
        onBlur={add}
      />
    </div>
  );
}

// ── File uploader for a dataset ────────────────────────────────────────────────
function FileUploader({ datasetId, files, onRefresh }: { datasetId: number; files: DatasetFileRecord[]; onRefresh: () => void }) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(fileList: FileList) {
    if (!fileList.length) return;
    setUploading(true); setError("");
    const form = new FormData();
    for (const f of Array.from(fileList)) form.append("files", f);
    try {
      const res = await adminFetch(`${BASE}/api/admin/datasets/${datasetId}/files`, {
        method: "POST",
        body: form,
      });
      if (!res.ok) throw new Error(await res.text());
      onRefresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function deleteFile(fileId: number) {
    setError("");
    try {
      const res = await adminFetch(`${BASE}/api/admin/datasets/${datasetId}/files/${fileId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(await res.text());
      onRefresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    }
  }

  return (
    <div className="space-y-3">
      {/* File list */}
      {files.length > 0 && (
        <div className="space-y-1">
          {files.map((f) => (
            <div key={f.id} className="flex items-center gap-3 px-3 py-2 rounded-lg border border-border bg-background/60">
              <File className="w-3.5 h-3.5 text-foreground/30 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{f.label}</p>
                <p className="text-xs text-foreground/40">{f.fileSize} · {f.mimeType}</p>
              </div>
              <a href={`${DATASETS_EP}/files/${f.id}`} download={f.label}
                className="p-1.5 rounded hover:bg-secondary/60 text-foreground/30 hover:text-foreground transition-colors" title="Download">
                <Upload className="w-3.5 h-3.5 rotate-180" />
              </a>
              <button onClick={() => deleteFile(f.id)}
                className="p-1.5 rounded hover:bg-secondary/60 text-foreground/30 hover:text-brand-coral transition-colors">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Drop zone */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition-colors ${dragging ? "border-brand-blue bg-brand-blue/5" : "border-border hover:border-foreground/30"}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
        onClick={() => inputRef.current?.click()}
      >
        <input ref={inputRef} type="file" multiple className="hidden"
          onChange={(e) => e.target.files && handleFiles(e.target.files)} />
        {uploading ? (
          <p className="text-sm text-foreground/50">Uploading…</p>
        ) : (
          <>
            <Upload className="w-5 h-5 text-foreground/25 mx-auto mb-1.5" />
            <p className="text-sm text-foreground/50">Drop files here or <span className="text-brand-blue font-medium">browse</span></p>
            <p className="text-xs text-foreground/30 mt-1">CSV, JSON, TXT — up to 50 MB each</p>
          </>
        )}
      </div>
      {error && <p className="text-xs text-brand-coral">{error}</p>}
    </div>
  );
}

// ── Dataset form ───────────────────────────────────────────────────────────────
function DatasetForm({
  initial, categories, onSave, onCancel,
}: {
  initial: typeof EMPTY_DS & { id?: number };
  categories: DatasetCategory[];
  onSave: (data: typeof EMPTY_DS & { id?: number }) => Promise<void>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState(initial);
  const [newCat, setNewCat] = useState("");
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  function set<K extends keyof typeof EMPTY_DS>(k: K, v: (typeof EMPTY_DS)[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) { setErr("Name is required"); return; }
    if (!form.category.trim()) { setErr("Category is required"); return; }
    setSaving(true); setErr("");
    try { await onSave(form); }
    catch (e) { setErr(e instanceof Error ? e.message : "Save failed"); }
    finally { setSaving(false); }
  }

  const allCats = [...new Set([...categories.map((c) => c.name), newCat].filter(Boolean))];

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Dataset name *">
        <Input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Polar HR Dec 2025" />
      </Field>

      <Field label="Description">
        <Textarea value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Short description…" rows={2} />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Category *">
          <div className="space-y-1.5">
            <select
              className="w-full h-9 px-3 text-sm border border-border rounded bg-background text-foreground"
              value={allCats.includes(form.category) ? form.category : "__new__"}
              onChange={(e) => { if (e.target.value !== "__new__") set("category", e.target.value); }}
            >
              <option value="" disabled>Select…</option>
              {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
              <option value="__new__">+ Create new…</option>
            </select>
            {(!allCats.includes(form.category) || form.category === "__new__") && (
              <Input
                placeholder="New category name"
                value={newCat}
                onChange={(e) => { setNewCat(e.target.value); set("category", e.target.value); }}
              />
            )}
          </div>
        </Field>

        <Field label="Badge (optional)">
          <select
            className="w-full h-9 px-3 text-sm border border-border rounded bg-background text-foreground"
            value={form.badge}
            onChange={(e) => set("badge", e.target.value)}
          >
            <option value="">None</option>
            <option value="Live">Live</option>
            <option value="New">New</option>
            <option value="Featured">Featured</option>
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Source">
          <Input value={form.source} onChange={(e) => set("source", e.target.value)} placeholder="e.g. Polar AccessLink" />
        </Field>
        <Field label="Format">
          <Input value={form.format} onChange={(e) => set("format", e.target.value)} placeholder="e.g. JSON, CSV" />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Records">
          <Input value={form.records} onChange={(e) => set("records", e.target.value)} placeholder="e.g. 11 sessions" />
        </Field>
        <Field label="License">
          <Input value={form.license} onChange={(e) => set("license", e.target.value)} placeholder="e.g. CC BY 4.0" />
        </Field>
      </div>

      <Field label="Tags">
        <TagInput tags={form.tags} onChange={(t) => set("tags", t)} />
      </Field>

      {err && <p className="text-xs text-brand-coral">{err}</p>}

      <div className="flex gap-2 justify-end pt-1">
        <button type="button" onClick={onCancel}
          className="px-4 py-2 text-sm rounded border border-border text-foreground/60 hover:text-foreground hover:bg-secondary/60 transition-colors">
          Cancel
        </button>
        <button type="submit" disabled={saving}
          className="px-4 py-2 text-sm rounded bg-foreground text-background font-medium hover:bg-foreground/85 disabled:opacity-50 transition-colors">
          {saving ? "Saving…" : form.id ? "Save changes" : "Create dataset"}
        </button>
      </div>
    </form>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────────
export function AdminDatasets() {
  const qc = useQueryClient();
  const [expanded, setExpanded] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<(typeof EMPTY_DS & { id?: number }) | null>(null);
  const [newCatName, setNewCatName] = useState("");
  const [addingCat, setAddingCat] = useState(false);
  const [catError, setCatError] = useState("");
  const [authError, setAuthError] = useState("");

  const { data: categories = [] } = useQuery<DatasetCategory[]>({
    queryKey: [CATS_EP],
    queryFn: () => fetch(CATS_EP).then((r) => r.json()),
  });

  const { data: datasets = [] } = useQuery<DatasetRecord[]>({
    queryKey: [DATASETS_EP],
    queryFn: () => fetch(DATASETS_EP).then((r) => r.json()),
  });

  const invalidate = () => { qc.invalidateQueries({ queryKey: [DATASETS_EP] }); };
  const invalidateCats = () => { qc.invalidateQueries({ queryKey: [CATS_EP] }); };

  const saveDs = useMutation({
    mutationFn: async (data: typeof EMPTY_DS & { id?: number }) => {
      const { id, ...body } = data;
      const url = id ? `${BASE}/api/admin/datasets/${id}` : `${BASE}/api/admin/datasets`;
      const res = await adminFetch(url, {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
    onSuccess: (row) => {
      invalidate();
      setShowForm(false);
      setEditItem(null);
      setExpanded(row.id);
    },
  });

  const deleteDs = useMutation({
    mutationFn: async (id: number) => {
      const res = await adminFetch(`${BASE}/api/admin/datasets/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(await res.text());
    },
    onSuccess: () => { invalidate(); setExpanded(null); },
    onError: (e) => {
      if (e instanceof SessionExpiredError) setAuthError(e.message);
    },
  });

  async function addCategory() {
    const name = newCatName.trim();
    if (!name) return;
    setCatError("");
    const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
    try {
      const res = await adminFetch(`${BASE}/api/admin/datasets/categories`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, slug }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setCatError(d.error || "Failed to create category"); return;
      }
    } catch (e) {
      if (e instanceof SessionExpiredError) { setAuthError(e.message); return; }
      setCatError(e instanceof Error ? e.message : "Failed to create category"); return;
    }
    setNewCatName(""); setAddingCat(false);
    invalidateCats();
  }

  const deleteCat = useMutation({
    mutationFn: async (id: number) => {
      const res = await adminFetch(`${BASE}/api/admin/datasets/categories/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(await res.text());
    },
    onSuccess: () => invalidateCats(),
    onError: (e) => {
      if (e instanceof SessionExpiredError) setAuthError(e.message);
    },
  });

  function openCreate() { setEditItem({ ...EMPTY_DS }); setShowForm(true); }
  function openEdit(ds: DatasetRecord) {
    setEditItem({ id: ds.id, name: ds.name, description: ds.description, category: ds.category, tags: ds.tags, badge: ds.badge ?? "", source: ds.source, format: ds.format, license: ds.license, records: ds.records });
    setShowForm(true);
  }

  return (
    <AdminLayout>
      <div className="p-8 max-w-4xl mx-auto">

        {/* Auth error banner */}
        {authError && (
          <div className="mb-6 flex items-center gap-3 rounded-lg border border-brand-coral/30 bg-brand-coral/8 px-4 py-3 text-sm text-brand-coral">
            <span className="flex-1">{authError}</span>
            <button onClick={() => setAuthError("")} className="text-brand-coral/60 hover:text-brand-coral transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-xl font-bold text-foreground">Datasets</h1>
            <p className="text-sm text-foreground/45 mt-0.5">Upload and manage dataset files that appear on the public page.</p>
          </div>
          <button onClick={openCreate}
            className="flex items-center gap-1.5 px-4 py-2 rounded bg-foreground text-background text-sm font-semibold hover:bg-foreground/85 transition-colors">
            <Plus className="w-4 h-4" /> New dataset
          </button>
        </div>

        {/* Categories */}
        <div className="mb-8 rounded-xl border border-border bg-secondary/30 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-foreground/40" />
              <h2 className="text-sm font-semibold text-foreground">Custom categories</h2>
            </div>
            {!addingCat && (
              <button onClick={() => setAddingCat(true)}
                className="flex items-center gap-1 text-xs font-medium text-foreground/50 hover:text-foreground transition-colors">
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            )}
          </div>

          {categories.length === 0 && !addingCat && (
            <p className="text-xs text-foreground/35">No custom categories yet — create one to organise your datasets.</p>
          )}

          <div className="flex flex-wrap gap-2 items-center">
            {categories.map((c) => (
              <CategoryBadge key={c.id} name={c.name} onDelete={() => deleteCat.mutate(c.id)} />
            ))}

            {addingCat && (
              <div className="flex items-center gap-1.5">
                <input
                  autoFocus
                  className="h-8 px-3 text-sm border border-border rounded bg-background text-foreground placeholder:text-foreground/30 outline-none focus:border-brand-blue/50 w-40"
                  placeholder="Category name"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") addCategory(); if (e.key === "Escape") { setAddingCat(false); setNewCatName(""); } }}
                />
                <button onClick={addCategory}
                  className="px-3 h-8 rounded bg-foreground text-background text-xs font-semibold hover:bg-foreground/85 transition-colors">Save</button>
                <button onClick={() => { setAddingCat(false); setNewCatName(""); setCatError(""); }}
                  className="px-2 h-8 rounded border border-border text-xs text-foreground/50 hover:text-foreground transition-colors">Cancel</button>
              </div>
            )}
          </div>
          {catError && <p className="text-xs text-brand-coral mt-2">{catError}</p>}
          <p className="text-xs text-foreground/30 mt-3">These categories appear as filter buttons on the public Datasets page alongside the built-in HRV and Sleep filters.</p>
        </div>

        {/* Create / Edit form */}
        {showForm && editItem && (
          <div className="mb-6 rounded-xl border border-brand-blue/20 bg-background p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-foreground mb-4">{editItem.id ? "Edit dataset" : "New dataset"}</h2>
            <DatasetForm
              initial={editItem}
              categories={categories}
              onSave={(data) => saveDs.mutateAsync(data)}
              onCancel={() => { setShowForm(false); setEditItem(null); }}
            />
          </div>
        )}

        {/* Dataset list */}
        {datasets.length === 0 && !showForm ? (
          <div className="text-center py-16 rounded-xl border border-dashed border-border text-foreground/30">
            <Database className="w-8 h-8 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No datasets yet — click <span className="font-semibold">New dataset</span> to create one.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {datasets.map((ds) => {
              const open = expanded === ds.id;
              return (
                <div key={ds.id} className="rounded-xl border border-border bg-secondary/30 overflow-hidden">
                  {/* Row header */}
                  <div className="flex items-center gap-4 px-5 py-4">
                    <button onClick={() => setExpanded(open ? null : ds.id)}
                      className="flex items-center gap-2 flex-1 min-w-0 text-left">
                      {open ? <ChevronDown className="w-4 h-4 text-foreground/40 shrink-0" /> : <ChevronRight className="w-4 h-4 text-foreground/40 shrink-0" />}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold text-foreground">{ds.name}</span>
                          {ds.badge && (
                            <span className="text-[10px] font-semibold uppercase tracking-widest px-1.5 py-0.5 rounded border bg-brand-blue/10 text-brand-blue border-brand-blue/20">{ds.badge}</span>
                          )}
                          <span className="text-[10px] font-semibold uppercase tracking-widest px-1.5 py-0.5 rounded bg-background border border-border text-foreground/40">{ds.category}</span>
                          <span className="text-xs text-foreground/35">{ds.files.length} file{ds.files.length !== 1 ? "s" : ""}</span>
                        </div>
                        {ds.description && (
                          <p className="text-xs text-foreground/45 mt-0.5 truncate">{ds.description}</p>
                        )}
                      </div>
                    </button>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button onClick={() => openEdit(ds)}
                        className="p-1.5 rounded hover:bg-secondary/60 text-foreground/30 hover:text-foreground transition-colors">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => { if (confirm(`Delete "${ds.name}" and all its files?`)) deleteDs.mutate(ds.id); }}
                        className="p-1.5 rounded hover:bg-secondary/60 text-foreground/30 hover:text-brand-coral transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Expanded: files */}
                  {open && (
                    <div className="border-t border-border/60 px-5 py-4">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">Files</p>
                      <FileUploader
                        datasetId={ds.id}
                        files={ds.files}
                        onRefresh={invalidate}
                      />
                      {ds.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border/60">
                          {ds.tags.map((t) => (
                            <span key={t} className="text-[10px] font-medium px-2 py-0.5 rounded bg-background/70 border border-border/60 text-foreground/35">{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

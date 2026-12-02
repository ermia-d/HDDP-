import { useState, useMemo, useRef, useCallback, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Heart, Moon, Activity, Database,
  BarChart2, X, Upload, Trash2,
  ChevronRight, CheckCircle2, AlertCircle, Download, Loader2
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import Papa from "papaparse";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  ScatterChart, Scatter,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid,
  ReferenceLine
} from "recharts";

// ─── Real Polar sleep data imports ───────────────────────────────────────────

import sleep1 from "../data/sleep/sleep_data_1.json";
import sleep2 from "../data/sleep/sleep_data_2.json";
import sleep3 from "../data/sleep/sleep_data_3.json";
import sleep4 from "../data/sleep/sleep_data_4.json";
import sleep5 from "../data/sleep/sleep_data_5.json";
import sleep6 from "../data/sleep/sleep_data_6.json";
import sleep7 from "../data/sleep/sleep_data_7.json";
import sleep8 from "../data/sleep/sleep_data_8.json";
import sleep9 from "../data/sleep/sleep_data_9.json";
import sleep10 from "../data/sleep/sleep_data_10.json";
import sleep11 from "../data/sleep/sleep_data_11.json";

// ─── Types ────────────────────────────────────────────────────────────────────

interface PolarSleepData {
  date: string;
  sleep_start_time: string;
  sleep_end_time: string;
  sleep_score: number;
  continuity: number;
  continuity_class?: number;
  sleep_cycles: number;
  light_sleep: number;
  deep_sleep: number;
  rem_sleep: number;
  total_interruption_duration: number;
  sleep_charge: number;
  sleep_rating: number;
  group_duration_score: number;
  group_solidity_score: number;
  group_regeneration_score: number;
  hypnogram: Record<string, number>;
}

interface PolarHRSample { heart_rate: number; sample_time: string; }
interface PolarHRData {
  date: string;
  heart_rate_samples: PolarHRSample[];
}

interface DataFile {
  id: string;
  name: string;
  label: string;
  size: string;
  polarSleepData?: PolarSleepData;
  polarHRUrl?: string;
  heartbeatUrl?: string;
  dbFileUrl?: string;
}

interface Dataset {
  id: number;
  name: string;
  desc: string;
  category: string;
  icon: React.ElementType;
  source: string;
  sourceUrl: string;
  size: string;
  format: string;
  license: string;
  records: string;
  downloadUrl: string;
  tags: string[];
  updated: string;
  badge?: string;
  files: DataFile[];
}

interface UploadedData {
  fileName: string;
  rows: number;
  columns: string[];
  data: Record<string, string | number>[];
  uploadedAt: string;
}

// ─── Colours ──────────────────────────────────────────────────────────────────

const PALETTE = ["#3D6BE5","#E05B52","#47B85C","#D97706","#8B5CF6","#0D9488","#F97316","#EC4899"];

// ─── Download helper ──────────────────────────────────────────────────────────

function downloadJSON(data: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
}

// ─── Sleep helpers ────────────────────────────────────────────────────────────

const STAGE_LABEL: Record<number, string> = { 0: "Wake", 1: "REM", 3: "Light", 4: "Deep" };
const STAGE_Y: Record<number, number> = { 0: 4, 1: 3, 3: 2, 4: 1 };
const STAGE_COLOR: Record<number, string> = { 0: "#D97706", 1: "#8B5CF6", 3: "#3D6BE5", 4: "#0D9488" };

function fmtDur(seconds: number): string {
  const h = Math.floor(seconds / 3600), m = Math.floor((seconds % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function fmtTime(iso: string): string {
  try { return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }
  catch { return iso; }
}

function buildHypnogram(hypnogram: Record<string, number>, startTime: string) {
  const startLocal = startTime.slice(11, 16);
  const [sh, sm] = startLocal.split(":").map(Number);
  const startMins = sh * 60 + sm;
  return Object.entries(hypnogram).map(([t, stage]) => {
    const [h, m] = t.split(":").map(Number);
    let mins = h * 60 + m;
    if (mins < startMins - 90) mins += 1440;
    return { t, mins, stage, y: STAGE_Y[stage] ?? 2, label: STAGE_LABEL[stage] ?? "?" };
  }).sort((a, b) => a.mins - b.mins);
}

// ─── Shared sub-components ────────────────────────────────────────────────────

function ScoreRing({ score }: { score: number }) {
  const color = score >= 80 ? "#47B85C" : score >= 60 ? "#D97706" : "#E05B52";
  return (
    <div className="flex flex-col items-center justify-center w-20 h-20 rounded-full border-4 shrink-0" style={{ borderColor: color }}>
      <span className="text-2xl font-bold text-foreground leading-none">{score}</span>
      <span className="text-[9px] font-semibold uppercase tracking-widest text-foreground/40">score</span>
    </div>
  );
}

function StatCard({ label, value, sub, color }: { label: string; value: string; sub?: string; color?: string }) {
  return (
    <div className="flex-1 min-w-0 rounded-xl border border-border bg-secondary/30 p-3">
      <div className="flex items-center gap-1.5 mb-1">
        {color && <div className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} />}
        <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 truncate">{label}</p>
      </div>
      <p className="text-lg font-bold text-foreground leading-tight">{value}</p>
      {sub && <p className="text-xs text-foreground/40 mt-0.5">{sub}</p>}
    </div>
  );
}

function VizShell({
  onClose, downloadHref, downloadLabel, onDownloadClick, headerLeft,
}: {
  onClose: () => void;
  downloadHref?: string;
  downloadLabel?: string;
  onDownloadClick?: () => void;
  headerLeft: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-border shrink-0">
      <div className="min-w-0 flex-1">{headerLeft}</div>
      <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
        {downloadHref ? (
          <a href={downloadHref} download={downloadLabel}
            className="p-2 rounded hover:bg-secondary/60 transition-colors text-foreground/40 hover:text-foreground" title="Download">
            <Download className="w-3.5 h-3.5" />
          </a>
        ) : onDownloadClick ? (
          <button onClick={onDownloadClick}
            className="p-2 rounded hover:bg-secondary/60 transition-colors text-foreground/40 hover:text-foreground" title="Download">
            <Download className="w-3.5 h-3.5" />
          </button>
        ) : null}
        <button onClick={onClose} className="p-2 rounded hover:bg-secondary/60 transition-colors text-foreground/50 hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ─── Polar Sleep Visualization ────────────────────────────────────────────────

function PolarSleepViz({ data, file, onClose }: { data: PolarSleepData; file: DataFile; onClose: () => void }) {
  const hyp = useMemo(() => buildHypnogram(data.hypnogram, data.sleep_start_time), [data]);
  const totalSleep = data.light_sleep + data.deep_sleep + data.rem_sleep;
  const pct = (s: number) => totalSleep > 0 ? Math.round((s / totalSleep) * 100) : 0;
  const scoreColor = data.sleep_score >= 80 ? "#47B85C" : data.sleep_score >= 60 ? "#D97706" : "#E05B52";

  const stageTick = ({ x, y, payload }: { x: number; y: number; payload: { value: number } }) => {
    const label = { 1: "Deep", 2: "Light", 3: "REM", 4: "Wake" }[payload.value] ?? "";
    const col = Object.entries(STAGE_Y).find(([, v]) => v === payload.value);
    const stageCode = col ? Number(col[0]) : 0;
    return <text x={x} y={y} dy={4} textAnchor="end" fill={STAGE_COLOR[stageCode] ?? "#888"} fontSize={10} fontWeight={600}>{label}</text>;
  };

  const HypTooltip = ({ active, payload }: { active?: boolean; payload?: { payload: typeof hyp[0] }[] }) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
      <div className="bg-background border border-border rounded-lg px-3 py-2 text-xs shadow-lg">
        <p className="font-semibold text-foreground">{STAGE_LABEL[d.stage] ?? "?"}</p>
        <p className="text-foreground/50">{d.t}</p>
      </div>
    );
  };

  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-background border-l border-border shadow-2xl flex flex-col">
      <VizShell onClose={onClose} onDownloadClick={() => downloadJSON(data, file.label)} headerLeft={
        <div className="flex items-start gap-4">
          <ScoreRing score={data.sleep_score} />
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-0.5">Polar Sleep · {data.date}</p>
            <h2 className="text-base font-bold text-foreground truncate">{file.name}</h2>
            <p className="text-xs text-foreground/40 mt-0.5">{fmtTime(data.sleep_start_time)} → {fmtTime(data.sleep_end_time)} · {data.sleep_cycles} cycles</p>
            <div className="flex gap-2 mt-2 flex-wrap">
              {[["Duration", `${data.group_duration_score.toFixed(0)}%`], ["Solidity", `${data.group_solidity_score.toFixed(0)}%`], ["Regeneration", `${data.group_regeneration_score.toFixed(0)}%`]].map(([k, v]) => (
                <span key={k} className="text-[10px] px-2 py-0.5 rounded bg-secondary/60 border border-border text-foreground/50">
                  {k} <span className="font-semibold text-foreground">{v}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      } />

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">Sleep Stages</p>
          <div className="flex gap-2">
            <StatCard label="Deep" value={fmtDur(data.deep_sleep)} sub={`${pct(data.deep_sleep)}% of sleep`} color={STAGE_COLOR[4]} />
            <StatCard label="Light" value={fmtDur(data.light_sleep)} sub={`${pct(data.light_sleep)}% of sleep`} color={STAGE_COLOR[3]} />
            <StatCard label="REM" value={fmtDur(data.rem_sleep)} sub={`${pct(data.rem_sleep)}% of sleep`} color={STAGE_COLOR[1]} />
            <StatCard label="Awake" value={fmtDur(data.total_interruption_duration)} sub="interruptions" color={STAGE_COLOR[0]} />
          </div>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-2">Stage Distribution</p>
          <div className="flex h-5 rounded-full overflow-hidden gap-0.5">
            {[{ s: data.deep_sleep, code: 4 }, { s: data.light_sleep, code: 3 }, { s: data.rem_sleep, code: 1 }, { s: data.total_interruption_duration, code: 0 }].map(({ s, code }) => (
              <div key={code} style={{ flex: s, background: STAGE_COLOR[code] }} title={`${STAGE_LABEL[code]}: ${fmtDur(s)}`} />
            ))}
          </div>
          <div className="flex gap-3 mt-2 flex-wrap">
            {[4, 3, 1, 0].map((code) => (
              <span key={code} className="flex items-center gap-1 text-[10px] text-foreground/50">
                <span className="w-2 h-2 rounded-full" style={{ background: STAGE_COLOR[code] }} />
                {STAGE_LABEL[code]}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground mb-0.5">Hypnogram</p>
          <p className="text-xs text-foreground/40 mb-4">Sleep stage transitions across the night</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={hyp} margin={{ top: 8, right: 8, bottom: 4, left: 48 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="t" tick={{ fontSize: 10 }} interval={Math.floor(hyp.length / 6)} tickLine={false} />
              <YAxis domain={[1, 4]} ticks={[1, 2, 3, 4]} tick={stageTick as any} tickLine={false} width={44} />
              <Tooltip content={<HypTooltip />} />
              <Line type="stepAfter" dataKey="y" stroke={scoreColor} dot={false} strokeWidth={2} activeDot={{ r: 4 }} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">Session Details</p>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {[
              ["Sleep Score", <span key="s" className="font-bold" style={{ color: scoreColor }}>{data.sleep_score} / 100</span>],
              ["Sleep Cycles", `${data.sleep_cycles}`],
              ["Continuity", `${data.continuity} (class ${data.continuity_class ?? "-"})`],
              ["Sleep Charge", `${data.sleep_charge} / 5`],
              ["Sleep Rating", data.sleep_rating > 0 ? `${data.sleep_rating} / 5` : "Not rated"],
              ["Total Sleep", fmtDur(totalSleep)],
              ["Start", fmtTime(data.sleep_start_time)],
              ["End", fmtTime(data.sleep_end_time)],
            ].map(([k, v]) => (
              <div key={String(k)} className="flex items-center justify-between px-3 py-2 rounded-lg bg-secondary/30 border border-border">
                <span className="text-foreground/50 text-xs">{k}</span>
                <span className="text-foreground font-semibold text-xs">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Polar Heart Rate Visualization ──────────────────────────────────────────

const MAX_HR_POINTS = 300;

function PolarHRViz({ url, file, onClose }: { url: string; file: DataFile; onClose: () => void }) {
  const [chartData, setChartData] = useState<{ t: string; hr: number }[] | null>(null);
  const [rawData, setRawData] = useState<PolarHRData | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true); setFetchError(null);
    fetch(url)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then((d: PolarHRData) => {
        setRawData(d);
        const samples = d.heart_rate_samples;
        const deduped: PolarHRSample[] = [];
        for (const s of samples) {
          if (!deduped.length || s.heart_rate !== deduped[deduped.length - 1].heart_rate ||
              s.sample_time.slice(3, 5) === "00" || s.sample_time.slice(3, 5) === "30") {
            deduped.push(s);
          }
        }
        const step = Math.max(1, Math.ceil(deduped.length / MAX_HR_POINTS));
        setChartData(deduped.filter((_, i) => i % step === 0).map((s) => ({
          t: s.sample_time.slice(0, 5),
          hr: s.heart_rate,
        })));
        setLoading(false);
      })
      .catch((e) => { setFetchError(e.message); setLoading(false); });
  }, [url]);

  const stats = useMemo(() => {
    if (!chartData) return null;
    const hrs = chartData.map((s) => s.hr);
    const min = Math.min(...hrs), max = Math.max(...hrs);
    const avg = Math.round(hrs.reduce((a, b) => a + b, 0) / hrs.length);
    const sorted = [...hrs].sort((a, b) => a - b);
    const n10 = Math.max(1, Math.ceil(sorted.length * 0.1));
    const resting = Math.round(sorted.slice(0, n10).reduce((a, b) => a + b, 0) / n10);
    return { min, max, avg, resting };
  }, [chartData]);

  const HRTooltip = ({ active, payload }: { active?: boolean; payload?: { payload: { t: string; hr: number } }[] }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-background border border-border rounded-lg px-3 py-2 text-xs shadow-lg">
        <p className="font-bold text-foreground">{payload[0].payload.hr} <span className="font-normal text-foreground/40">bpm</span></p>
        <p className="text-foreground/50">{payload[0].payload.t}</p>
      </div>
    );
  };

  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-background border-l border-border shadow-2xl flex flex-col">
      <VizShell onClose={onClose} downloadHref={url} downloadLabel={file.label} headerLeft={
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-0.5">Polar Heart Rate · {rawData?.date ?? "…"}</p>
          <h2 className="text-base font-bold text-foreground truncate">{file.name}</h2>
          <p className="text-xs text-foreground/40 mt-0.5">{file.label} · {file.size}</p>
        </div>
      } />

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-foreground/30" />
            <p className="text-sm text-foreground/40">Loading heart rate data…</p>
          </div>
        )}
        {fetchError && (
          <div className="flex items-center gap-2 text-[#E05B52] py-12 justify-center">
            <AlertCircle className="w-5 h-5" /> <p className="text-sm">{fetchError}</p>
          </div>
        )}
        {!loading && !fetchError && stats && chartData && (
          <>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">Summary</p>
              <div className="flex gap-2">
                <StatCard label="Avg HR" value={`${stats.avg}`} sub="bpm average" color="#E05B52" />
                <StatCard label="Min HR" value={`${stats.min}`} sub="bpm lowest" color="#3D6BE5" />
                <StatCard label="Max HR" value={`${stats.max}`} sub="bpm peak" color="#D97706" />
                <StatCard label="Resting" value={`${stats.resting}`} sub="bpm est. rest" color="#47B85C" />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground mb-0.5">Heart Rate Timeline</p>
              <p className="text-xs text-foreground/40 mb-4">
                {rawData && rawData.heart_rate_samples.length > 1000 ? "Per-second sampling" : "5-minute sampling"} · showing {chartData.length} points
              </p>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={chartData} margin={{ top: 8, right: 8, bottom: 4, left: 0 }}>
                  <defs>
                    <linearGradient id="hrGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E05B52" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#E05B52" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="t" tick={{ fontSize: 10 }} interval={Math.floor(chartData.length / 7)} tickLine={false} />
                  <YAxis tick={{ fontSize: 10 }} width={36} domain={["auto", "auto"]} />
                  <Tooltip content={<HRTooltip />} />
                  <ReferenceLine y={stats.avg} stroke="#E05B52" strokeDasharray="4 2" strokeOpacity={0.5} />
                  <Area type="monotone" dataKey="hr" stroke="#E05B52" fill="url(#hrGrad)" strokeWidth={1.5} dot={false} activeDot={{ r: 4 }} isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
              <p className="text-[10px] text-foreground/30 mt-2 text-center">Dashed line = average ({stats.avg} bpm)</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-2">HR Zone Distribution</p>
              {(() => {
                const zones = [
                  { label: "Rest (<60)", color: "#3D6BE5", count: chartData.filter(d => d.hr < 60).length },
                  { label: "Light (60–79)", color: "#47B85C", count: chartData.filter(d => d.hr >= 60 && d.hr < 80).length },
                  { label: "Moderate (80–99)", color: "#D97706", count: chartData.filter(d => d.hr >= 80 && d.hr < 100).length },
                  { label: "Active (100+)", color: "#E05B52", count: chartData.filter(d => d.hr >= 100).length },
                ];
                const total = chartData.length;
                return (
                  <>
                    <div className="flex h-5 rounded-full overflow-hidden gap-0.5">
                      {zones.map(z => z.count > 0 && (
                        <div key={z.label} style={{ flex: z.count, background: z.color }} title={z.label} />
                      ))}
                    </div>
                    <div className="flex gap-3 mt-2 flex-wrap">
                      {zones.map(z => (
                        <span key={z.label} className="flex items-center gap-1 text-[10px] text-foreground/50">
                          <span className="w-2 h-2 rounded-full" style={{ background: z.color }} />
                          {z.label} <span className="font-semibold text-foreground/70">({Math.round(z.count / total * 100)}%)</span>
                        </span>
                      ))}
                    </div>
                  </>
                );
              })()}
            </div>
            <div className="rounded-xl border border-border bg-secondary/30 px-4 py-3 flex items-center justify-between text-xs">
              <span className="text-foreground/50">Total samples in file</span>
              <span className="font-bold text-foreground">{rawData?.heart_rate_samples.length.toLocaleString() ?? "—"}</span>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}

// ─── HRV R-R Interval Visualization ──────────────────────────────────────────

function computeHRVMetrics(rr: number[]) {
  if (rr.length < 2) return null;
  const mean = rr.reduce((a, b) => a + b, 0) / rr.length;
  const sdnn = Math.sqrt(rr.reduce((a, b) => a + (b - mean) ** 2, 0) / rr.length);
  const diffs = rr.slice(1).map((v, i) => v - rr[i]);
  const rmssd = Math.sqrt(diffs.reduce((a, b) => a + b * b, 0) / diffs.length);
  const nn50 = diffs.filter(d => Math.abs(d) > 50).length;
  const pnn50 = (nn50 / diffs.length) * 100;
  return {
    count: rr.length,
    meanRR: Math.round(mean),
    meanHR: Math.round(60000 / mean),
    sdnn: Math.round(sdnn),
    rmssd: Math.round(rmssd),
    pnn50: Math.round(pnn50 * 10) / 10,
    minRR: Math.min(...rr),
    maxRR: Math.max(...rr),
  };
}

const MAX_RR_CHART = 350;
const MAX_POINCARE = 300;

function HRVRRViz({ url, file, onClose }: { url: string; file: DataFile; onClose: () => void }) {
  const [rr, setRR] = useState<number[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true); setFetchError(null);
    fetch(url)
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.text(); })
      .then(text => {
        // comma-separated ms values; filter physiologically plausible range (200–2500 ms)
        const vals = text.split(",").map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n) && n > 200 && n < 2500);
        setRR(vals); setLoading(false);
      })
      .catch(e => { setFetchError(e.message); setLoading(false); });
  }, [url]);

  const metrics = useMemo(() => rr ? computeHRVMetrics(rr) : null, [rr]);

  const tachogram = useMemo(() => {
    if (!rr) return [];
    const step = Math.max(1, Math.ceil(rr.length / MAX_RR_CHART));
    return rr.filter((_, i) => i % step === 0).map((v, i) => ({
      beat: i * step + 1, rr: v, hr: Math.round(60000 / v),
    }));
  }, [rr]);

  const poincare = useMemo(() => {
    if (!rr || rr.length < 2) return [];
    const step = Math.max(1, Math.ceil((rr.length - 1) / MAX_POINCARE));
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i < rr.length - 1; i += step) pts.push({ x: rr[i], y: rr[i + 1] });
    return pts;
  }, [rr]);

  const rrColor = "#8B5CF6";

  const TachoTooltip = ({ active, payload }: { active?: boolean; payload?: { payload: { beat: number; rr: number; hr: number } }[] }) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
      <div className="bg-background border border-border rounded-lg px-3 py-2 text-xs shadow-lg">
        <p className="font-bold text-foreground">{d.rr} <span className="text-foreground/40 font-normal">ms</span></p>
        <p className="text-foreground/50">{d.hr} bpm · beat #{d.beat}</p>
      </div>
    );
  };

  const PoinTooltip = ({ active, payload }: { active?: boolean; payload?: { payload: { x: number; y: number } }[] }) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
      <div className="bg-background border border-border rounded-lg px-3 py-2 text-xs shadow-lg">
        <p className="font-bold text-foreground">RR<sub>n</sub> {d.x} ms</p>
        <p className="text-foreground/50">RR<sub>n+1</sub> {d.y} ms</p>
      </div>
    );
  };

  // RMSSD interpretation
  const stressLevel = metrics
    ? metrics.rmssd > 50 ? { label: "Low stress", color: "#47B85C", desc: "Good parasympathetic tone" }
      : metrics.rmssd > 30 ? { label: "Moderate", color: "#D97706", desc: "Mild autonomic imbalance" }
      : { label: "High stress", color: "#E05B52", desc: "Reduced HRV — elevated stress" }
    : null;

  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-background border-l border-border shadow-2xl flex flex-col">
      <VizShell onClose={onClose} downloadHref={url} downloadLabel={file.label} headerLeft={
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-0.5">HRV · R-R Intervals · Sep 18, 2016</p>
          <h2 className="text-base font-bold text-foreground truncate">{file.name}</h2>
          <p className="text-xs text-foreground/40 mt-0.5">{file.label} · {file.size}</p>
        </div>
      } />

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-foreground/30" />
            <p className="text-sm text-foreground/40">Loading R-R intervals…</p>
          </div>
        )}
        {fetchError && (
          <div className="flex items-center gap-2 text-[#E05B52] py-12 justify-center">
            <AlertCircle className="w-5 h-5" /> <p className="text-sm">{fetchError}</p>
          </div>
        )}
        {!loading && !fetchError && metrics && (
          <>
            {/* Stress badge */}
            {stressLevel && (
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl border" style={{ borderColor: stressLevel.color + "40", background: stressLevel.color + "10" }}>
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: stressLevel.color }} />
                <div>
                  <p className="text-sm font-bold text-foreground">{stressLevel.label}</p>
                  <p className="text-xs text-foreground/50">{stressLevel.desc} · RMSSD = {metrics.rmssd} ms</p>
                </div>
              </div>
            )}

            {/* Metrics */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-3">HRV Metrics</p>
              <div className="grid grid-cols-3 gap-2">
                <StatCard label="Mean HR" value={`${metrics.meanHR}`} sub="bpm" color="#E05B52" />
                <StatCard label="Mean RR" value={`${metrics.meanRR}`} sub="ms" color={rrColor} />
                <StatCard label="SDNN" value={`${metrics.sdnn}`} sub="ms — long-term HRV" color="#3D6BE5" />
                <StatCard label="RMSSD" value={`${metrics.rmssd}`} sub="ms — short-term HRV" color="#47B85C" />
                <StatCard label="pNN50" value={`${metrics.pnn50}%`} sub="beats differing >50ms" color="#D97706" />
                <StatCard label="Beats" value={metrics.count.toLocaleString()} sub={`${metrics.minRR}–${metrics.maxRR} ms range`} color="#8B5CF6" />
              </div>
            </div>

            {/* Tachogram */}
            <div>
              <p className="text-sm font-semibold text-foreground mb-0.5">R-R Tachogram</p>
              <p className="text-xs text-foreground/40 mb-4">Beat-to-beat interval (ms) over time</p>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={tachogram} margin={{ top: 8, right: 8, bottom: 4, left: 0 }}>
                  <defs>
                    <linearGradient id="rrGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={rrColor} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={rrColor} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="beat" tick={{ fontSize: 10 }} tickFormatter={v => `#${v}`} interval={Math.floor(tachogram.length / 6)} tickLine={false} />
                  <YAxis tick={{ fontSize: 10 }} width={44} unit="ms" domain={["auto", "auto"]} />
                  <Tooltip content={<TachoTooltip />} />
                  <ReferenceLine y={metrics.meanRR} stroke={rrColor} strokeDasharray="4 2" strokeOpacity={0.5} />
                  <Area type="monotone" dataKey="rr" stroke={rrColor} fill="url(#rrGrad)" strokeWidth={1.5} dot={false} activeDot={{ r: 4 }} isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
              <p className="text-[10px] text-foreground/30 mt-2 text-center">Dashed line = mean RR ({metrics.meanRR} ms)</p>
            </div>

            {/* Poincaré */}
            <div>
              <p className="text-sm font-semibold text-foreground mb-0.5">Poincaré Plot</p>
              <p className="text-xs text-foreground/40 mb-4">
                Each point = consecutive pair (RR<sub>n</sub>, RR<sub>n+1</sub>) · diagonal spread = higher HRV
              </p>
              <ResponsiveContainer width="100%" height={260}>
                <ScatterChart margin={{ top: 8, right: 8, bottom: 20, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis type="number" dataKey="x" name="RR_n" tick={{ fontSize: 10 }} unit="ms" domain={["auto", "auto"]}
                    label={{ value: "RR_n (ms)", position: "insideBottom", offset: -14, fontSize: 10, fill: "var(--foreground)", opacity: 0.35 }} />
                  <YAxis type="number" dataKey="y" name="RR_n+1" tick={{ fontSize: 10 }} unit="ms" width={52}
                    label={{ value: "RR_n+1 (ms)", angle: -90, position: "insideLeft", offset: 12, fontSize: 10, fill: "var(--foreground)", opacity: 0.35 }} />
                  <Tooltip content={<PoinTooltip />} cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter data={poincare} fill={rrColor} fillOpacity={0.55} r={3} />
                </ScatterChart>
              </ResponsiveContainer>
              <p className="text-[10px] text-foreground/30 mt-1 text-center">
                SD1 ≈ {Math.round(metrics.rmssd / Math.SQRT2)} ms (short-term) · SD2 ≈ {Math.round(Math.sqrt(Math.max(0, 2 * metrics.sdnn ** 2 - 0.5 * metrics.rmssd ** 2)))} ms (long-term)
              </p>
            </div>

            {/* SDNN guide */}
            <div className="rounded-xl border border-border bg-secondary/20 p-4 space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">Reference ranges</p>
              <div className="grid grid-cols-3 gap-2 text-xs text-center">
                {[["SDNN > 100 ms", "Healthy", "#47B85C"], ["SDNN 50–100 ms", "Moderate", "#D97706"], ["SDNN < 50 ms", "Poor", "#E05B52"]].map(([k, v, c]) => (
                  <div key={k} className="rounded-lg border px-2 py-2" style={{ borderColor: c + "30", background: c + "0d" }}>
                    <p className="font-bold" style={{ color: c }}>{v}</p>
                    <p className="text-foreground/40 text-[10px] mt-0.5">{k}</p>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-foreground/30 pt-1">
                This session: SDNN = {metrics.sdnn} ms · {metrics.sdnn > 100 ? "Healthy range" : metrics.sdnn > 50 ? "Moderate range" : "Low HRV"}.
                RMSSD = {metrics.rmssd} ms reflects short-term parasympathetic activity.
              </p>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}

// ─── Dataset definitions ──────────────────────────────────────────────────────

const HR_BASE = `${import.meta.env.BASE_URL}data/heartrate/`;
const HB_BASE = `${import.meta.env.BASE_URL}data/heartbeat/`;

const datasets: Dataset[] = [
  {
    id: 10,
    name: "HRV R-R Intervals — Sep 2016",
    desc: "Raw beat-to-beat (R-R) interval data in milliseconds, recorded across 12 sessions on a single day. Includes resting, active, and transition phases across morning and afternoon blocks.",
    category: "HRV",
    icon: Activity,
    source: "Internal Recording",
    sourceUrl: "#",
    size: "~19 KB",
    format: "TXT (comma-separated ms)",
    license: "HvA Research License",
    records: "12 sessions · 1 subject · Sep 18, 2016",
    downloadUrl: "#",
    tags: ["RR intervals", "RMSSD", "SDNN", "Poincaré", "HRV", "beat-to-beat"],
    updated: "Sep 18, 2016",
    badge: "Live",
    files: [
      { id: "hb-1",  name: "Session 1 — 10:24",  label: "data201609181024_1782206801959.txt", size: "900 B",   heartbeatUrl: `${HB_BASE}data201609181024_1782206801959.txt` },
      { id: "hb-2",  name: "Session 2 — 10:30",  label: "data201609181030_1782206801960.txt", size: "1.3 KB",  heartbeatUrl: `${HB_BASE}data201609181030_1782206801960.txt` },
      { id: "hb-3",  name: "Session 3 — 10:36",  label: "data201609181036_1782206801961.txt", size: "1.6 KB",  heartbeatUrl: `${HB_BASE}data201609181036_1782206801961.txt` },
      { id: "hb-4",  name: "Session 4 — 11:30",  label: "data201609181130_1782206801961.txt", size: "1.4 KB",  heartbeatUrl: `${HB_BASE}data201609181130_1782206801961.txt` },
      { id: "hb-5",  name: "Session 5 — 11:34",  label: "data201609181134_1782206801961.txt", size: "2.5 KB",  heartbeatUrl: `${HB_BASE}data201609181134_1782206801961.txt` },
      { id: "hb-6",  name: "Session 6 — 11:43",  label: "data201609181143_1782206801962.txt", size: "1.3 KB",  heartbeatUrl: `${HB_BASE}data201609181143_1782206801962.txt` },
      { id: "hb-7",  name: "Session 7 — 14:06",  label: "data201609181406_1782206801962.txt", size: "1.8 KB",  heartbeatUrl: `${HB_BASE}data201609181406_1782206801962.txt` },
      { id: "hb-8",  name: "Session 8 — 14:13",  label: "data201609181413_1782206801963.txt", size: "1.4 KB",  heartbeatUrl: `${HB_BASE}data201609181413_1782206801963.txt` },
      { id: "hb-9",  name: "Session 9 — 14:19",  label: "data201609181419_1782206801963.txt", size: "1.2 KB",  heartbeatUrl: `${HB_BASE}data201609181419_1782206801963.txt` },
      { id: "hb-10", name: "Session 10 — 15:16", label: "data201609181516_1782206801963.txt", size: "1.9 KB",  heartbeatUrl: `${HB_BASE}data201609181516_1782206801963.txt` },
      { id: "hb-11", name: "Session 11 — 15:22", label: "data201609181522_1782206801964.txt", size: "1.2 KB",  heartbeatUrl: `${HB_BASE}data201609181522_1782206801964.txt` },
      { id: "hb-12", name: "Session 12 — 15:27", label: "data201609181527_1782206801964.txt", size: "2.5 KB",  heartbeatUrl: `${HB_BASE}data201609181527_1782206801964.txt` },
    ],
  },
  {
    id: 9,
    name: "Polar Heart Rate — Dec 2025",
    desc: "Full-day heart rate recordings from a Polar wearable across 11 days. Captures sleep, resting, and active periods with per-5-minute sampling (per-second during high-activity bursts).",
    category: "HRV",
    icon: Heart,
    source: "Polar AccessLink API",
    sourceUrl: "https://www.polaraccesslink.com",
    size: "~2.5 MB",
    format: "JSON",
    license: "HvA Research License",
    records: "11 days · 1 subject",
    downloadUrl: "#",
    tags: ["heart rate", "wearable", "Polar", "sleep", "activity"],
    updated: "Dec 11, 2025",
    badge: "Live",
    files: [
      { id: "hr-1",  name: "Day 1 — 2025-12-01",  label: "heartrate_data_1.json",  size: "227 KB", polarHRUrl: `${HR_BASE}heartrate_data_1.json` },
      { id: "hr-2",  name: "Day 2 — 2025-12-02",  label: "heartrate_data_2.json",  size: "204 KB", polarHRUrl: `${HR_BASE}heartrate_data_2.json` },
      { id: "hr-3",  name: "Day 3 — 2025-12-03",  label: "heartrate_data_3.json",  size: "110 KB", polarHRUrl: `${HR_BASE}heartrate_data_3.json` },
      { id: "hr-4",  name: "Day 4 — 2025-12-04",  label: "heartrate_data_4.json",  size: "176 KB", polarHRUrl: `${HR_BASE}heartrate_data_4.json` },
      { id: "hr-5",  name: "Day 5 — 2025-12-05",  label: "heartrate_data_5.json",  size: "25 KB",  polarHRUrl: `${HR_BASE}heartrate_data_5.json` },
      { id: "hr-6",  name: "Day 6 — 2025-12-06",  label: "heartrate_data_6.json",  size: "214 KB", polarHRUrl: `${HR_BASE}heartrate_data_6.json` },
      { id: "hr-7",  name: "Day 7 — 2025-12-07",  label: "heartrate_data_7.json",  size: "180 KB", polarHRUrl: `${HR_BASE}heartrate_data_7.json` },
      { id: "hr-8",  name: "Day 8 — 2025-12-08",  label: "heartrate_data_8.json",  size: "422 KB", polarHRUrl: `${HR_BASE}heartrate_data_8.json` },
      { id: "hr-9",  name: "Day 9 — 2025-12-09",  label: "heartrate_data_9.json",  size: "311 KB", polarHRUrl: `${HR_BASE}heartrate_data_9.json` },
      { id: "hr-10", name: "Day 10 — 2025-12-10", label: "heartrate_data_10.json", size: "208 KB", polarHRUrl: `${HR_BASE}heartrate_data_10.json` },
      { id: "hr-11", name: "Day 11 — 2025-12-11", label: "heartrate_data_11.json", size: "455 KB", polarHRUrl: `${HR_BASE}heartrate_data_11.json` },
    ],
  },
  {
    id: 2,
    name: "Polar Sleep Data — Dec 2025",
    desc: "Nightly sleep recordings from a Polar wearable device across 11 consecutive nights. Includes hypnogram, sleep stage durations, sleep score, continuity, and recovery metrics.",
    category: "Sleep",
    icon: Moon,
    source: "Polar AccessLink API",
    sourceUrl: "https://www.polaraccesslink.com",
    size: "~40 KB",
    format: "JSON",
    license: "HvA Research License",
    records: "11 nights · 1 subject",
    downloadUrl: "#",
    tags: ["sleep stages", "hypnogram", "HRV", "wearable", "Polar"],
    updated: "Dec 11, 2025",
    badge: "Live",
    files: [
      { id: "slp-1",  name: "Night 1 — 2025-12-01",  label: "sleep_data_1.json",  size: "4 KB", polarSleepData: sleep1 as PolarSleepData },
      { id: "slp-2",  name: "Night 2 — 2025-12-02",  label: "sleep_data_2.json",  size: "3 KB", polarSleepData: sleep2 as PolarSleepData },
      { id: "slp-3",  name: "Night 3 — 2025-12-03",  label: "sleep_data_3.json",  size: "4 KB", polarSleepData: sleep3 as PolarSleepData },
      { id: "slp-4",  name: "Night 4 — 2025-12-04",  label: "sleep_data_4.json",  size: "3 KB", polarSleepData: sleep4 as PolarSleepData },
      { id: "slp-5",  name: "Night 5 — 2025-12-05",  label: "sleep_data_5.json",  size: "4 KB", polarSleepData: sleep5 as PolarSleepData },
      { id: "slp-6",  name: "Night 6 — 2025-12-06",  label: "sleep_data_6.json",  size: "4 KB", polarSleepData: sleep6 as PolarSleepData },
      { id: "slp-7",  name: "Night 7 — 2025-12-07",  label: "sleep_data_7.json",  size: "4 KB", polarSleepData: sleep7 as PolarSleepData },
      { id: "slp-8",  name: "Night 8 — 2025-12-08",  label: "sleep_data_8.json",  size: "3 KB", polarSleepData: sleep8 as PolarSleepData },
      { id: "slp-9",  name: "Night 9 — 2025-12-09",  label: "sleep_data_9.json",  size: "3 KB", polarSleepData: sleep9 as PolarSleepData },
      { id: "slp-10", name: "Night 10 — 2025-12-10", label: "sleep_data_10.json", size: "5 KB", polarSleepData: sleep10 as PolarSleepData },
      { id: "slp-11", name: "Night 11 — 2025-12-11", label: "sleep_data_11.json", size: "4 KB", polarSleepData: sleep11 as PolarSleepData },
    ],
  },
];

// ─── localStorage helpers ─────────────────────────────────────────────────────

const STORAGE_KEY = (id: string) => `hddp_upload_${id}`;
function saveUpload(fileId: string, data: UploadedData) { try { localStorage.setItem(STORAGE_KEY(fileId), JSON.stringify(data)); } catch { /* full */ } }
function loadUpload(fileId: string): UploadedData | null { try { const r = localStorage.getItem(STORAGE_KEY(fileId)); return r ? JSON.parse(r) : null; } catch { return null; } }
function clearUpload(fileId: string) { localStorage.removeItem(STORAGE_KEY(fileId)); }

// ─── CSV / JSON parsing ───────────────────────────────────────────────────────

const MAX_ROWS = 500;

function normaliseRows(rawRows: Record<string, unknown>[], fileName: string, onDone: (r: UploadedData | null, e?: string) => void) {
  if (!rawRows.length) { onDone(null, "The file appears to be empty."); return; }
  const columns = Object.keys(rawRows[0]);
  if (!columns.length) { onDone(null, "Could not detect column headers."); return; }
  const totalRows = rawRows.length;
  const step = totalRows > MAX_ROWS ? Math.ceil(totalRows / MAX_ROWS) : 1;
  const sampled = rawRows.filter((_, i) => i % step === 0).slice(0, MAX_ROWS);
  const typed = sampled.map((row) => {
    const out: Record<string, string | number> = {};
    for (const col of columns) { const v = row[col]; if (typeof v === "number") { out[col] = v; continue; } const s = String(v ?? ""); const n = Number(s); out[col] = s !== "" && !isNaN(n) ? n : s; }
    return out;
  });
  onDone({ fileName, rows: totalRows, columns, data: typed, uploadedAt: new Date().toISOString() });
}

function parseFile(file: File, onDone: (r: UploadedData | null, e?: string) => void) {
  if (file.name.endsWith(".json")) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string);
        let rows: Record<string, unknown>[] = [];
        if (Array.isArray(parsed)) { rows = parsed as Record<string, unknown>[]; }
        else if (typeof parsed === "object" && parsed !== null) {
          const arr = Object.values(parsed as Record<string, unknown>).find((v) => Array.isArray(v) && (v as unknown[]).length > 0);
          rows = arr ? (arr as Record<string, unknown>[]) : [parsed as Record<string, unknown>];
        } else { onDone(null, "Unsupported JSON structure."); return; }
        if (rows.length && typeof rows[0] !== "object") rows = (rows as unknown[]).map((v, i) => ({ index: i, value: v })) as Record<string, unknown>[];
        normaliseRows(rows, file.name, onDone);
      } catch { onDone(null, "Invalid JSON — could not parse the file."); }
    };
    reader.onerror = () => onDone(null, "Failed to read the file.");
    reader.readAsText(file); return;
  }
  Papa.parse<Record<string, string>>(file, {
    header: true, skipEmptyLines: true, dynamicTyping: false,
    complete(results) { normaliseRows(results.data as Record<string, unknown>[], file.name, onDone); },
    error(err) { onDone(null, err.message); },
  });
}

// ─── Smart column analysis ────────────────────────────────────────────────────

function analyseColumns(columns: string[], data: Record<string, string | number>[]) {
  const numericCols: string[] = [], labelCols: string[] = [];
  for (const col of columns) {
    const vals = data.map((r) => r[col]);
    if (vals.filter((v) => typeof v === "number").length / vals.length >= 0.8) numericCols.push(col);
    else labelCols.push(col);
  }
  const xCol = labelCols[0] ?? columns[0];
  return { xCol, yCols: numericCols.filter((c) => c !== xCol) };
}
function chunk<T>(arr: T[], n: number): T[][] { const out: T[][] = []; for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n)); return out; }

// ─── Real-data chart panel ────────────────────────────────────────────────────

function RealDataViz({ uploaded, file, onClose, onClear }: { uploaded: UploadedData; file: DataFile; onClose: () => void; onClear: () => void }) {
  const { xCol, yCols } = useMemo(() => analyseColumns(uploaded.columns, uploaded.data), [uploaded]);
  const chartGroups = chunk(yCols, 4);
  const isSampled = uploaded.rows > MAX_ROWS;
  const firstX = uploaded.data[0]?.[xCol];
  const useBar = typeof firstX === "string" && uploaded.data.length <= 60;

  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-background border-l border-border shadow-2xl flex flex-col">
      <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-border shrink-0">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#47B85C] shrink-0" />
            <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">Live data · {uploaded.fileName}</p>
          </div>
          <h2 className="text-base font-bold text-foreground truncate">{file.name}</h2>
          <p className="text-xs text-foreground/40 mt-0.5">{uploaded.columns.length} columns · {isSampled ? `${MAX_ROWS} of ${uploaded.rows.toLocaleString()} rows` : `${uploaded.rows} rows`}</p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
          <button onClick={() => downloadJSON(uploaded.data, file.label.replace(/\.[^.]+$/, ".json"))}
            className="p-2 rounded hover:bg-secondary/60 transition-colors text-foreground/40 hover:text-foreground" title="Download data">
            <Download className="w-3.5 h-3.5" />
          </button>
          <button onClick={onClear} className="p-2 rounded hover:bg-secondary/60 transition-colors text-foreground/40 hover:text-[#E05B52]" title="Remove">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button onClick={onClose} className="p-2 rounded hover:bg-secondary/60 transition-colors text-foreground/50 hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="px-6 py-3 border-b border-border/60 bg-secondary/20 shrink-0">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-2">Detected columns</p>
        <div className="flex flex-wrap gap-1.5">
          {uploaded.columns.map((col, i) => {
            const isY = yCols.includes(col), isX = col === xCol;
            return (
              <span key={col} className={`text-[10px] px-2 py-0.5 rounded font-medium border ${isX ? "bg-brand-yellow/15 border-brand-yellow/30 text-foreground/70" : isY ? "border-transparent text-white" : "bg-secondary border-border text-foreground/40"}`}
                style={isY ? { background: PALETTE[i % PALETTE.length] + "cc" } : {}}>
                {isX ? `𝑥 ${col}` : isY ? `𝑦 ${col}` : col}
              </span>
            );
          })}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-10">
        {yCols.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-3">
            <AlertCircle className="w-8 h-8 text-foreground/20" />
            <p className="text-sm text-foreground/40">No numeric columns detected for charting.</p>
          </div>
        ) : chartGroups.map((group, gi) => (
          <div key={gi}>
            {chartGroups.length > 1 && <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/30 mb-3">Signals {gi * 4 + 1}–{gi * 4 + group.length}</p>}
            <ResponsiveContainer width="100%" height={220}>
              {useBar ? (
                <BarChart data={uploaded.data} margin={{ top: 4, right: 8, bottom: 4, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey={xCol} tick={{ fontSize: 10 }} interval="preserveStartEnd" />
                  <YAxis tick={{ fontSize: 10 }} width={40} />
                  <Tooltip contentStyle={{ fontSize: 12 }} />
                  {group.length > 1 && <Legend wrapperStyle={{ fontSize: 11 }} />}
                  {group.map((col, ci) => <Bar key={col} dataKey={col} fill={PALETTE[ci % PALETTE.length]} radius={[2, 2, 0, 0]} />)}
                </BarChart>
              ) : (
                <LineChart data={uploaded.data} margin={{ top: 4, right: 8, bottom: 4, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey={xCol} tick={{ fontSize: 10 }} interval="preserveStartEnd" />
                  <YAxis tick={{ fontSize: 10 }} width={40} />
                  <Tooltip contentStyle={{ fontSize: 12 }} />
                  {group.length > 1 && <Legend wrapperStyle={{ fontSize: 11 }} />}
                  {group.map((col, ci) => (
                    <Line key={col} type="monotone" dataKey={col} stroke={PALETTE[ci % PALETTE.length]} dot={false} strokeWidth={1.5} activeDot={{ r: 4 }} />
                  ))}
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        ))}
        {isSampled && <p className="text-[10px] text-foreground/30 text-center">Showing every {Math.ceil(uploaded.rows / MAX_ROWS)}th row ({MAX_ROWS} of {uploaded.rows.toLocaleString()} rows).</p>}
      </div>
    </motion.div>
  );
}

// ─── Upload prompt panel ──────────────────────────────────────────────────────

function UploadPromptViz({ file, onClose, onUploaded }: { file: DataFile; onClose: () => void; onUploaded: (d: UploadedData) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback((f: File) => {
    if (![".csv", ".tsv", ".txt", ".json"].some((ext) => f.name.endsWith(ext))) { setError("Please upload a CSV, TSV, or JSON file."); return; }
    setParsing(true); setError(null);
    parseFile(f, (result, err) => {
      setParsing(false);
      if (err || !result) { setError(err ?? "Failed to parse file."); return; }
      saveUpload(file.id, result); onUploaded(result);
    });
  }, [file.id, onUploaded]);

  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-background border-l border-border shadow-2xl flex flex-col">
      <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-border shrink-0">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-1">Visualise · Upload data</p>
          <h2 className="text-base font-bold text-foreground truncate">{file.name}</h2>
          <p className="text-xs text-foreground/40 mt-0.5">{file.label}</p>
        </div>
        <button onClick={onClose} className="shrink-0 p-2 rounded hover:bg-secondary/60 transition-colors text-foreground/50 hover:text-foreground mt-0.5">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-8 gap-6">
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
          onClick={() => inputRef.current?.click()}
          className={`w-full max-w-md border-2 border-dashed rounded-xl p-10 flex flex-col items-center gap-4 cursor-pointer transition-all ${dragging ? "border-[#3D6BE5] bg-[#3D6BE5]/5" : "border-border hover:border-foreground/30 hover:bg-secondary/30"}`}>
          <input ref={inputRef} type="file" accept=".csv,.tsv,.txt,.json" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
          {parsing ? (
            <><div className="w-10 h-10 rounded-full border-2 border-[#3D6BE5] border-t-transparent animate-spin" /><p className="text-sm font-semibold text-foreground">Parsing file…</p></>
          ) : (
            <>
              <div className="w-12 h-12 rounded-xl bg-secondary/60 border border-border flex items-center justify-center">
                <Upload className="w-5 h-5 text-foreground/50" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-foreground mb-1">Drop your file here</p>
                <p className="text-xs text-foreground/40">or click to browse · CSV, TSV, JSON supported</p>
              </div>
            </>
          )}
        </div>
        {error && <div className="flex items-center gap-2 text-[#E05B52] text-sm"><AlertCircle className="w-4 h-4 shrink-0" />{error}</div>}
        <div className="w-full max-w-md bg-secondary/30 rounded-xl border border-border p-4 space-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35">What happens</p>
          <ul className="text-xs text-foreground/50 space-y-1.5">
            <li className="flex items-start gap-2"><span className="text-[#3D6BE5] mt-0.5">•</span>Your file is read locally — never leaves your browser</li>
            <li className="flex items-start gap-2"><span className="text-[#3D6BE5] mt-0.5">•</span>CSV, TSV, and JSON supported (arrays of objects for JSON)</li>
            <li className="flex items-start gap-2"><span className="text-[#3D6BE5] mt-0.5">•</span>Numeric columns are auto-detected and plotted as interactive charts</li>
            <li className="flex items-start gap-2"><span className="text-[#3D6BE5] mt-0.5">•</span>Up to {MAX_ROWS} rows shown (downsampled if larger)</li>
            <li className="flex items-start gap-2"><span className="text-[#3D6BE5] mt-0.5">•</span>Data saved in your browser across refreshes</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

// ─── DB File Visualization (fetches file from API, then renders RealDataViz) ──

function DbFileViz({ file, onClose }: { file: DataFile; onClose: () => void }) {
  const [state, setState] = useState<{ status: "loading" | "error" | "done"; data?: UploadedData; error?: string }>({ status: "loading" });

  useEffect(() => {
    if (!file.dbFileUrl) return;
    fetch(file.dbFileUrl)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.blob(); })
      .then((blob) => {
        const f = new File([blob], file.label, { type: blob.type || "application/octet-stream" });
        parseFile(f, (result, err) => {
          if (err || !result) { setState({ status: "error", error: err ?? "Parse failed" }); return; }
          setState({ status: "done", data: result });
        });
      })
      .catch((e) => setState({ status: "error", error: e.message }));
  }, [file.dbFileUrl, file.label]);

  if (state.status === "loading") {
    return (
      <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-background border-l border-border shadow-2xl flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-foreground/30" />
        <p className="text-sm text-foreground/40">Fetching {file.label}…</p>
        <button onClick={onClose} className="absolute top-5 right-5 p-2 rounded hover:bg-secondary/60 transition-colors text-foreground/50 hover:text-foreground"><X className="w-4 h-4" /></button>
      </motion.div>
    );
  }
  if (state.status === "error") {
    return (
      <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-background border-l border-border shadow-2xl flex flex-col items-center justify-center gap-3">
        <AlertCircle className="w-8 h-8 text-brand-coral" />
        <p className="text-sm text-foreground/60">{state.error}</p>
        <button onClick={onClose} className="text-xs text-foreground/40 hover:text-foreground underline">Close</button>
      </motion.div>
    );
  }
  return <RealDataViz uploaded={state.data!} file={file} onClose={onClose} onClear={onClose} />;
}

// ─── Main page ────────────────────────────────────────────────────────────────

const BASE_URL = import.meta.env.BASE_URL.replace(/\/$/, "");

interface ApiDatasetFile { id: number; name: string; label: string; fileSize: string; mimeType: string; }
interface ApiDataset {
  id: number; name: string; description: string; category: string; tags: string[];
  badge: string | null; source: string; format: string; license: string; records: string;
  updatedAt: string; files: ApiDatasetFile[];
}

function apiToDataset(ds: ApiDataset): Dataset {
  return {
    id: -(ds.id),
    name: ds.name,
    desc: ds.description,
    category: ds.category,
    icon: Database,
    source: ds.source,
    sourceUrl: "#",
    size: ds.files.length > 0 ? `${ds.files.length} file${ds.files.length !== 1 ? "s" : ""}` : "—",
    format: ds.format,
    license: ds.license,
    records: ds.records,
    downloadUrl: "#",
    tags: ds.tags,
    updated: new Date(ds.updatedAt).toLocaleDateString(),
    badge: ds.badge ?? undefined,
    files: ds.files.map((f) => ({
      id: `db-${f.id}`,
      name: f.name,
      label: f.label,
      size: f.fileSize,
      dbFileUrl: `${BASE_URL}/api/datasets/files/${f.id}`,
    })),
  };
}

export default function Datasets() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [vizFile, setVizFile] = useState<DataFile | null>(null);
  const [dbDatasets, setDbDatasets] = useState<Dataset[]>([]);
  const [dbCategories, setDbCategories] = useState<string[]>([]);

  useEffect(() => {
    fetch(`${BASE_URL}/api/datasets`)
      .then((r) => r.json())
      .then((data: ApiDataset[]) => setDbDatasets(data.map(apiToDataset)))
      .catch(() => {});
    fetch(`${BASE_URL}/api/datasets/categories`)
      .then((r) => r.json())
      .then((cats: { name: string }[]) => setDbCategories(cats.map((c) => c.name)))
      .catch(() => {});
  }, []);

  const allDatasets = useMemo(() => [...datasets, ...dbDatasets], [dbDatasets]);
  const allCategories = useMemo(() => {
    const base = ["All", "HRV", "Sleep"];
    const extra = dbCategories.filter((c) => !base.includes(c));
    return [...base, ...extra];
  }, [dbCategories]);

  const [uploadCache, setUploadCache] = useState<Record<string, UploadedData>>(() => {
    const cache: Record<string, UploadedData> = {};
    for (const ds of datasets) for (const f of ds.files) { const d = loadUpload(f.id); if (d) cache[f.id] = d; }
    return cache;
  });

  const handleUploaded = (fileId: string, data: UploadedData) => setUploadCache((prev) => ({ ...prev, [fileId]: data }));
  const handleClear = (fileId: string) => {
    clearUpload(fileId);
    setUploadCache((prev) => { const n = { ...prev }; delete n[fileId]; return n; });
    setVizFile(null);
  };

  const filtered = allDatasets.filter((d) => {
    const matchCat = activeCategory === "All" || d.category === activeCategory;
    const q = search.toLowerCase();
    return matchCat && (!q || d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q) || d.tags.some((t) => t.includes(q)));
  });

  return (
    <div className="min-h-screen bg-background flex flex-col">

      {/* Viz overlay */}
      <AnimatePresence>
        {vizFile && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-foreground/10 backdrop-blur-sm" onClick={() => setVizFile(null)} />

            {vizFile.polarSleepData ? (
              <PolarSleepViz data={vizFile.polarSleepData} file={vizFile} onClose={() => setVizFile(null)} />
            ) : vizFile.polarHRUrl ? (
              <PolarHRViz url={vizFile.polarHRUrl} file={vizFile} onClose={() => setVizFile(null)} />
            ) : vizFile.heartbeatUrl ? (
              <HRVRRViz url={vizFile.heartbeatUrl} file={vizFile} onClose={() => setVizFile(null)} />
            ) : vizFile.dbFileUrl ? (
              <DbFileViz file={vizFile} onClose={() => setVizFile(null)} />
            ) : uploadCache[vizFile.id] ? (
              <RealDataViz uploaded={uploadCache[vizFile.id]} file={vizFile}
                onClose={() => setVizFile(null)} onClear={() => handleClear(vizFile.id)} />
            ) : (
              <UploadPromptViz file={vizFile} onClose={() => setVizFile(null)}
                onUploaded={(data) => handleUploaded(vizFile.id, data)} />
            )}
          </>
        )}
      </AnimatePresence>

      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">Datasets</h1>
          <p className="text-sm text-foreground/55">Browse dataset files — click any Polar or HRV file to visualise instantly, or upload your own CSV / JSON.</p>
        </motion.div>

        {/* Search + Category filters */}
        <div className="mb-6">
          <div className="relative max-w-sm mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search datasets…"
              className="w-full h-9 pl-9 pr-4 rounded bg-secondary/60 border border-border text-sm focus:outline-none focus:ring-1 focus:ring-foreground/20 transition-all placeholder:text-foreground/35" />
          </div>
        </div>
        <div className="flex items-center gap-2 mb-8 flex-wrap">
          {allCategories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`text-xs font-semibold px-3 py-1.5 rounded transition-colors ${activeCategory === cat ? "bg-foreground text-background" : "bg-secondary/60 border border-border text-foreground/55 hover:text-foreground hover:bg-secondary"}`}>
              {cat}
            </button>
          ))}
          <span className="ml-auto text-xs text-foreground/35">{filtered.length} dataset{filtered.length !== 1 ? "s" : ""}</span>
        </div>

        {/* Dataset cards */}
        <div className="grid gap-3">
          {filtered.map((ds, i) => {
            const isOpen = expanded === ds.id;
            const uploadedCount = ds.files.filter((f) => uploadCache[f.id]).length;
            const preloadedCount = ds.files.filter((f) => f.polarSleepData || f.polarHRUrl || f.heartbeatUrl).length;

            return (
              <motion.div key={ds.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="rounded-xl border border-border bg-secondary/40 overflow-hidden">

                {/* Card header */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-5 p-5">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center">
                    <ds.icon className="w-4 h-4 text-foreground/50" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <h2 className="text-base font-bold text-foreground">{ds.name}</h2>
                      {ds.badge && (
                        <span className={`text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded border ${ds.badge === "Live" ? "bg-[#3D6BE5]/10 text-[#3D6BE5] border-[#3D6BE5]/20" : "bg-[#47B85C]/10 text-[#47B85C] border-[#47B85C]/20"}`}>
                          {ds.badge}
                        </span>
                      )}
                      <span className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded bg-background border border-border text-foreground/40">{ds.category}</span>
                      <span className="text-[10px] text-foreground/35">{ds.files.length} files</span>
                      {preloadedCount > 0 && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#3D6BE5]/10 text-[#3D6BE5] border border-[#3D6BE5]/20">{preloadedCount} ready</span>
                      )}
                      {uploadedCount > 0 && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#47B85C]/10 text-[#47B85C] border border-[#47B85C]/20">{uploadedCount} uploaded</span>
                      )}
                    </div>
                    <p className="text-sm text-foreground/55 leading-relaxed mb-3">{ds.desc}</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-foreground/40">
                      <span><span className="font-semibold text-foreground/55">Source</span> · {ds.source}</span>
                      <span><span className="font-semibold text-foreground/55">Size</span> · {ds.size}</span>
                      <span><span className="font-semibold text-foreground/55">Format</span> · {ds.format}</span>
                      <span><span className="font-semibold text-foreground/55">Records</span> · {ds.records}</span>
                      <span><span className="font-semibold text-foreground/55">License</span> · {ds.license}</span>
                    </div>
                  </div>
                  <div className="flex sm:flex-col gap-2 shrink-0">
                    <button onClick={() => setExpanded(isOpen ? null : ds.id)}
                      className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded transition-colors border border-foreground text-foreground hover:bg-foreground hover:text-background">
                      <BarChart2 className="w-3.5 h-3.5" />
                      {isOpen ? "Hide files" : "View files"}
                    </button>
                    {ds.downloadUrl !== "#" && (
                      <a href={ds.downloadUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded border border-border text-foreground/55 hover:text-foreground hover:bg-background transition-colors">
                        <span className="text-xs">↗</span> Source
                      </a>
                    )}
                  </div>
                </div>

                {/* Tags */}
                <div className="px-5 pb-3 flex gap-1.5 flex-wrap">
                  {ds.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-medium px-2 py-0.5 rounded bg-background/70 border border-border/60 text-foreground/35">{tag}</span>
                  ))}
                </div>

                {/* File list */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                      <div className="border-t border-border/60 mx-5 mb-4 pt-4">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/35 mb-2">Files — click to visualise or download</p>
                        <div className="space-y-1.5">
                          {ds.files.map((file, fi) => {
                            const hasPreload = !!(file.polarSleepData || file.polarHRUrl || file.heartbeatUrl);
                            const hasUpload = !!uploadCache[file.id];
                            const score = file.polarSleepData?.sleep_score;
                            const scoreColor = score != null ? (score >= 80 ? "#47B85C" : score >= 60 ? "#D97706" : "#E05B52") : undefined;

                            return (
                              <div key={file.id} className="flex items-center gap-3 px-4 py-2.5 rounded-lg border border-border bg-background">
                                <span className="w-5 h-5 rounded bg-secondary/60 border border-border flex items-center justify-center text-[10px] font-bold text-foreground/40 shrink-0">
                                  {fi + 1}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2">
                                    <p className="text-sm font-semibold text-foreground truncate">{file.name}</p>
                                    {score != null && (
                                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0" style={{ color: scoreColor, background: scoreColor + "18" }}>{score}</span>
                                    )}
                                    {hasUpload && <CheckCircle2 className="w-3 h-3 text-[#47B85C] shrink-0" />}
                                  </div>
                                  <p className="text-xs text-foreground/40">
                                    {file.label} · {file.size}
                                    {hasUpload && <span className="text-[#47B85C] ml-1">· {uploadCache[file.id].rows.toLocaleString()} rows</span>}
                                  </p>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {hasPreload || hasUpload ? (
                                    <>
                                      <button onClick={() => setVizFile(file)}
                                        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded bg-[#3D6BE5] text-white hover:bg-[#3D6BE5]/85 transition-colors">
                                        <BarChart2 className="w-3 h-3" /> Visualise
                                      </button>
                                      {/* Download buttons */}
                                      {file.polarSleepData && (
                                        <button onClick={() => downloadJSON(file.polarSleepData, file.label)}
                                          className="p-1.5 rounded hover:bg-secondary/60 transition-colors text-foreground/30 hover:text-foreground" title="Download JSON">
                                          <Download className="w-3.5 h-3.5" />
                                        </button>
                                      )}
                                      {(file.polarHRUrl || file.heartbeatUrl) && (
                                        <a href={file.polarHRUrl ?? file.heartbeatUrl} download={file.label}
                                          className="p-1.5 rounded hover:bg-secondary/60 transition-colors text-foreground/30 hover:text-foreground" title="Download">
                                          <Download className="w-3.5 h-3.5" />
                                        </a>
                                      )}
                                      {hasUpload && (
                                        <button onClick={() => handleClear(file.id)}
                                          className="p-1.5 rounded hover:bg-secondary/60 transition-colors text-foreground/30 hover:text-[#E05B52]" title="Remove upload">
                                          <Trash2 className="w-3 h-3" />
                                        </button>
                                      )}
                                    </>
                                  ) : (
                                    <button onClick={() => setVizFile(file)}
                                      className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded border border-dashed border-border text-foreground/45 hover:text-foreground hover:border-foreground/30 hover:bg-secondary/40 transition-all">
                                      <Upload className="w-3 h-3" /> Upload file <ChevronRight className="w-3 h-3" />
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-16 text-foreground/35 text-sm">No datasets match your search.</div>
          )}
        </div>

        <p className="mt-10 text-xs text-foreground/30 text-center">
          Datasets sourced from PhysioNet, UCI ML Repository, IEEE DataPort, and Polar AccessLink. Always verify licensing before use in published work.
        </p>
        </div>{/* end max-w-6xl */}
      </main>

      <Footer />
    </div>
  );
}

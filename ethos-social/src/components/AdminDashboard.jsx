import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Radio,
  Activity,
  Lock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Users,
  Terminal,
  ArrowUpRight,
  Sun,
  Moon,
  ChevronUp
} from 'lucide-react';
import VideoStitcher from './VideoStitcher';

const FERNLY_STYLE = `
.fy-admin {
  --fy-a: #FFF0DC;
  --fy-950: #4a060b;
  --fy-800: #790B13;
  --fy-700: #FFF0DC;
  --fy-600: #f5d5b8;
  --fy-400: #f5b895;
  --fy-100: rgba(255, 240, 220, 0.15);
  --fy-bg: #56070d;
  --fy-muted: #4a060b;
  --fy-card: #790B13;
  --fy-fg: #FFF0DC;
  --fy-muted-fg: rgba(255, 240, 220, 0.78);
  --fy-border: rgba(255, 240, 220, 0.25);
  --fy-hatch: rgba(255, 240, 220, 0.4);
  --fy-soft: rgba(255, 240, 220, 0.15);
  --fy-strong: #ff7b82;
  --fy-deep: #3d0408;
  --fy-swirl: rgba(255, 240, 220, 0.16);
  --fy-shadow: 0 1px 2px rgb(0 0 0 / .25), 0 8px 24px -12px rgb(0 0 0 / .5);
  font-family: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  font-variant-numeric: tabular-nums;
  background: var(--fy-bg);
  color: var(--fy-fg);
}
.fy-admin.fy-dark {
  --fy-bg: #0a0e0b;
  --fy-muted: #111712;
  --fy-card: #172019;
  --fy-fg: #e7eee9;
  --fy-muted-fg: #9ba69f;
  --fy-border: #243029;
  --fy-hatch: #5f6d65;
  --fy-soft: color-mix(in oklab, var(--fy-a) 24%, #172019);
  --fy-strong: color-mix(in oklab, var(--fy-400) 38%, #eef4f0);
  --fy-shadow: 0 1px 2px rgb(0 0 0 / .3), 0 14px 30px -16px rgb(0 0 0 / .7);
}
.fy-card {
  background: var(--fy-card);
  border: 1px solid var(--fy-border);
  border-radius: 20px;
  box-shadow: var(--fy-shadow);
}
.fy-hero-card {
  color: #f1f8f3;
  background: linear-gradient(135deg, var(--fy-800) 0%, var(--fy-950) 100%);
  border: none;
  box-shadow: 0 14px 30px -16px color-mix(in srgb, var(--fy-950) 70%, transparent);
}
.fy-swirl-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  color: #eef6f1;
  background: var(--fy-deep);
  border-radius: 20px;
}
.fy-swirl-card::before {
  content: "";
  position: absolute;
  inset: -40%;
  z-index: -1;
  background:
    repeating-radial-gradient(circle at 78% 70%, transparent 0 14px, var(--fy-swirl) 15px 16px),
    radial-gradient(70% 60% at 85% 85%, var(--fy-700), transparent 70%),
    radial-gradient(60% 50% at 10% 0%, var(--fy-950), transparent 70%);
}
.fy-hatch-bar {
  background: repeating-linear-gradient(-45deg, var(--fy-hatch) 0 2.4px, transparent 2.4px 8px);
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--fy-hatch) 35%, transparent);
}
.fy-primary-btn {
  color: #790B13;
  background: #FFF0DC;
  font-weight: 700;
}
.fy-primary-btn:hover {
  background: #f5d5b8;
}
`;

const SAFETY_BARS = [
  { d: 'S', full: 'Sunday', v: 64, kind: 'plan' },
  { d: 'M', full: 'Monday', v: 88, kind: 'mid' },
  { d: 'T', full: 'Tuesday', v: 76, kind: 'light' },
  { d: 'W', full: 'Wednesday', v: 96, kind: 'dark' },
  { d: 'T', full: 'Thursday', v: 92, kind: 'mid' },
  { d: 'F', full: 'Friday', v: 72, kind: 'plan' },
  { d: 'S', full: 'Saturday', v: 84, kind: 'plan' }
];

export default function AdminDashboard({
  posts = [],
  appeals = [],
  hubs = [],
  onResolveAppeal
}) {
  const [activeAdminTab, setActiveAdminTab] = useState('overview');
  const [theme, setTheme] = useState('light');
  const [botThreshold, setBotThreshold] = useState(85);
  const [autoQuarantineSwarm, setAutoQuarantineSwarm] = useState(true);
  const [childSafetyStrict, setChildSafetyStrict] = useState(true);
  const [selectedBar, setSelectedBar] = useState(3);

  const humanVerifiedCount = posts.filter((p) => p.author?.humanVerification === 'verified_human').length;

  const tabs = [
    { id: 'overview', label: 'Dashboard' },
    { id: 'moderation', label: `Moderation (${appeals.length})` },
    { id: 'bot_defense', label: 'Sybil & Bot Defense' },
    { id: 'video_studio', label: 'Video Studio' },
    { id: 'apis', label: 'Secure APIs' }
  ];

  return (
    <div className={`fy-admin ${theme === 'dark' ? 'fy-dark' : ''} rounded-3xl p-4 sm:p-6 transition-colors duration-200`}>
      <style>{FERNLY_STYLE}</style>

      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--fy-700)' }}>
            <ShieldAlert className="w-4 h-4" />
            <span>Operations console · Supervisor access</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mt-1">
            Admin Center
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--fy-muted-fg)' }}>
            Everything your moderation & safety team is shipping, in one calm place.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Segmented Pill Nav */}
          <div
            className="inline-flex flex-wrap gap-1 p-1.5 rounded-full"
            style={{ background: 'var(--fy-card)', boxShadow: 'var(--fy-shadow)' }}
          >
            {tabs.map((t) => {
              const active = activeAdminTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveAdminTab(t.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    active ? 'fy-primary-btn shadow-sm' : 'hover:opacity-80'
                  }`}
                  style={!active ? { color: 'var(--fy-muted-fg)' } : {}}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="p-2.5 rounded-full border transition-colors"
            style={{ background: 'var(--fy-card)', borderColor: 'var(--fy-border)' }}
            title="Toggle Fernly Light / Dark"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* 1. Overview */}
      {activeAdminTab === 'overview' && (
        <div className="space-y-5">
          {/* 4 Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <article className="fy-hero-card rounded-[20px] p-5 flex flex-col min-h-[156px]">
              <div className="flex items-start justify-between">
                <h2 className="text-base font-medium">Active Network Nodes</h2>
                <button
                  onClick={() => setActiveAdminTab('apis')}
                  className="w-9 h-9 rounded-full bg-[#f1f8f3] text-[#0a2e16] grid place-items-center hover:scale-105 transition-transform"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <p className="text-4xl font-semibold tracking-tight mt-auto pt-3">1,048</p>
              <p className="text-xs text-[#b9e6cb] mt-1 flex items-center gap-1.5">
                <span className="inline-flex items-center px-1 rounded border border-current text-[10px]">
                  99.98% <ChevronUp className="w-2.5 h-2.5" />
                </span>
                Local-First Uptime
              </p>
            </article>

            <article className="fy-card p-5 flex flex-col min-h-[156px]">
              <div className="flex items-start justify-between">
                <h2 className="text-base font-medium">Human-Verified Posts</h2>
                <button
                  onClick={() => setActiveAdminTab('bot_defense')}
                  className="w-9 h-9 rounded-full border border-current grid place-items-center hover:opacity-75"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <p className="text-4xl font-semibold tracking-tight mt-auto pt-3">{humanVerifiedCount}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--fy-700)' }}>
                94.8% Proof-of-Human Authenticity
              </p>
            </article>

            <article className="fy-card p-5 flex flex-col min-h-[156px]">
              <div className="flex items-start justify-between">
                <h2 className="text-base font-medium">Pending Moderation</h2>
                <button
                  onClick={() => setActiveAdminTab('moderation')}
                  className="w-9 h-9 rounded-full border border-current grid place-items-center hover:opacity-75"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <p className="text-4xl font-semibold tracking-tight mt-auto pt-3">{appeals.length}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--fy-muted-fg)' }}>
                Average Triage Time: 4.2 mins
              </p>
            </article>

            <article className="fy-card p-5 flex flex-col min-h-[156px]">
              <div className="flex items-start justify-between">
                <h2 className="text-base font-medium">Co-Creation Hubs</h2>
                <button
                  onClick={() => setActiveAdminTab('video_studio')}
                  className="w-9 h-9 rounded-full border border-current grid place-items-center hover:opacity-75"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <p className="text-4xl font-semibold tracking-tight mt-auto pt-3">{hubs.length}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--fy-muted-fg)' }}>
                All Licensed Under CC / CC0
              </p>
            </article>
          </div>

          {/* Analytics Bars + Semicircle Gauge + Swirl Radar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Bar Chart */}
            <section className="lg:col-span-5 fy-card p-5 flex flex-col">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium">Sybil Interception Analytics</h2>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full" style={{ background: 'var(--fy-soft)', color: 'var(--fy-700)' }}>
                  {SAFETY_BARS[selectedBar].full}: {SAFETY_BARS[selectedBar].v}%
                </span>
              </div>
              <ol className="mt-6 grid grid-cols-7 gap-2.5 flex-1 min-h-[170px] items-end">
                {SAFETY_BARS.map((bar, i) => (
                  <li key={bar.full} className="flex flex-col items-center gap-2 h-full justify-end">
                    <button
                      onClick={() => setSelectedBar(i)}
                      style={{
                        height: `${bar.v}%`,
                        background:
                          bar.kind === 'plan'
                            ? undefined
                            : bar.kind === 'mid'
                            ? 'var(--fy-700)'
                            : bar.kind === 'light'
                            ? 'var(--fy-400)'
                            : 'var(--fy-strong)'
                      }}
                      className={`w-full min-h-[36px] rounded-full transition-all ${
                        bar.kind === 'plan' ? 'fy-hatch-bar' : ''
                      } ${selectedBar === i ? 'ring-2 ring-offset-2 ring-[#FFF0DC]' : 'opacity-85 hover:opacity-100'}`}
                      title={`${bar.full}: ${bar.v}%`}
                    />
                    <span className={`text-xs ${selectedBar === i ? 'font-bold' : ''}`} style={{ color: 'var(--fy-muted-fg)' }}>
                      {bar.d}
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Semicircular Gauge */}
            <section className="lg:col-span-3 fy-card p-5 flex flex-col items-center justify-between">
              <h2 className="text-lg font-medium self-start">Network Integrity</h2>
              <div className="relative w-full max-w-[240px] mt-4">
                <svg viewBox="0 0 260 142" className="w-full h-auto">
                  <path d="M32 120a98 98 0 0 1 196 0" fill="none" stroke="var(--fy-muted)" strokeWidth="40" strokeLinecap="round" />
                  <path
                    d="M32 120a98 98 0 0 1 196 0"
                    pathLength="100"
                    fill="none"
                    stroke="var(--fy-700)"
                    strokeWidth="40"
                    strokeLinecap="round"
                    strokeDasharray="94.8 100"
                  />
                </svg>
                <div className="absolute inset-x-0 bottom-1 text-center">
                  <div className="text-3xl font-semibold tracking-tight">94.8%</div>
                  <div className="text-xs" style={{ color: 'var(--fy-muted-fg)' }}>Human Authentic</div>
                </div>
              </div>
              <div className="flex gap-4 text-xs mt-3" style={{ color: 'var(--fy-muted-fg)' }}>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full" style={{ background: 'var(--fy-700)' }} /> Verified
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full fy-hatch-bar" /> Quarantined
                </span>
              </div>
            </section>

            {/* Swirl Card: Real-time Anomaly Radar */}
            <section className="lg:col-span-4 fy-swirl-card p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium flex items-center gap-2">
                  <Radio className="w-4 h-4" />
                  <span>Sybil Radar</span>
                </h2>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/15">LIVE</span>
              </div>
              <div className="space-y-2.5 my-4 text-xs">
                <div className="p-3 rounded-xl bg-black/25 backdrop-blur-sm flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Coordinated Retweet Burst</div>
                    <div className="opacity-75 text-[11px]">8,200 bot pings @alpha_bot_88</div>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-rose-500/30 text-rose-200">BLOCKED</span>
                </div>
                <div className="p-3 rounded-xl bg-black/25 backdrop-blur-sm flex items-center justify-between">
                  <div>
                    <div className="font-semibold">C2PA Manifest Validated</div>
                    <div className="opacity-75 text-[11px]">Open Science Hardware Hash</div>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/30 text-emerald-200">PASSED</span>
                </div>
              </div>
              <button
                onClick={() => setActiveAdminTab('bot_defense')}
                className="w-full py-2.5 rounded-full bg-[#f1f8f3] text-[#0a2e16] text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                Configure Sybil Thresholds
              </button>
            </section>
          </div>

          {/* Child Safety Guardrails */}
          <section className="fy-card p-5 space-y-3">
            <h2 className="text-lg font-medium flex items-center gap-2">
              <Lock className="w-4 h-4" style={{ color: 'var(--fy-700)' }} />
              <span>Child & Youth Safety Policy Guardrails</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl border flex items-center justify-between" style={{ borderColor: 'var(--fy-border)', background: 'var(--fy-muted)' }}>
                <div>
                  <div className="font-semibold">Kid Mode Educational Whitelist</div>
                  <div className="text-[11px]" style={{ color: 'var(--fy-muted-fg)' }}>Blocks 100% of commercial sponsors</div>
                </div>
                <input
                  type="checkbox"
                  checked={childSafetyStrict}
                  onChange={(e) => setChildSafetyStrict(e.target.checked)}
                  className="w-4 h-4 accent-[#FFF0DC]"
                />
              </div>
              <div className="p-3.5 rounded-2xl border flex items-center justify-between" style={{ borderColor: 'var(--fy-border)', background: 'var(--fy-muted)' }}>
                <div>
                  <div className="font-semibold">Anti-Bullying Sentiment Shield</div>
                  <div className="text-[11px]" style={{ color: 'var(--fy-muted-fg)' }}>Auto-quarantines toxic replies</div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full" style={{ background: 'var(--fy-soft)', color: 'var(--fy-700)' }}>ACTIVE</span>
              </div>
              <div className="p-3.5 rounded-2xl border flex items-center justify-between" style={{ borderColor: 'var(--fy-border)', background: 'var(--fy-muted)' }}>
                <div>
                  <div className="font-semibold">Zero Stranger DMs for Youth</div>
                  <div className="text-[11px]" style={{ color: 'var(--fy-muted-fg)' }}>Mutual verified contacts only</div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full" style={{ background: 'var(--fy-soft)', color: 'var(--fy-700)' }}>ENFORCED</span>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 2. Moderation Queue */}
      {activeAdminTab === 'moderation' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium">Active Moderation Queue ({appeals.length})</h2>
            <span className="text-xs" style={{ color: 'var(--fy-muted-fg)' }}>Adjudicated with open audit logs</span>
          </div>
          <div className="space-y-3">
            {appeals.map((appeal) => (
              <div key={appeal.id} className="fy-card p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full" style={{ background: 'var(--fy-soft)', color: 'var(--fy-700)' }}>
                        {appeal.id}
                      </span>
                      <h3 className="font-semibold text-sm">{appeal.targetTitle}</h3>
                    </div>
                    <div className="text-xs mt-1" style={{ color: 'var(--fy-muted-fg)' }}>
                      Author: <strong>{appeal.targetAuthor}</strong> • Reported by: {appeal.reportedBy} ({appeal.reportedAt})
                    </div>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full self-start sm:self-center" style={{ background: 'var(--fy-soft)', color: 'var(--fy-700)' }}>
                    {appeal.statusLabel}
                  </span>
                </div>
                <div className="p-3 rounded-xl text-xs" style={{ background: 'var(--fy-muted)' }}>
                  <strong>Report Grounds:</strong> {appeal.categoryLabel}
                  {appeal.details && <p className="mt-1 italic" style={{ color: 'var(--fy-muted-fg)' }}>"{appeal.details}"</p>}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t text-xs" style={{ borderColor: 'var(--fy-border)' }}>
                  <div style={{ color: 'var(--fy-muted-fg)' }}>
                    Citizen Consensus: <span className="text-rose-500 font-semibold">{appeal.communityVotes?.agreeViolation} Agree</span> • <span className="text-emerald-600 font-semibold">{appeal.communityVotes?.disagreeViolation} Disagree</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onResolveAppeal?.(appeal.id, 'safe')}
                      className="fy-primary-btn px-4 py-1.5 rounded-full font-semibold flex items-center gap-1"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Uphold as Safe</span>
                    </button>
                    <button
                      onClick={() => onResolveAppeal?.(appeal.id, 'quarantine')}
                      className="px-4 py-1.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-semibold flex items-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Enforce Quarantine</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Sybil & Bot Defense */}
      {activeAdminTab === 'bot_defense' && (
        <div className="fy-card p-6 space-y-5">
          <h2 className="text-lg font-medium flex items-center gap-2">
            <Radio className="w-5 h-5" style={{ color: 'var(--fy-700)' }} />
            <span>Sybil Resistance & Automated Interaction Heuristics</span>
          </h2>
          <div className="space-y-4 text-xs">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold">Bot Confidence Quarantine Threshold:</span>
                <span className="font-mono font-bold" style={{ color: 'var(--fy-700)' }}>{botThreshold}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="99"
                value={botThreshold}
                onChange={(e) => setBotThreshold(Number(e.target.value))}
                className="w-full accent-[#FFF0DC] cursor-pointer"
              />
            </div>
            <div className="p-4 rounded-2xl border flex items-center justify-between" style={{ borderColor: 'var(--fy-border)', background: 'var(--fy-muted)' }}>
              <div>
                <div className="font-semibold">Auto-Quarantine Coordinated Swarms</div>
                <div className="text-[11px]" style={{ color: 'var(--fy-muted-fg)' }}>Detects burst synchronized likes across non-colocated IP clusters</div>
              </div>
              <input
                type="checkbox"
                checked={autoQuarantineSwarm}
                onChange={(e) => setAutoQuarantineSwarm(e.target.checked)}
                className="w-4 h-4 accent-[#FFF0DC]"
              />
            </div>
          </div>
        </div>
      )}

      {/* 4. Video Stitching Studio */}
      {activeAdminTab === 'video_studio' && (
        <div className="fy-card p-4">
          <VideoStitcher hubTitle="Global Co-Creation Network" />
        </div>
      )}

      {/* 5. Secure APIs */}
      {activeAdminTab === 'apis' && (
        <div className="fy-card p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5" style={{ color: 'var(--fy-700)' }} />
            <h2 className="text-lg font-medium">Modular Architecture & Secure API Endpoints</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
            {[
              { ep: 'POST /api/v1/feed/vector-rank', meta: '8ms (On-Device WASM)' },
              { ep: 'POST /api/v1/provenance/verify-c2pa', meta: '200 OK' },
              { ep: 'POST /api/v1/stitcher/render-montage', meta: 'Ready' },
              { ep: 'POST /api/v1/sybil/audit-cluster', meta: 'Zero-Knowledge Rate Limited' }
            ].map((item) => (
              <div key={item.ep} className="p-4 rounded-2xl border space-y-1" style={{ borderColor: 'var(--fy-border)', background: 'var(--fy-muted)' }}>
                <div className="font-semibold" style={{ color: 'var(--fy-700)' }}>{item.ep}</div>
                <div className="text-[11px]" style={{ color: 'var(--fy-muted-fg)' }}>{item.meta}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

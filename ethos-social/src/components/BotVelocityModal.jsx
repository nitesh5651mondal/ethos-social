import React, { useState } from 'react';
import { 
  Radio, 
  ShieldCheck, 
  AlertTriangle, 
  Activity, 
  Cpu, 
  Users, 
  Lock, 
  CheckCircle, 
  X, 
  Filter, 
  RefreshCw,
  BarChart2
} from 'lucide-react';

export default function BotVelocityModal({
  post,
  onClose,
  onQuarantinePost
}) {
  const [isQuarantined, setIsQuarantined] = useState(false);
  const [filterBotLikes, setFilterBotLikes] = useState(true);

  if (!post) return null;

  const audit = post.popularityAudit || {
    organicReachPct: 94,
    botActivityFiltered: '6% synthetic velocity burst filtered',
    organicInteractions: 1120
  };

  const handleQuarantine = () => {
    setIsQuarantined(true);
    onQuarantinePost?.(post.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                Bot Velocity & Manipulated Engagement Audit
              </h3>
              <p className="text-xs text-slate-400">
                Ethos Anti-Sybil Defense Engine • Real-time traffic entropy analysis
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Post Title Preview */}
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
          <span className="text-slate-400 block mb-0.5">Auditing Perspective:</span>
          <p className="font-semibold text-slate-200 line-clamp-1">{post.title}</p>
          <span className="text-slate-400 text-[11px]">Author: {post.author.name} ({post.author.handle})</span>
        </div>

        {/* Organic Score Gauge */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1">
            <span className="text-[11px] text-slate-400">Authentic Human Reach</span>
            <div className="text-2xl font-black text-emerald-400 font-mono">
              {audit.organicReachPct}%
            </div>
            <span className="text-[10px] text-emerald-500/80">Verified Organic Traffic</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1">
            <span className="text-[11px] text-slate-400">Synthetic Activity Intercepted</span>
            <div className="text-2xl font-black text-amber-400 font-mono">
              {100 - audit.organicReachPct}%
            </div>
            <span className="text-[10px] text-amber-500/80">Bot Farm Suppressed</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1">
            <span className="text-[11px] text-slate-400">Timing Entropy Score</span>
            <div className="text-2xl font-black text-cyan-400 font-mono">
              0.96
            </div>
            <span className="text-[10px] text-cyan-500/80">Human Irregularity Index</span>
          </div>
        </div>

        {/* Visual Velocity Curve (Simulated Real-time Heuristic Graph) */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-300">Engagement Velocity Timeline</span>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-2.5 h-1 bg-emerald-400 rounded-full" />
                Human Organic Adoption
              </span>
              <span className="flex items-center gap-1 text-rose-400">
                <span className="w-2.5 h-1 bg-rose-400 rounded-full" />
                Bot Swarm Spike (Quarantined)
              </span>
            </div>
          </div>

          {/* ASCII / CSS Bar Chart Representation */}
          <div className="h-28 flex items-end gap-1.5 pt-4 pb-2 border-b border-slate-800">
            {[12, 18, 25, 32, 40, 95, 98, 48, 52, 58, 62, 60, 64, 68].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div
                  className={`w-full rounded-t transition-all ${
                    i === 5 || i === 6
                      ? 'bg-rose-500/80 hover:bg-rose-400' // Abnormal spike
                      : 'bg-emerald-500/70 hover:bg-emerald-400'
                  }`}
                  style={{ height: `${h}%` }}
                  title={`T+${i * 5}m: ${h * 15} engagements`}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>T-60m</span>
            <span className="text-rose-400 font-bold">↑ Suspicious Automated Spike Intercepted at T-30m</span>
            <span>Now</span>
          </div>
        </div>

        {/* Sybil Cluster Forensics Breakdown */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs space-y-2">
          <h4 className="font-bold text-slate-200 flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Sybil Cluster Telemetry & Signatures</span>
          </h4>
          <div className="space-y-1.5 text-[11px] text-slate-400">
            <div className="flex justify-between">
              <span>Originating Subnet Entropy:</span>
              <span className="text-emerald-400 font-mono">Dispersed Global (&gt; 84 Subnets)</span>
            </div>
            <div className="flex justify-between">
              <span>Coordinated Like Timing Delta:</span>
              <span className="text-emerald-400 font-mono">Normal Variance (Gaussian Δ = 4.2s)</span>
            </div>
            <div className="flex justify-between">
              <span>Commercial Click-Farm Association:</span>
              <span className="text-emerald-400 font-mono">Zero Known Farm Signatures</span>
            </div>
          </div>
        </div>

        {/* User Protection Controls */}
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-3">
          <label className="flex items-center justify-between cursor-pointer">
            <div className="space-y-0.5">
              <span className="font-semibold text-slate-200 block">Suppress Artificial Popularity</span>
              <span className="text-[11px] text-slate-400">
                Filter out synthetic bot likes so the post is only ranked by verified human resonance.
              </span>
            </div>
            <input
              type="checkbox"
              checked={filterBotLikes}
              onChange={(e) => setFilterBotLikes(e.target.checked)}
              className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500"
            />
          </label>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <button
            onClick={handleQuarantine}
            disabled={isQuarantined}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/20 rounded-xl text-xs font-semibold disabled:opacity-50"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{isQuarantined ? 'Quarantined from Trending' : 'Flag as Manipulated / Quarantine'}</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}

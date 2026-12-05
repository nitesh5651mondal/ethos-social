import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Bot, 
  Radio, 
  DollarSign, 
  Lock, 
  Scale, 
  CheckCircle, 
  XCircle, 
  Download, 
  Trash2, 
  Activity, 
  FileText,
  UserCheck
} from 'lucide-react';
import { TRANSPARENCY_SYSTEM_STATS } from '../data/initialAppeals';

export default function TransparencyHub({
  appeals,
  onVoteAppeal,
  interestWeights,
  ageMode
}) {
  const [activeSection, setActiveSection] = useState('appeals'); // 'appeals' | 'privacy' | 'audit_stats'
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleExportData = () => {
    const exportData = {
      timestamp: new Date().toISOString(),
      platform: 'Ethos Social Experience v2.6',
      privacyStatement: 'Local-first architecture. Zero server-side behavioral profiling.',
      clientStoredWeights: interestWeights,
      clientAgeMode: ageMode,
      activeAppealsParticipated: appeals.length
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ethos-privacy-footprint-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-[#790B13] border border-[#FFF0DC]/25 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#FFF0DC]/15 text-[#FFF0DC] border border-[#FFF0DC]/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-tight">
                  Public Trust, Safety & Algorithmic Transparency Center
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Audit Verified
                </span>
              </div>
              <p className="text-xs text-[#FFF0DC]/75">
                Transparent moderation queues, bot cluster forensics, and local privacy guarantees
              </p>
            </div>
          </div>

          {/* Quick Sub-Tabs */}
          <div className="flex items-center bg-[#56070d] p-1 rounded-xl border border-[#FFF0DC]/25 text-xs">
            <button
              onClick={() => setActiveSection('appeals')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeSection === 'appeals' ? 'bg-indigo-600 text-white shadow-sm' : 'text-[#FFF0DC]/75 hover:text-[#FFF0DC]'
              }`}
            >
              Appeals & Inquiries ({appeals.length})
            </button>
            <button
              onClick={() => setActiveSection('audit_stats')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeSection === 'audit_stats' ? 'bg-indigo-600 text-white shadow-sm' : 'text-[#FFF0DC]/75 hover:text-[#FFF0DC]'
              }`}
            >
              System Defense Stats
            </button>
            <button
              onClick={() => setActiveSection('privacy')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeSection === 'privacy' ? 'bg-indigo-600 text-white shadow-sm' : 'text-[#FFF0DC]/75 hover:text-[#FFF0DC]'
              }`}
            >
              Privacy Footprint
            </button>
          </div>
        </div>
      </div>

      {/* 1. Appeals & Inquiries Section */}
      {activeSection === 'appeals' && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#FFF0DC]/75 flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#FFF0DC]" />
              <span>Public Moderation Tribunal & Community Inquiries:</span>
            </div>
            <span className="text-xs text-[#FFF0DC]/75">
              Citizens cast peer votes to prevent arbitrary corporate censorship
            </span>
          </div>

          <div className="space-y-4">
            {appeals.map((appeal) => (
              <div
                key={appeal.id}
                className="p-5 rounded-2xl bg-[#790B13] border border-[#FFF0DC]/25 shadow-lg space-y-4"
              >
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#FFF0DC]/25/80 pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#56070d] text-[#FFF0DC] border border-[#FFF0DC]/25">
                      Report ID: {appeal.id}
                    </span>
                    <h3 className="font-bold text-base text-slate-100 mt-1">
                      {appeal.targetTitle}
                    </h3>
                    <div className="text-xs text-[#FFF0DC]/75 mt-0.5">
                      Target Author: <strong className="text-[#FFF0DC]/90">{appeal.targetAuthor}</strong> • Reported by {appeal.reportedBy} ({appeal.reportedAt})
                    </div>
                  </div>

                  <span className={`self-start sm:self-center text-xs font-mono font-semibold px-2.5 py-1 rounded-full border ${
                    appeal.statusColor === 'emerald'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : appeal.statusColor === 'rose'
                      ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                  }`}>
                    {appeal.statusLabel}
                  </span>
                </div>

                {/* Violation Category & Action Taken */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#56070d]/70 border border-[#FFF0DC]/25">
                    <span className="text-[#FFF0DC]/75 font-mono text-[10px] uppercase">Reported Grounds:</span>
                    <div className="font-semibold text-[#FFF0DC] mt-0.5">{appeal.categoryLabel}</div>
                    {appeal.details && (
                      <p className="text-[#FFF0DC]/75 mt-1 text-[11px] italic">"{appeal.details}"</p>
                    )}
                  </div>

                  <div className="p-3 rounded-xl bg-[#56070d]/70 border border-[#FFF0DC]/25">
                    <span className="text-[#FFF0DC]/75 font-mono text-[10px] uppercase">Enforcement Action:</span>
                    <div className="font-semibold text-[#FFF0DC] mt-0.5">{appeal.actionTaken}</div>
                  </div>
                </div>

                {/* Audit Trail Log */}
                {appeal.transparencyLog && appeal.transparencyLog.length > 0 && (
                  <div className="p-3 rounded-xl bg-[#56070d]/50 border border-[#FFF0DC]/25/80 space-y-1.5 text-xs">
                    <div className="font-mono text-[11px] text-[#FFF0DC] font-semibold uppercase">
                      Transparent Forensic Event Log:
                    </div>
                    {appeal.transparencyLog.map((log, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[#FFF0DC]/90 text-[11px]">
                        <span className="text-slate-500 font-mono shrink-0">{log.time}:</span>
                        <span>{log.event}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Citizen Peer Voting on Dispute */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#FFF0DC]/25/80 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-[#FFF0DC]/75">Citizen Jury Consensus:</span>
                    <span className="font-mono text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                      {appeal.communityVotes?.agreeViolation || 0} Uphold Flag
                    </span>
                    <span className="font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {appeal.communityVotes?.disagreeViolation || 0} Free Expression
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onVoteAppeal(appeal.id, 'agree')}
                      className="px-3 py-1 bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1"
                    >
                      <span>Vote: Uphold Violation</span>
                    </button>
                    <button
                      onClick={() => onVoteAppeal(appeal.id, 'disagree')}
                      className="px-3 py-1 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1"
                    >
                      <span>Vote: Dismiss / False Positive</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. System Defense & Audit Metrics Section */}
      {activeSection === 'audit_stats' && (
        <div className="space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* Metric 1 */}
            <div className="p-5 rounded-2xl bg-[#790B13] border border-[#FFF0DC]/25 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#FFF0DC]/75 font-semibold uppercase">Audited Today</span>
                <Activity className="w-4 h-4 text-[#FFF0DC]" />
              </div>
              <div className="text-2xl font-extrabold text-white font-mono">
                {TRANSPARENCY_SYSTEM_STATS.totalAuditedPostsToday.toLocaleString()}
              </div>
              <p className="text-[11px] text-[#FFF0DC]/75">
                100% of public posts pass local-first integrity verification
              </p>
            </div>

            {/* Metric 2 */}
            <div className="p-5 rounded-2xl bg-[#790B13] border border-[#FFF0DC]/25 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#FFF0DC]/75 font-semibold uppercase">Synthetic Media Labeled</span>
                <Bot className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-2xl font-extrabold text-purple-400 font-mono">
                {TRANSPARENCY_SYSTEM_STATS.syntheticMediaIdentified.toLocaleString()}
              </div>
              <p className="text-[11px] text-[#FFF0DC]/75">
                C2PA manifest verification & generative watermarks tracked
              </p>
            </div>

            {/* Metric 3 */}
            <div className="p-5 rounded-2xl bg-[#790B13] border border-[#FFF0DC]/25 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#FFF0DC]/75 font-semibold uppercase">Bot Clusters Quarantined</span>
                <Radio className="w-4 h-4 text-rose-400" />
              </div>
              <div className="text-2xl font-extrabold text-rose-400 font-mono">
                {TRANSPARENCY_SYSTEM_STATS.botClustersDismantled} Clusters
              </div>
              <p className="text-[11px] text-[#FFF0DC]/75">
                Sybil defense eliminated coordinated astroturfing campaigns
              </p>
            </div>

            {/* Metric 4 */}
            <div className="p-5 rounded-2xl bg-[#790B13] border border-[#FFF0DC]/25 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#FFF0DC]/75 font-semibold uppercase">Hidden Ads Unmasked</span>
                <DollarSign className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-extrabold text-amber-400 font-mono">
                {TRANSPARENCY_SYSTEM_STATS.hiddenAdsUnmasked} Posts
              </div>
              <p className="text-[11px] text-[#FFF0DC]/75">
                Covert commercial pitches forced to disclose revenue links
              </p>
            </div>

            {/* Metric 5 */}
            <div className="p-5 rounded-2xl bg-[#790B13] border border-[#FFF0DC]/25 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#FFF0DC]/75 font-semibold uppercase">Citizen Appeal Overturn Rate</span>
                <Scale className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-extrabold text-emerald-400 font-mono">
                {TRANSPARENCY_SYSTEM_STATS.userAppealsGrantedRatio}
              </div>
              <p className="text-[11px] text-[#FFF0DC]/75">
                Real democratic recourse prevents overzealous censorship
              </p>
            </div>

            {/* Metric 6 */}
            <div className="p-5 rounded-2xl bg-[#790B13] border border-[#FFF0DC]/25 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#FFF0DC]/75 font-semibold uppercase">Privacy Architecture</span>
                <Lock className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-xl font-extrabold text-cyan-400 font-mono">
                Zero Trackers
              </div>
              <p className="text-[11px] text-[#FFF0DC]/75">
                {TRANSPARENCY_SYSTEM_STATS.zeroDataTrackingVerified}
              </p>
            </div>

          </div>
        </div>
      )}

      {/* 3. Local-First Privacy Footprint Inspector */}
      {activeSection === 'privacy' && (
        <div className="bg-[#790B13] border border-[#FFF0DC]/25 rounded-2xl p-6 shadow-xl space-y-5 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">
                Local-First Privacy Architecture & Personal Data Inspector
              </h3>
              <p className="text-xs text-[#FFF0DC]/75">
                Inspect every byte of profile information stored on your machine.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#56070d] border border-[#FFF0DC]/25 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#FFF0DC]/90">Data Stored in Browser RAM / LocalStorage:</span>
              <span className="font-mono text-emerald-400">0 KB sent to ad servers</span>
            </div>

            <pre className="p-3 bg-[#790B13] rounded-lg text-xs text-[#FFF0DC]/90 font-mono overflow-x-auto border border-[#FFF0DC]/25">
{JSON.stringify({
  activeInterestVectors: interestWeights,
  currentAgeMode: ageMode,
  antiTrackingHeaders: 'Enabled (Sec-GPC: 1, DNT: 1)',
  crossSiteCookies: 'Blocked (Zero third-party storage)',
  algorithmicModel: 'Deterministic on-device vector projection'
}, null, 2)}
            </pre>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-xs text-[#FFF0DC]/75 max-w-md">
              Unlike surveillance ad-driven networks, Ethos never creates a shadowy psychological dossier on you. You retain 100% data ownership.
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExportData}
                className="flex items-center gap-1.5 px-4 py-2 bg-[#FFF0DC] hover:bg-[#FFF0DC]/90 text-[#790B13] font-bold rounded-xl text-xs shadow-md transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{downloadSuccess ? 'Exported Successfully!' : 'Export My Privacy Data (.json)'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

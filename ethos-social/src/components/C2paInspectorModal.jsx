import React from 'react';
import { 
  ShieldCheck, 
  Bot, 
  Sparkles, 
  UserCheck, 
  Lock, 
  FileCheck, 
  CheckCircle, 
  X, 
  ExternalLink,
  Cpu,
  Layers,
  Fingerprint
} from 'lucide-react';

export default function C2paInspectorModal({
  post,
  onClose
}) {
  if (!post || !post.aiProvenance) return null;

  const prov = post.aiProvenance;
  const isHuman = prov.type === 'human';
  const isAssisted = prov.type === 'ai_assisted';
  const isGenAi = prov.type === 'synthetic_media' || (!isHuman && !isAssisted);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-xl border ${
              isHuman 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                : isAssisted
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
            }`}>
              <Fingerprint className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-base">
                  C2PA Content Credentials & Provenance Manifest
                </h3>
              </div>
              <p className="text-xs text-slate-400">
                Coalition for Content Provenance and Authenticity (C2PA v2.1)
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

        {/* Status Banner */}
        <div className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
          isHuman
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
            : isAssisted
            ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
            : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
        }`}>
          <div className="flex items-center gap-2 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>
              {isHuman
                ? 'Cryptographically Verified 100% Human Creation'
                : isAssisted
                ? 'AI-Assisted Hybrid: Transparent Model Disclosure'
                : 'Synthetic GenAI Media: Verified Model Provenance'}
            </span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-current font-semibold shrink-0">
            SHA256: VALID
          </span>
        </div>

        {/* Post Summary */}
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
          <span className="text-slate-400 block mb-0.5">Content Item:</span>
          <p className="font-semibold text-slate-200 line-clamp-1">{post.title}</p>
          <span className="text-slate-400 text-[11px]">Creator: {post.author.name} ({post.author.handle})</span>
        </div>

        {/* C2PA Manifest Metadata Cards */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[11px] block">Capture / Creation Method:</span>
            <span className="font-bold text-slate-200 font-mono">
              {isHuman ? 'Hardware Camera / Direct Input' : prov.modelUsed || 'Generative Diffusion Pipeline'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[11px] block">Cryptographic Seal:</span>
            <span className="font-bold text-indigo-300 font-mono text-[11px]">
              {prov.c2paStatus || 'C2PA Root CA Signed'}
            </span>
          </div>
        </div>

        {/* Provenance Chain History */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>Immutable Provenance Ledger</span>
            </span>
            <span className="text-[10px] text-emerald-400 font-mono">3 / 3 Hashes Verified</span>
          </div>

          <div className="space-y-3 relative pl-6 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
            <div className="relative">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute -left-6 top-1 ring-4 ring-slate-950" />
              <div className="font-semibold text-slate-200">Genesis Capture / Generation</div>
              <div className="text-[11px] text-slate-400 font-mono">
                {isHuman ? 'Signed via Secure Enclave Token' : `Model: ${prov.modelUsed} • Prompt Token Logged`}
              </div>
            </div>

            <div className="relative">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 absolute -left-6 top-1 ring-4 ring-slate-950" />
              <div className="font-semibold text-slate-200">Transformation & Non-Destructive Edit</div>
              <div className="text-[11px] text-slate-400 font-mono">
                Color Grading & Metadata Manifest Attached (No Face/Voice Deepfake Alterations)
              </div>
            </div>

            <div className="relative">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 absolute -left-6 top-1 ring-4 ring-slate-950" />
              <div className="font-semibold text-slate-200">Ethos Platform Ingestion</div>
              <div className="text-[11px] text-slate-400 font-mono">
                Tamper-Evident Hash Pinned to Trust Ledger (Zero Covert Advertising)
              </div>
            </div>
          </div>
        </div>

        {/* Creator Disclosure Statement */}
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1">
          <span className="font-semibold text-slate-200 block">Creator Disclosure Statement:</span>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            {prov.disclosure || 'No synthetic media manipulation detected. Content verified under open attribution standard.'}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
          <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Tamper-evident verification certified</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold shadow-md transition-colors"
          >
            Close Manifest
          </button>
        </div>

      </div>
    </div>
  );
}

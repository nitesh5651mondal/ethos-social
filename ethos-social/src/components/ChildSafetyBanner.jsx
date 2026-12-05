import React from 'react';
import { ShieldAlert, ShieldCheck, UserCheck, EyeOff, Lock, HeartHandshake } from 'lucide-react';

export default function ChildSafetyBanner({ ageMode, setAgeMode }) {
  if (ageMode === 'adult') return null;

  const isKid = ageMode === 'kid';

  return (
    <div className={`border-b transition-colors duration-300 ${
      isKid 
        ? 'bg-amber-950/40 border-amber-500/40 text-amber-200' 
        : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
    } px-4 py-3 shadow-inner`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isKid ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
            {isKid ? <ShieldAlert className="w-5 h-5 animate-pulse" /> : <ShieldCheck className="w-5 h-5" />}
          </div>
          <div>
            <div className="font-semibold flex items-center gap-2">
              <span>{isKid ? 'Explorer Kid-Safe Mode Active (Ages 7-12)' : 'Teen Guardrails & Well-being Mode Active (Ages 13-17)'}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-900/60 border border-current font-mono">
                {isKid ? 'STRICT PRIVACY' : 'PROTECTED SPACES'}
              </span>
            </div>
            <p className="text-xs opacity-90 mt-0.5">
              {isKid
                ? 'Direct messaging disabled • Strict educational whitelist • Zero commercial/ad content • Vanity metrics hidden • Guardian co-sign required for public hubs.'
                : 'Direct messaging restricted to approved mutuals • Algorithmic serendipity filtered for age-safety • Vanity dopamine counts suppressed • Anti-bullying AI shield.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs bg-slate-900/70 px-3 py-1.5 rounded-lg border border-slate-700/60">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Zero Data Profiling</span>
          </div>
          <button
            onClick={() => setAgeMode('adult')}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-600 transition-colors"
          >
            Switch to Sovereign Adult
          </button>
        </div>
      </div>
    </div>
  );
}

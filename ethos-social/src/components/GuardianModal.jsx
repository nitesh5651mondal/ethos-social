import React, { useState } from 'react';
import {
  ShieldCheck,
  Baby,
  User,
  Clock,
  CheckCircle,
  X,
  Smartphone,
  Lock,
  Unlock,
  Activity
} from 'lucide-react';

export default function GuardianModal({
  isOpen,
  onClose,
  ageMode,
  setAgeMode,
  activeSessionMinutes,
  setActiveSessionMinutes
}) {
  const [parentPin] = useState('4821');
  const [pinInput, setPinInput] = useState('');
  const [isPinUnlocked, setIsPinUnlocked] = useState(false);
  const [pinError, setPinError] = useState(false);
  const [pairingCode] = useState('ETHOS-GUARD-9482');

  if (!isOpen) return null;

  const handleUnlockPin = (e) => {
    e.preventDefault();
    if (pinInput === parentPin) {
      setIsPinUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#790B13]/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#790B13] border border-[rgba(255,240,220,0.25)] rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto text-[#FFF0DC]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[rgba(255,240,220,0.25)]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#064E3B]/60 text-[#FFF0DC] border border-[#FFF0DC]/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base tracking-tight text-[#FFF0DC]">
                  Northwind Guardian Control Tower
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FFF0DC]/15 text-[#FFF0DC] border border-[#FFF0DC]/30">
                  ACTIVE
                </span>
              </div>
              <p className="text-xs text-[#FFF0DC]">
                Age-adaptive guardrails, attention boundaries & non-surveillance pairing
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#FFF0DC] hover:text-white p-1.5 rounded-lg hover:bg-[#18233C] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Tier Selector */}
        <div className="space-y-2">
          <label className="text-[11px] font-mono uppercase tracking-wider text-[#FFF0DC] block">
            Active Profile Tier
          </label>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setAgeMode('kid')}
              className={`p-3.5 rounded-xl border text-center transition-all ${
                ageMode === 'kid'
                  ? 'bg-[#4C0519]/60 border-[#FB7185] text-[#FECDD3] font-bold shadow-lg'
                  : 'bg-[#4a060b] border-[rgba(255,240,220,0.25)] text-[#FFF0DC] hover:border-[#334155] hover:text-white'
              }`}
            >
              <Baby className="w-5 h-5 mx-auto mb-1.5 text-[#FB7185]" />
              <div className="text-xs">Kid Explorer</div>
              <div className="text-[10px] font-mono opacity-75">Ages 7–12</div>
            </button>

            <button
              onClick={() => setAgeMode('teen')}
              className={`p-3.5 rounded-xl border text-center transition-all ${
                ageMode === 'teen'
                  ? 'bg-[#451A03]/60 border-[#F59E0B] text-[#FDE68A] font-bold shadow-lg'
                  : 'bg-[#4a060b] border-[rgba(255,240,220,0.25)] text-[#FFF0DC] hover:border-[#334155] hover:text-white'
              }`}
            >
              <Clock className="w-5 h-5 mx-auto mb-1.5 text-[#F59E0B]" />
              <div className="text-xs">Teen Guard</div>
              <div className="text-[10px] font-mono opacity-75">Ages 13–17</div>
            </button>

            <button
              onClick={() => setAgeMode('adult')}
              className={`p-3.5 rounded-xl border text-center transition-all ${
                ageMode === 'adult'
                  ? 'bg-[#064E3B]/60 border-[#FFF0DC] text-[#FFF0DC] font-bold shadow-lg'
                  : 'bg-[#4a060b] border-[rgba(255,240,220,0.25)] text-[#FFF0DC] hover:border-[#334155] hover:text-white'
              }`}
            >
              <User className="w-5 h-5 mx-auto mb-1.5 text-[#FFF0DC]" />
              <div className="text-xs">Adult Sovereign</div>
              <div className="text-[10px] font-mono opacity-75">Unrestricted</div>
            </button>
          </div>
        </div>

        {/* Enforced Protections Matrix */}
        <div className="p-4 rounded-xl bg-[#56070d] border border-[rgba(255,240,220,0.25)] text-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-[#FFF0DC] flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#FFF0DC]" />
              <span>Enforced Guardrails</span>
            </h4>
            <span className="font-mono text-[10px] text-[#38BDF8] uppercase">{ageMode} tier</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[#FFF0DC]">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-[#4a060b] border border-[rgba(255,240,220,0.25)]">
              <CheckCircle className="w-3.5 h-3.5 text-[#FFF0DC] shrink-0" />
              <span>
                {ageMode === 'kid'
                  ? 'DMs: Permanently Disabled'
                  : ageMode === 'teen'
                  ? 'DMs: Mutual Verified Only'
                  : 'DMs: Standard User Filters'}
              </span>
            </div>

            <div className="flex items-center gap-2 p-2 rounded-lg bg-[#4a060b] border border-[rgba(255,240,220,0.25)]">
              <CheckCircle className="w-3.5 h-3.5 text-[#FFF0DC] shrink-0" />
              <span>
                {ageMode === 'kid'
                  ? 'Commercials: 100% Blocked'
                  : ageMode === 'teen'
                  ? 'Targeted Pitches Blocked'
                  : 'Mandatory Commercial Labels'}
              </span>
            </div>

            <div className="flex items-center gap-2 p-2 rounded-lg bg-[#4a060b] border border-[rgba(255,240,220,0.25)]">
              <CheckCircle className="w-3.5 h-3.5 text-[#FFF0DC] shrink-0" />
              <span>
                {ageMode === 'kid' || ageMode === 'teen'
                  ? 'Vanity Metrics Suppressed'
                  : 'Vanity Suppression Optional'}
              </span>
            </div>

            <div className="flex items-center gap-2 p-2 rounded-lg bg-[#4a060b] border border-[rgba(255,240,220,0.25)]">
              <CheckCircle className="w-3.5 h-3.5 text-[#FFF0DC] shrink-0" />
              <span>
                {ageMode === 'kid'
                  ? 'Sensitive Shield: Hard Locked'
                  : 'Sensitive Shield: Click-to-Reveal'}
              </span>
            </div>
          </div>
        </div>

        {/* Daily Attention Boundary */}
        <div className="p-4 rounded-xl bg-[#56070d] border border-[rgba(255,240,220,0.25)] text-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#FFF0DC] flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#F59E0B]" />
              <span>Daily Attention Boundary</span>
            </span>
            <span className="font-mono text-[#F59E0B] font-bold">{activeSessionMinutes} Minutes</span>
          </div>

          <input
            type="range"
            min="10"
            max="120"
            step="10"
            value={activeSessionMinutes}
            onChange={(e) => setActiveSessionMinutes(Number(e.target.value))}
            className="w-full accent-[#FFF0DC] cursor-pointer"
          />

          <div className="flex justify-between text-[10px] text-[#FFF0DC] font-mono">
            <span>10m (Strict)</span>
            <span>30m (Balanced)</span>
            <span>60m</span>
            <span>120m (Extended)</span>
          </div>
        </div>

        {/* Cross-Device Pairing & Parent PIN */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#4a060b] border border-[rgba(255,240,220,0.25)] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#FFF0DC] flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#38BDF8]" />
                <span>Pairing Token</span>
              </span>
              <span className="font-mono text-[11px] text-[#38BDF8] bg-[#0C4A6E]/50 px-2 py-0.5 rounded border border-[#38BDF8]/30 font-bold">
                {pairingCode}
              </span>
            </div>
            <p className="text-[11px] text-[#FFF0DC]">
              Syncs time boundaries without reading private chats.
            </p>
          </div>

          <form onSubmit={handleUnlockPin} className="p-3.5 rounded-xl bg-[#4a060b] border border-[rgba(255,240,220,0.25)] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#FFF0DC] flex items-center gap-1.5">
                {isPinUnlocked ? <Unlock className="w-4 h-4 text-[#FFF0DC]" /> : <Lock className="w-4 h-4 text-[#F59E0B]" />}
                <span>Parent PIN (4821)</span>
              </span>
              {isPinUnlocked && <span className="text-[10px] font-mono text-[#FFF0DC]">UNLOCKED</span>}
            </div>
            <div className="flex gap-2">
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter PIN..."
                className="flex-1 bg-[#56070d] border border-[#334155] rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-[#FFF0DC]"
              />
              <button
                type="submit"
                className="px-3 py-1 rounded-lg bg-[#FFF0DC] text-[#790B13] font-bold text-xs hover:opacity-90"
              >
                Unlock
              </button>
            </div>
            {pinError && <p className="text-[10px] text-[#FB7185]">Incorrect PIN (demo: 4821)</p>}
          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end pt-3 border-t border-[rgba(255,240,220,0.25)]">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#FFF0DC] hover:bg-[#059669] text-[#790B13] rounded-xl text-xs font-bold shadow-lg transition-colors"
          >
            Save Safety Configuration
          </button>
        </div>
      </div>
    </div>
  );
}

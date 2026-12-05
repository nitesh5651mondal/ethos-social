import React, { useState } from 'react';
import { 
  CATEGORIES, 
  PRESET_MODES 
} from '../constants/categories';
import { FOCUS_MODES } from '../constants/focusModes';
import { 
  Sliders, 
  Compass, 
  Sparkles, 
  RefreshCw, 
  ChevronDown, 
  ChevronUp, 
  GraduationCap, 
  Cpu, 
  Palette, 
  Trophy, 
  Film, 
  BookOpen, 
  HeartHandshake, 
  Brain, 
  Flame, 
  Radio, 
  Info,
  Layers,
  ShieldCheck,
  Check
} from 'lucide-react';

const iconMap = {
  GraduationCap,
  Cpu,
  Palette,
  Trophy,
  Film,
  BookOpen,
  HeartHandshake,
  Compass,
  Brain,
  Sparkles,
  Flame,
  Radio,
  Layers,
  ShieldCheck
};

export default function FeedControls({
  interestWeights,
  setInterestWeights,
  serendipity,
  setSerendipity,
  activePreset,
  setActivePreset,
  activeFocusMode,
  setActiveFocusMode,
  onApplyFocusMode
}) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showSerendipityInfo, setShowSerendipityInfo] = useState(false);

  // Apply a focus mode
  const handleSelectFocusMode = (mode) => {
    setActiveFocusMode(mode.id);
    setActivePreset('custom');
    setInterestWeights({ ...mode.defaultWeights });
    setSerendipity(mode.serendipity);
    onApplyFocusMode?.(mode);
  };

  // Apply a preset configuration
  const handleApplyPreset = (preset) => {
    setActivePreset(preset.id);
    setActiveFocusMode(null);
    setInterestWeights({ ...preset.weights });
    setSerendipity(preset.serendipity);
  };

  // Adjust an individual category weight
  const handleWeightChange = (catId, value) => {
    setActivePreset('custom');
    setActiveFocusMode(null);
    setInterestWeights((prev) => ({
      ...prev,
      [catId]: Math.max(0, Math.min(100, Number(value)))
    }));
  };

  // Reset to equal distribution
  const handleResetEqual = () => {
    const equalVal = Math.round(100 / CATEGORIES.length);
    const newWeights = {};
    CATEGORIES.forEach((c) => {
      newWeights[c.id] = equalVal;
    });
    setInterestWeights(newWeights);
    setActivePreset('balanced');
    setActiveFocusMode(null);
    setSerendipity(35);
  };

  // Calculate sum of active weights for normalized visual bar
  const totalWeight = Object.values(interestWeights).reduce((a, b) => a + b, 0) || 1;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden mb-6 transition-all">
      
      {/* Header bar with Summary & Toggle */}
      <div className="p-4 bg-slate-900/90 border-b border-slate-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-tight">
                Interest Modes & Focus Cognitive States
              </h2>
              {activeFocusMode && (
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono border border-purple-500/30 font-semibold">
                  Focus: {FOCUS_MODES.find(m => m.id === activeFocusMode)?.shortName}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">
              Steer intentional algorithm weights & toggle cognitive focus environments with zero hidden profiling.
            </p>
          </div>
        </div>

        {/* Action Buttons: Reset & Collapse */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <button
            onClick={handleResetEqual}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 bg-slate-800 hover:bg-slate-700/80 px-2.5 py-1.5 rounded-lg border border-slate-700 transition-colors"
            title="Reset all interests to balanced defaults"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Equal</span>
          </button>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 bg-slate-800 hover:bg-slate-700/80 px-2.5 py-1.5 rounded-lg border border-slate-700 transition-colors"
          >
            {isExpanded ? (
              <>
                <span>Collapse</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <span>Configure Mix</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Proportional Mix Visualizer Strip */}
      <div className="h-2.5 w-full flex bg-slate-950 overflow-hidden" title="Active interest distribution">
        {CATEGORIES.map((cat) => {
          const w = interestWeights[cat.id] || 0;
          if (w === 0) return null;
          const pct = ((w / totalWeight) * 100).toFixed(1);
          return (
            <div
              key={cat.id}
              style={{ width: `${pct}%`, backgroundColor: cat.hexColor }}
              className="h-full transition-all duration-300 relative group"
            />
          );
        })}
      </div>

      {/* Expanded Controls Drawer */}
      {isExpanded && (
        <div className="p-4 sm:p-5 space-y-5 animate-fade-in">
          
          {/* Section 1: Focus Modes (Cognitive Environments) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                <Brain className="w-3.5 h-3.5" />
                <span>Focus Modes (Intentional Cognitive Environments)</span>
              </span>
              <span className="text-[11px] text-slate-500 font-mono">1-Click Cognitive Preset</span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {FOCUS_MODES.map((mode) => {
                const Icon = iconMap[mode.icon] || Sparkles;
                const isSelected = activeFocusMode === mode.id;

                return (
                  <button
                    key={mode.id}
                    onClick={() => handleSelectFocusMode(mode)}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-purple-950/40 border-purple-500 shadow-md shadow-purple-500/10'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-purple-400' : 'text-slate-400'}`} />
                        {isSelected && <Check className="w-3.5 h-3.5 text-purple-400" />}
                      </div>
                      <div className={`text-xs font-bold leading-tight ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                        {mode.name}
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 line-clamp-2 mt-1 leading-snug">
                      {mode.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Quick Presets */}
          <div className="space-y-2 pt-2 border-t border-slate-800/80">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Interest Presets</span>
            </span>

            <div className="flex flex-wrap gap-2">
              {PRESET_MODES.map((preset) => {
                const isSelected = activePreset === preset.id && !activeFocusMode;
                return (
                  <button
                    key={preset.id}
                    onClick={() => handleApplyPreset(preset)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-semibold'
                        : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: 7 Pillars Dynamic Vector Sliders */}
          <div className="space-y-3 pt-2 border-t border-slate-800/80">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Direct Interest Weight Vectors (0–100%)
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                Normalized Total: {totalWeight} pts
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {CATEGORIES.map((cat) => {
                const Icon = iconMap[cat.icon] || Compass;
                const weight = interestWeights[cat.id] || 0;
                const propPct = Math.round((weight / totalWeight) * 100);

                return (
                  <div
                    key={cat.id}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2 hover:border-slate-700 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: cat.hexColor }}
                        />
                        <span className="font-semibold text-slate-200">{cat.name}</span>
                      </div>
                      <div className="flex items-center gap-1 font-mono text-[11px]">
                        <span className="text-slate-100 font-bold">{weight}%</span>
                        <span className="text-slate-400">({propPct}% mix)</span>
                      </div>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={weight}
                      onChange={(e) => handleWeightChange(cat.id, e.target.value)}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />

                    <p className="text-[10px] text-slate-400 line-clamp-1">
                      {cat.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 4: Serendipity / Discovery Dial */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-slate-950 via-indigo-950/20 to-slate-950 border border-indigo-500/30 space-y-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Serendipity & Horizon Discovery Dial: {serendipity}%
                </h3>
              </div>

              <div className="text-[11px] font-mono text-cyan-300">
                {serendipity < 20
                  ? 'Strict Focus (High intent only)'
                  : serendipity < 50
                  ? 'Balanced Cross-Pollination'
                  : 'Wide Horizon (Break echo chambers)'}
              </div>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={serendipity}
              onChange={(e) => {
                setActivePreset('custom');
                setActiveFocusMode(null);
                setSerendipity(Number(e.target.value));
              }}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />

            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>0% (Strict Focus)</span>
              <span>35% (Curated Bridges)</span>
              <span>70% (Diverse Exploration)</span>
              <span>100% (Maximum Serendipity)</span>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              <strong>Anti-Echo Chamber Mechanism:</strong> When increased, Ethos thoughtfully surfaces perspectives outside your primary weights, connecting cross-disciplinary ideas without rage bait or synthetic virality.
            </p>
          </div>

        </div>
      )}

    </div>
  );
}

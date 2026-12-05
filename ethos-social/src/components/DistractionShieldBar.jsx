import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  EyeOff, 
  Eye, 
  Clock, 
  Sparkles, 
  Bot, 
  UserCheck, 
  Sliders, 
  BookOpen, 
  Layers, 
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function DistractionShieldBar({
  hideVanityMetrics,
  setHideVanityMetrics,
  useChapterPagination,
  setUseChapterPagination,
  aiFilter,
  setAiFilter,
  searchQuery,
  setSearchQuery,
  activeSessionMinutes,
  setActiveSessionMinutes,
  selectedCategoryFilter,
  setSelectedCategoryFilter
}) {
  const [sessionSecondsRemaining, setSessionSecondsRemaining] = useState(activeSessionMinutes * 60);
  const [isSessionActive, setIsSessionActive] = useState(true);
  const [showSessionNudge, setShowSessionNudge] = useState(false);

  useEffect(() => {
    setSessionSecondsRemaining(activeSessionMinutes * 60);
    setShowSessionNudge(false);
  }, [activeSessionMinutes]);

  useEffect(() => {
    if (!isSessionActive || sessionSecondsRemaining <= 0) {
      if (sessionSecondsRemaining === 0 && !showSessionNudge) {
        setShowSessionNudge(true);
      }
      return;
    }

    const timer = setInterval(() => {
      setSessionSecondsRemaining((prev) => {
        if (prev <= 1) {
          setShowSessionNudge(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isSessionActive, sessionSecondsRemaining, showSessionNudge]);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl backdrop-blur-sm mb-6">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        
        {/* Left: Distraction Shield Core Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mr-1">
            <Shield className="w-3.5 h-3.5" />
            <span>Distraction Shield</span>
          </div>

          {/* Vanity Metrics Toggle */}
          <button
            onClick={() => setHideVanityMetrics(!hideVanityMetrics)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              hideVanityMetrics 
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300' 
                : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Suppress like tallies and virality counts to eliminate dopamine-seeking behaviors"
          >
            {hideVanityMetrics ? <EyeOff className="w-3.5 h-3.5 text-emerald-400" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{hideVanityMetrics ? 'Vanity Metrics: Hidden' : 'Vanity Metrics: Visible'}</span>
          </button>

          {/* Chapter Pagination vs Continuous Stream */}
          <button
            onClick={() => setUseChapterPagination(!useChapterPagination)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              useChapterPagination
                ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300'
                : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Break infinite scroll into thoughtful chapters of 4 items with intentional pause"
          >
            {useChapterPagination ? <BookOpen className="w-3.5 h-3.5 text-indigo-400" /> : <Layers className="w-3.5 h-3.5" />}
            <span>{useChapterPagination ? 'Chapters: 4 Items/Pacing' : 'Stream: Continuous'}</span>
          </button>

          {/* AI Content Filter Selector */}
          <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg p-0.5 text-xs">
            <button
              onClick={() => setAiFilter('all')}
              className={`px-2 py-1 rounded transition-colors ${
                aiFilter === 'all' ? 'bg-indigo-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Content
            </button>
            <button
              onClick={() => setAiFilter('human_only')}
              className={`flex items-center gap-1 px-2 py-1 rounded transition-colors ${
                aiFilter === 'human_only' ? 'bg-emerald-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <UserCheck className="w-3 h-3" />
              <span>Human Only</span>
            </button>
            <button
              onClick={() => setAiFilter('ai_only')}
              className={`flex items-center gap-1 px-2 py-1 rounded transition-colors ${
                aiFilter === 'ai_only' ? 'bg-amber-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bot className="w-3 h-3" />
              <span>AI Labeled</span>
            </button>
          </div>
        </div>

        {/* Right: Session Intention Timer & Search */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
          
          {/* Quick Search */}
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter topics or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Session Intention Clock */}
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg text-xs">
            <Clock className={`w-3.5 h-3.5 ${sessionSecondsRemaining < 120 ? 'text-amber-400 animate-pulse' : 'text-slate-400'}`} />
            <span className="text-slate-400 font-medium">Session:</span>
            <span className={`font-mono font-semibold ${sessionSecondsRemaining === 0 ? 'text-rose-400' : 'text-slate-200'}`}>
              {formatTime(sessionSecondsRemaining)}
            </span>
            <select
              value={activeSessionMinutes}
              onChange={(e) => setActiveSessionMinutes(Number(e.target.value))}
              className="bg-slate-900 border border-slate-800 text-slate-300 rounded text-[11px] px-1 py-0.5 focus:outline-none"
            >
              <option value={10}>10m</option>
              <option value={20}>20m</option>
              <option value={30}>30m</option>
              <option value={60}>60m</option>
            </select>
          </div>

        </div>
      </div>

      {/* Gentle Session Intention Completion Nudge */}
      {showSessionNudge && (
        <div className="mt-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-3 text-xs text-amber-200 animate-fade-in">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>Session Intention Goal Reached:</strong> You completed your planned {activeSessionMinutes} minutes. Take a breath, reflect on what you learned, or extend intentionally.
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                setSessionSecondsRemaining(15 * 60);
                setShowSessionNudge(false);
              }}
              className="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded font-medium transition-colors"
            >
              +15 mins
            </button>
            <button
              onClick={() => setShowSessionNudge(false)}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

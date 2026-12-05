import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Sliders,
  Compass,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Eye,
  EyeOff,
  Search,
  Clock,
  Heart,
  MessageSquare,
  Share2,
  HelpCircle,
  AlertTriangle,
  CheckCircle,
  UserCheck,
  Bot,
  Send,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { CATEGORIES, PRESET_MODES } from '../constants/categories';
import { FOCUS_MODES } from '../constants/focusModes';

const PALETTES = {
  cobalt: {
    name: 'Cobalt',
    accent: '#2b3bff',
    frame: '#a5b4fc',
    surface: '#e0e7ff',
    cardBg: '#eef2ff',
    barBg: '#c7d2fe',
    ink: '#0f172a',
    muted: '#334155',
    colors: ['#2b3bff', '#60a5fa', '#f472b6', '#facc15', '#34d399', '#a78bfa']
  },
  aurora: {
    name: 'Aurora',
    accent: '#059669',
    frame: '#6ee7b7',
    surface: '#d1fae5',
    cardBg: '#ecfdf5',
    barBg: '#a7f3d0',
    ink: '#064e3b',
    muted: '#047857',
    colors: ['#059669', '#34d399', '#22d3ee', '#a78bfa', '#fde047', '#38bdf8']
  },
  nebula: {
    name: 'Nebula',
    accent: '#7c3aed',
    frame: '#c4b5fd',
    surface: '#ede9fe',
    cardBg: '#f5f3ff',
    barBg: '#ddd6fe',
    ink: '#2e1065',
    muted: '#5b21b6',
    colors: ['#7c3aed', '#c084fc', '#f472b6', '#60a5fa', '#fbbf24', '#2dd4bf']
  },
  solar: {
    name: 'Solar',
    accent: '#ea580c',
    frame: '#fdba74',
    surface: '#ffedd5',
    cardBg: '#fff7ed',
    barBg: '#fed7aa',
    ink: '#431407',
    muted: '#9a3412',
    colors: ['#ea580c', '#fb923c', '#facc15', '#f43f5e', '#38bdf8', '#a855f7']
  }
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function BubbleCanvas({ colors, seed = 42, height = 160, label = 'ETHOS.' }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999 });
  const [popped, setPopped] = useState(0);
  const [canvasWidth, setCanvasWidth] = useState(0);
  const displayHeight = canvasWidth > 0 && canvasWidth < 520 ? 112 : height;

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      setCanvasWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const dpr = window.devicePixelRatio || 1;
    const w = canvasWidth || canvas.clientWidth || 800;
    const h = displayHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const rnd = mulberry32(seed);
    const bubbles = Array.from({ length: w < 520 ? 32 : 65 }, () => ({
      x: rnd() * w,
      y: rnd() * h,
      r: 6 + Math.pow(rnd(), 2) * 28,
      color: colors[1 + Math.floor(rnd() * (colors.length - 1))] || colors[0],
      vx: (rnd() - 0.5) * 0.4,
      vy: (rnd() - 0.5) * 0.4,
      phase: rnd() * Math.PI * 2
    }));

    const render = (time) => {
      ctx.fillStyle = colors[0];
      ctx.fillRect(0, 0, w, h);

      for (const b of bubbles) {
        b.x += b.vx + Math.sin(time * 0.001 + b.phase) * 0.15;
        b.y += b.vy + Math.cos(time * 0.001 + b.phase) * 0.15;
        if (b.x < -b.r) b.x = w + b.r;
        if (b.x > w + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = h + b.r;
        if (b.y > h + b.r) b.y = -b.r;

        const dx = b.x - pointerRef.current.x;
        const dy = b.y - pointerRef.current.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 70 && dist > 0) {
          b.x += (dx / dist) * 2.5;
          b.y += (dy / dist) * 2.5;
        }

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
      }

      // Giant Swiss Poster Wordmark knocked out in crisp white
      ctx.font = `900 ${Math.min(w * 0.14, 96)}px "Plus Jakarta Sans", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(label, w / 2, h / 2);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [colors, seed, displayHeight, canvasWidth, label]);

  return (
    <div className="relative overflow-hidden rounded-xl border-2 border-slate-900">
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: `${displayHeight}px`, display: 'block', cursor: 'crosshair' }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        }}
        onMouseLeave={() => {
          pointerRef.current = { x: -999, y: -999 };
        }}
        onClick={() => setPopped((p) => p + 1)}
      />
      {popped > 0 && (
        <span className="absolute bottom-2 right-3 text-[10px] font-mono bg-white/90 text-slate-900 px-2 py-0.5 rounded-full font-bold">
          {popped} bubbles popped
        </span>
      )}
    </div>
  );
}

export default function FeedIntentSwissPoster({
  // Feed & Ranking
  rankedPosts,
  displayedPosts,
  useChapterPagination,
  setUseChapterPagination,
  currentChapter,
  setCurrentChapter,
  totalChapters,
  // Distraction Shield
  hideVanityMetrics,
  setHideVanityMetrics,
  aiFilter,
  setAiFilter,
  searchQuery,
  setSearchQuery,
  activeSessionMinutes,
  setActiveSessionMinutes,
  selectedCategoryFilter,
  setSelectedCategoryFilter,
  // Interest Vectors & Focus Modes
  interestWeights,
  setInterestWeights,
  serendipity,
  setSerendipity,
  activePreset,
  setActivePreset,
  activeFocusMode,
  setActiveFocusMode,
  onApplyFocusMode,
  // Muted tags
  mutedTags,
  setMutedTags,
  // Post Actions
  onOpenWhySeeing,
  onOpenReport,
  onOpenC2pa,
  onOpenBotVelocity
}) {
  const [paletteKey, setPaletteKey] = useState('cobalt');
  const palette = PALETTES[paletteKey];

  const handleSliderChange = (catId, value) => {
    setInterestWeights((prev) => ({ ...prev, [catId]: Number(value) }));
    setActivePreset('custom');
    setActiveFocusMode(null);
  };

  const handlePresetClick = (preset) => {
    setActivePreset(preset.id);
    setActiveFocusMode(null);
    setInterestWeights({ ...preset.weights });
    setSerendipity(preset.serendipity);
  };

  return (
    <div
      className="rounded-xl p-2.5 shadow-xl transition-colors duration-300 sm:rounded-3xl sm:p-4 sm:shadow-2xl lg:p-6"
      style={{ backgroundColor: palette.frame, color: palette.ink, '--poster-card': palette.cardBg, '--poster-bar': palette.barBg }}
    >
      <div
        className="overflow-hidden rounded-lg border-2 border-slate-900 shadow-xl sm:rounded-2xl"
        style={{ backgroundColor: palette.surface }}
      >
        {/* Top Swiss Poster Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-900 bg-[var(--poster-card)] px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span
              className="h-3 w-3 shrink-0 rounded-full border border-slate-900"
              style={{ backgroundColor: palette.accent }}
            />
            <span className="font-mono text-[10px] font-bold uppercase leading-tight tracking-[0.12em] text-slate-900 sm:text-xs sm:tracking-widest">
              ETHOS • SWISS POSTER EDITION • ISSUE 2026
            </span>
          </div>

          {/* Palette Switcher */}
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className="hidden font-mono text-[10px] uppercase tracking-wider text-slate-500 sm:inline">
              Poster Palette:
            </span>
            {Object.entries(PALETTES).map(([key, p]) => (
              <button
                key={key}
                onClick={() => setPaletteKey(key)}
                title={p.name}
                aria-label={`Use ${p.name} poster palette`}
                aria-pressed={paletteKey === key}
                className="flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-105"
              >
                <span
                  className={`h-5 w-5 rounded-full border-2 transition-transform sm:h-6 sm:w-6 ${
                    paletteKey === key ? 'scale-110 border-slate-900' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: p.accent }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Hero: Interactive Bubble-Filled Wordmark */}
        <div className="space-y-4 border-b-2 border-slate-900 p-3 sm:space-y-5 sm:p-5 lg:p-6">
          <BubbleCanvas colors={palette.colors} seed={108} height={150} label="ETHOS." />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-8 space-y-1">
              <div className="font-mono text-[11px] uppercase tracking-widest" style={{ color: palette.accent }}>
                Local-First Intent Vector Feed • Zero Behavioral Surveillance
              </div>
              <h1 className="text-2xl font-black leading-tight tracking-tight text-slate-900 sm:text-3xl">
                {rankedPosts.length} Intent-Ranked Perspectives
              </h1>
            </div>
            <div className="md:col-span-4 flex flex-wrap md:justify-end gap-2 font-mono text-xs">
              <span className="px-3 py-1 rounded-full border-2 border-slate-900 bg-[var(--poster-card)] font-bold">
                Serendipity: {serendipity}%
              </span>
              <span className="px-3 py-1 rounded-full border-2 border-slate-900 bg-[var(--poster-card)] font-bold">
                Session: {activeSessionMinutes}m
              </span>
            </div>
          </div>
        </div>

        {/* Section 1: Distraction Shield & Focus Modes */}
        <div className="space-y-4 border-b-2 border-slate-900 bg-[var(--poster-card)] p-3 sm:p-5 lg:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: palette.accent }} />
              <h2 className="font-mono text-[10px] font-bold uppercase leading-snug tracking-wider text-slate-900 sm:text-xs sm:tracking-widest">
                Cognitive Focus Modes & Distraction Shield
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setHideVanityMetrics(!hideVanityMetrics)}
                className={`flex min-h-11 items-center gap-1.5 rounded-full border-2 border-slate-900 px-3 py-1.5 text-[11px] font-bold transition-colors sm:text-xs ${
                  hideVanityMetrics ? 'text-white' : 'bg-[var(--poster-card)] text-slate-900 hover:bg-slate-100'
                }`}
                style={hideVanityMetrics ? { backgroundColor: palette.accent } : {}}
              >
                {hideVanityMetrics ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{hideVanityMetrics ? 'Vanity: Hidden' : 'Vanity: Visible'}</span>
              </button>

              <button
                onClick={() => setUseChapterPagination(!useChapterPagination)}
                className={`flex min-h-11 items-center gap-1.5 rounded-full border-2 border-slate-900 px-3 py-1.5 text-[11px] font-bold transition-colors sm:text-xs ${
                  useChapterPagination ? 'text-white' : 'bg-[var(--poster-card)] text-slate-900 hover:bg-slate-100'
                }`}
                style={useChapterPagination ? { backgroundColor: palette.accent } : {}}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{useChapterPagination ? 'Chapters: On' : 'Chapters: Off'}</span>
              </button>
            </div>
          </div>

          {/* 5 Focus Mode Pills */}
          <div className="flex flex-wrap gap-2">
            {FOCUS_MODES.map((mode) => {
              const isActive = activeFocusMode === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => onApplyFocusMode(mode)}
                  className={`min-h-11 rounded-full border-2 border-slate-900 px-3 py-2 text-[11px] font-bold transition-all sm:px-3.5 sm:text-xs ${
                    isActive ? 'text-white shadow-md' : 'bg-[var(--poster-card)] text-slate-900 hover:bg-slate-100'
                  }`}
                  style={isActive ? { backgroundColor: palette.accent } : {}}
                  title={mode.description}
                >
                  {mode.name}
                </button>
              );
            })}
          </div>

          {/* Search & AI Provenance Filter */}
          <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2 sm:gap-3 lg:grid-cols-12">
            <div className="relative sm:col-span-2 lg:col-span-6">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search perspectives, authors, or #tags..."
                className="min-h-11 w-full rounded-xl border-2 border-slate-900 bg-[var(--poster-card)] py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-500 focus:outline-none sm:text-xs"
              />
            </div>

            <div className="sm:col-span-1 lg:col-span-3">
              <select
                value={aiFilter}
                onChange={(e) => setAiFilter(e.target.value)}
                className="min-h-11 w-full rounded-xl border-2 border-slate-900 bg-[var(--poster-card)] px-3 py-2 text-sm font-bold text-slate-900 focus:outline-none sm:text-xs"
              >
                <option value="all">AI Filter: All Media</option>
                <option value="human_only">Verified Human Only</option>
                <option value="ai_only">AI-Assisted / GenAI</option>
              </select>
            </div>

            <div className="sm:col-span-1 lg:col-span-3">
              <select
                value={selectedCategoryFilter}
                onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                className="min-h-11 w-full rounded-xl border-2 border-slate-900 bg-[var(--poster-card)] px-3 py-2 text-sm font-bold text-slate-900 focus:outline-none sm:text-xs"
              >
                <option value="all">All 7 Pillars</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: 7-Pillar Interest Vector Mixer & Serendipity Dial */}
        <div className="space-y-4 border-b-2 border-slate-900 p-3 sm:p-5 lg:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4" style={{ color: palette.accent }} />
              <h2 className="font-mono text-[10px] font-bold uppercase leading-snug tracking-wider text-slate-900 sm:text-xs sm:tracking-widest">
                7-Pillar Interest Vector Mixer
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PRESET_MODES.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handlePresetClick(preset)}
                  className={`px-2.5 py-1 rounded-lg border border-slate-900 text-[11px] font-bold transition-colors ${
                    activePreset === preset.id ? 'text-white' : 'bg-[var(--poster-card)] text-slate-800 hover:bg-slate-100'
                  }`}
                  style={activePreset === preset.id ? { backgroundColor: palette.accent } : {}}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CATEGORIES.map((cat) => (
              <div key={cat.id} className="p-3 rounded-xl border-2 border-slate-900 bg-[var(--poster-card)] space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-900">{cat.name}</span>
                  <span className="font-mono" style={{ color: palette.accent }}>
                    {interestWeights[cat.id] || 0}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={interestWeights[cat.id] || 0}
                  onChange={(e) => handleSliderChange(cat.id, e.target.value)}
                  className="w-full accent-slate-900 cursor-pointer"
                />
              </div>
            ))}

            {/* Serendipity Dial */}
            <div
              className="p-3 rounded-xl border-2 border-slate-900 text-white space-y-1.5"
              style={{ backgroundColor: palette.accent }}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" />
                  Serendipity Dial
                </span>
                <span className="font-mono">{serendipity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={serendipity}
                onChange={(e) => setSerendipity(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
            </div>
          </div>

          {mutedTags.length > 0 && (
            <div className="flex items-center justify-between p-2.5 rounded-xl border-2 border-slate-900 bg-[var(--poster-card)] text-xs">
              <span className="font-mono text-slate-700">
                Muted: {mutedTags.map((t) => `#${t}`).join(', ')}
              </span>
              <button
                onClick={() => setMutedTags([])}
                className="font-bold underline"
                style={{ color: palette.accent }}
              >
                Clear Mutes
              </button>
            </div>
          )}
        </div>

        {/* Crossing Ribbon Divider */}
        <div
          className="py-2 px-4 border-b-2 border-slate-900 text-white font-mono text-[11px] font-bold uppercase tracking-widest flex items-center justify-between overflow-hidden"
          style={{ backgroundColor: palette.ink }}
        >
          <span className="min-w-0 truncate">INTENT-RANKED STREAM • DETERMINISTIC VECTOR MATH</span>
          {useChapterPagination && (
            <span className="shrink-0 text-[9px] sm:text-[11px]">
              CHAPTER {currentChapter} OF {totalChapters}
            </span>
          )}
        </div>

        {/* Section 3: Posts Stream */}
        <div className="space-y-3 p-2.5 sm:space-y-4 sm:p-5 lg:p-6">
          {displayedPosts.length === 0 ? (
            <div className="p-10 text-center rounded-2xl border-2 border-dashed border-slate-900 bg-[var(--poster-card)] space-y-3">
              <Compass className="w-8 h-8 mx-auto" style={{ color: palette.accent }} />
              <h3 className="font-bold text-slate-900">No items match your active filters</h3>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setAiFilter('all');
                  setSelectedCategoryFilter('all');
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white border-2 border-slate-900"
                style={{ backgroundColor: palette.accent }}
              >
                Reset Active Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {displayedPosts.map((post) => (
                <SwissPostCard
                  key={post.id}
                  post={post}
                  palette={palette}
                  hideVanityMetrics={hideVanityMetrics}
                  onOpenWhySeeing={onOpenWhySeeing}
                  onOpenReport={onOpenReport}
                  onOpenC2pa={onOpenC2pa}
                  onOpenBotVelocity={onOpenBotVelocity}
                />
              ))}
            </div>
          )}

          {/* Chapter Pacing & Reflection Pause */}
          {useChapterPagination && (
            <div className="mt-3 space-y-3 rounded-xl border-2 border-slate-900 bg-[var(--poster-card)] p-3 text-center sm:mt-4 sm:rounded-2xl sm:p-5">
              <BookOpen className="w-6 h-6 mx-auto" style={{ color: palette.accent }} />
              <h4 className="font-black text-sm text-slate-900">
                Chapter {currentChapter} Complete • Take a Reflective Breath
              </h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Ethos encourages natural stopping cues instead of endless doomscrolling.
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setCurrentChapter((p) => Math.max(1, p - 1))}
                  disabled={currentChapter === 1}
                  className="px-3 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-bold disabled:opacity-40 bg-[var(--poster-card)] text-slate-900 flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Prev
                </button>
                {currentChapter < totalChapters ? (
                  <button
                    onClick={() => {
                      setCurrentChapter((p) => p + 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-4 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-bold text-white flex items-center gap-1"
                    style={{ backgroundColor: palette.accent }}
                  >
                    Next Chapter <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setCurrentChapter(1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-4 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-bold bg-slate-900 text-white flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Return to Chapter 1
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SwissPostCard({
  post,
  palette,
  hideVanityMetrics,
  onOpenWhySeeing,
  onOpenReport,
  onOpenC2pa,
  onOpenBotVelocity
}) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([
    {
      id: 'c1',
      author: 'Marcus Vance',
      time: '1 hour ago',
      text: 'The open reproducible data methodology is a model for science communications.'
    }
  ]);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount((c) => (isLiked ? c - 1 : c + 1));
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setComments((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, author: 'You (Citizen Contributor)', time: 'Just now', text: commentText.trim() }
    ]);
    setCommentText('');
  };

  return (
    <article className="p-5 rounded-2xl border-2 border-slate-900 bg-[var(--poster-card)] space-y-3 shadow-sm">
      {/* Top Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-9 h-9 rounded-full object-cover border-2 border-slate-900"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm text-slate-900">{post.author.name}</span>
              <span className="font-mono text-[11px] text-slate-500">{post.author.handle}</span>
            </div>
            <div className="text-[11px] text-slate-500">{post.author.reputation} • {post.createdAt}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span
            className="px-2.5 py-0.5 rounded-full border border-slate-900 font-bold text-white"
            style={{ backgroundColor: palette.accent }}
          >
            Score: {post._computedScore}
          </span>
          <span className="px-2 py-0.5 rounded-full border border-slate-900 bg-slate-100 text-slate-800 font-bold">
            {post.category}
          </span>
        </div>
      </div>

      {/* Title & Body */}
      <div className="space-y-1.5">
        <h3 className="text-lg font-black text-slate-900 leading-snug">{post.title}</h3>
        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{post.content}</p>
      </div>

      {/* Stitched Video Player if applicable */}
      {post.isStitchedReel && post.stitchedVideoUrl && (
        <video
          src={post.stitchedVideoUrl}
          controls
          className="w-full rounded-xl border-2 border-slate-900 max-h-72 bg-black"
        />
      )}

      {/* Provenance & Trust Strip */}
      <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
        {post.aiProvenance && (
          <button
            onClick={() => onOpenC2pa?.(post)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-900 bg-slate-50 hover:bg-slate-100 font-mono text-[11px] font-bold text-slate-900"
          >
            {post.aiProvenance.type === 'human' ? (
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Bot className="w-3.5 h-3.5 text-amber-600" />
            )}
            <span>{post.aiProvenance.label} • Inspect C2PA</span>
          </button>
        )}

        {post.popularityAudit && (
          <button
            onClick={() => onOpenBotVelocity?.(post)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-900 bg-slate-50 hover:bg-slate-100 font-mono text-[11px] font-bold text-slate-900"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{post.popularityAudit.organicReachPct}% Human Reach • Audit</span>
          </button>
        )}

        {post.commercialTransparency && (
          <span className="px-2.5 py-1 rounded-lg border border-slate-300 bg-slate-100 font-mono text-[11px] text-slate-700">
            {post.commercialTransparency.label}
          </span>
        )}
      </div>

      {/* Credibility Note */}
      {post.credibilityNote?.hasNote && (
        <div
          className={`p-3 rounded-xl border-2 text-xs ${
            post.credibilityNote.status === 'disputed'
              ? 'bg-rose-50 border-rose-600 text-rose-950'
              : 'bg-emerald-50 border-emerald-600 text-emerald-950'
          }`}
        >
          <div className="font-bold flex items-center gap-1.5 mb-0.5">
            {post.credibilityNote.status === 'disputed' ? (
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            ) : (
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            )}
            <span>{post.credibilityNote.consensusRatio}</span>
          </div>
          <p>{post.credibilityNote.summary}</p>
        </div>
      )}

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={handleLike}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-900 font-bold ${
              isLiked ? 'bg-rose-600 text-white' : 'bg-[var(--poster-card)] text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
            <span>{hideVanityMetrics ? 'Resonant' : likeCount}</span>
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-900 bg-[var(--poster-card)] hover:bg-slate-100 font-bold text-slate-900"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{comments.length} Replies</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onOpenWhySeeing?.(post)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-900 font-bold text-white"
            style={{ backgroundColor: palette.accent }}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Why this?</span>
          </button>

          <button
            onClick={() => onOpenReport?.(post)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-900 bg-[var(--poster-card)] hover:bg-rose-50 font-bold text-rose-700"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Report</span>
          </button>
        </div>
      </div>

      {/* Comments Drawer */}
      {showComments && (
        <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
          {comments.map((c) => (
            <div key={c.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-bold text-slate-900">{c.author} <span className="font-normal text-slate-500">• {c.time}</span></div>
              <p className="text-slate-700 mt-0.5">{c.text}</p>
            </div>
          ))}
          <form onSubmit={handleAddComment} className="flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a constructive reply..."
              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-900 text-xs text-slate-900"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg text-white font-bold flex items-center gap-1"
              style={{ backgroundColor: palette.accent }}
            >
              <Send className="w-3 h-3" /> Reply
            </button>
          </form>
        </div>
      )}
    </article>
  );
}

import React, { useState, useEffect } from 'react';
import { 
  Film, 
  Play, 
  Pause, 
  Scissors, 
  Layers, 
  CheckCircle2, 
  Sparkles, 
  UserCheck, 
  Share2, 
  Download, 
  Settings2, 
  Volume2, 
  ArrowUp, 
  ArrowDown, 
  Trash2, 
  RefreshCw,
  Clock,
  ShieldCheck,
  FileCheck
} from 'lucide-react';

export const INITIAL_VIDEO_CLIPS = [
  {
    id: 'clip-1',
    title: 'Intro & Solar Canopy Installation at Park Plaza',
    contributor: {
      name: 'Maria Chen',
      handle: '@commons_kitchen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    },
    duration: 6,
    thumbnail: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=400&auto=format&fit=crop&q=80',
    consentGranted: true,
    consentDetails: 'Explicit Signed Consent (CC-BY-SA 4.0 Attribution)',
    aiType: 'human',
    approvedByModerator: true,
    audioLevel: 'Normalized (-14 LUFS)'
  },
  {
    id: 'clip-2',
    title: 'Battery Inverter Testing & ISO Safety Verification',
    contributor: {
      name: 'Kavita Patel',
      handle: '@kavita_hw',
      avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80',
    },
    duration: 8,
    thumbnail: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&auto=format&fit=crop&q=80',
    consentGranted: true,
    consentDetails: 'Explicit Signed Consent (CC-BY-SA 4.0 Attribution)',
    aiType: 'human',
    approvedByModerator: true,
    audioLevel: 'Normalized (-14 LUFS)'
  },
  {
    id: 'clip-3',
    title: '3D Mesh Thermal Dissipation Timelapse (AI-Assisted)',
    contributor: {
      name: 'Studio Kroma',
      handle: '@kroma_design',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    },
    duration: 5,
    thumbnail: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&auto=format&fit=crop&q=80',
    consentGranted: true,
    consentDetails: 'Explicit Signed Consent + C2PA Metadata Manifest',
    aiType: 'ai_assisted',
    approvedByModerator: true,
    audioLevel: 'Normalized (-14 LUFS)'
  },
  {
    id: 'clip-4',
    title: 'Community Switch-On & Grid Interconnection Celebration',
    contributor: {
      name: 'Elena Rostova',
      handle: '@elena_materials',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    duration: 7,
    thumbnail: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&auto=format&fit=crop&q=80',
    consentGranted: true,
    consentDetails: 'Explicit Signed Consent (CC-BY-SA 4.0 Attribution)',
    aiType: 'human',
    approvedByModerator: true,
    audioLevel: 'Normalized (-14 LUFS)'
  }
];

export default function VideoStitcher({ hubTitle = 'Global Climate Transition Playbook' }) {
  const [clips, setClips] = useState(INITIAL_VIDEO_CLIPS);
  const [isRendering, setIsRendering] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);
  const [stitchedReady, setStitchedReady] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const [playbackSeconds, setPlaybackSeconds] = useState(0);
  const [transitionType, setTransitionType] = useState('crossfade');
  const [showWatermark, setShowWatermark] = useState(true);
  const [showConsentLedger, setShowConsentLedger] = useState(false);

  const totalDuration = clips.reduce((acc, c) => acc + c.duration, 0);

  // Simulated video playback timer across stitched timeline
  useEffect(() => {
    let interval;
    if (isPlaying && stitchedReady) {
      interval = setInterval(() => {
        setPlaybackSeconds((prev) => {
          const nextSec = prev + 1;
          if (nextSec >= totalDuration) {
            setIsPlaying(false);
            setActiveClipIndex(0);
            return 0;
          }
          // Determine which clip is currently active
          let accumulated = 0;
          for (let i = 0; i < clips.length; i++) {
            accumulated += clips[i].duration;
            if (nextSec < accumulated) {
              setActiveClipIndex(i);
              break;
            }
          }
          return nextSec;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, stitchedReady, totalDuration, clips]);

  const handleMoveUp = (index) => {
    if (index === 0) return;
    const newClips = [...clips];
    const temp = newClips[index - 1];
    newClips[index - 1] = newClips[index];
    newClips[index] = temp;
    setClips(newClips);
    setStitchedReady(false);
  };

  const handleMoveDown = (index) => {
    if (index === clips.length - 1) return;
    const newClips = [...clips];
    const temp = newClips[index + 1];
    newClips[index + 1] = newClips[index];
    newClips[index] = temp;
    setClips(newClips);
    setStitchedReady(false);
  };

  const handleRemoveClip = (id) => {
    setClips(clips.filter(c => c.id !== id));
    setStitchedReady(false);
  };

  const handleStitch = () => {
    setIsRendering(true);
    setRenderProgress(10);
    const interval = setInterval(() => {
      setRenderProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRendering(false);
          setStitchedReady(true);
          setPlaybackSeconds(0);
          setActiveClipIndex(0);
          return 100;
        }
        return prev + 25;
      });
    }, 300);
  };

  const activeClip = clips[activeClipIndex] || clips[0];

  return (
    <div className="bg-[#790B13] border border-[#FFF0DC]/25 rounded-2xl p-5 shadow-xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-[#FFF0DC]/25 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#FFF0DC]/15 text-[#FFF0DC] border border-purple-500/20">
            <Film className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-base text-white">
                Moderator Video Stitching Studio
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FFF0DC]/15 text-[#FFF0DC] border border-purple-500/20">
                Shared Creation Engine
              </span>
            </div>
            <p className="text-xs text-[#FFF0DC]/75">
              Combine approved participant contributions into one unified, attributed master video.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowConsentLedger(!showConsentLedger)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[#FFF0DC]/90 text-xs border border-[#FFF0DC]/30 transition-colors"
          >
            <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Consent Ledger</span>
          </button>

          <button
            onClick={handleStitch}
            disabled={isRendering || clips.length === 0}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md transition-all disabled:opacity-50"
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>{isRendering ? `Stitching (${renderProgress}%)...` : 'Stitch & Render Montage'}</span>
          </button>
        </div>
      </div>

      {/* Consent Ledger Modal / Drawer if open */}
      {showConsentLedger && (
        <div className="p-4 rounded-xl bg-[#56070d] border border-emerald-500/30 text-xs space-y-2 animate-fade-in">
          <div className="flex items-center justify-between font-semibold text-emerald-300">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verified Contributor Consent Ledger (C2PA & Open Licensing)</span>
            </span>
            <button onClick={() => setShowConsentLedger(false)} className="text-[#FFF0DC]/75 hover:text-[#FFF0DC]">Close</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {clips.map((clip, idx) => (
              <div key={clip.id} className="p-2.5 rounded-lg bg-[#790B13] border border-[#FFF0DC]/25 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-[#FFF0DC]">Clip {idx + 1}: {clip.contributor.name}</div>
                  <div className="text-[11px] text-[#FFF0DC]/75">{clip.consentDetails}</div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Signed
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Preview Screen & Playback Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Video Player Simulation (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#56070d] border border-[#FFF0DC]/25 shadow-2xl flex items-center justify-center group">
            {activeClip && (
              <video
                key={activeClip.id}
                src={`/samples/clip${(activeClipIndex % 4) + 1}.mp4`}
                autoPlay={isPlaying}
                muted
                loop
                playsInline
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />

            {/* Live Contributor Watermark */}
            {showWatermark && activeClip && (
              <div className="absolute top-3 left-3 bg-[#56070d]/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#FFF0DC]/30/60 flex items-center gap-2 text-xs">
                <img
                  src={activeClip.contributor.avatar}
                  alt={activeClip.contributor.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-white text-[11px]">{activeClip.contributor.name}</div>
                  <div className="text-[9px] text-emerald-400 font-mono">Contributor Consent: Verified</div>
                </div>
              </div>
            )}

            {/* AI Provenance Stamp */}
            {activeClip && (
              <div className="absolute top-3 right-3 bg-[#56070d]/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-[#FFF0DC]/30/60 text-[10px] font-mono text-[#FFF0DC] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#FFF0DC]" />
                <span>{activeClip.aiType === 'human' ? 'Human Captured' : 'AI-Assisted Video'}</span>
              </div>
            )}

            {/* Center Play/Pause button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-14 h-14 rounded-full bg-indigo-600/90 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg transform transition-transform hover:scale-110 active:scale-95"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </button>

            {/* Lower Overlay: Clip Title & Transition Badge */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
              <div className="min-w-0 pr-2">
                <div className="text-[10px] text-[#FFF0DC]/90 font-mono uppercase">
                  Now Playing: Segment {activeClipIndex + 1} of {clips.length}
                </div>
                <div className="font-bold truncate text-sm">{activeClip?.title}</div>
              </div>
              <span className="font-mono text-xs px-2 py-1 rounded bg-[#790B13]/85 border border-[#FFF0DC]/30">
                {playbackSeconds}s / {totalDuration}s
              </span>
            </div>
          </div>

          {/* Timeline Scrubbing Bar with Chapter Markers */}
          <div className="p-3 rounded-xl bg-[#56070d] border border-[#FFF0DC]/25 space-y-2">
            <div className="flex items-center justify-between text-xs text-[#FFF0DC]/75">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#FFF0DC]" />
                <span>Stitched Multi-Track Timeline ({totalDuration}s total)</span>
              </div>
              <span className="font-mono text-indigo-300">
                Active: Clip {activeClipIndex + 1} ({activeClip?.duration}s)
              </span>
            </div>

            {/* Segmented Timeline */}
            <div className="flex w-full h-3 rounded-lg overflow-hidden bg-slate-800 gap-0.5 p-0.5">
              {clips.map((clip, idx) => {
                const widthPct = (clip.duration / totalDuration) * 100;
                const isActive = idx === activeClipIndex;
                return (
                  <div
                    key={clip.id}
                    style={{ width: `${widthPct}%` }}
                    className={`h-full rounded-sm cursor-pointer transition-all ${
                      isActive 
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-sm' 
                        : 'bg-slate-700 hover:bg-slate-600'
                    }`}
                    onClick={() => {
                      let startSec = 0;
                      for (let i = 0; i < idx; i++) startSec += clips[i].duration;
                      setPlaybackSeconds(startSec);
                      setActiveClipIndex(idx);
                    }}
                    title={`Clip ${idx + 1}: ${clip.title} (${clip.duration}s)`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Moderator Clip Sequencer & Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#FFF0DC]/75 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#FFF0DC]" />
              <span>Sequencer Track ({clips.length} Clips Approved)</span>
            </div>
            <span className="text-[11px] text-[#FFF0DC]/75">Reorder for Stitching</span>
          </div>

          {/* Clips List */}
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {clips.map((clip, idx) => {
              const isSelected = idx === activeClipIndex;
              return (
                <div
                  key={clip.id}
                  className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-indigo-600/15 border-indigo-500/60 shadow-sm'
                      : 'bg-[#56070d]/70 border-[#FFF0DC]/25 hover:border-[#FFF0DC]/30'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#FFF0DC]/75 w-4 text-center shrink-0">
                      {idx + 1}
                    </span>
                    <img
                      src={clip.thumbnail}
                      alt={clip.title}
                      className="w-10 h-8 rounded-lg object-cover shrink-0 border border-[#FFF0DC]/25"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#FFF0DC] truncate" title={clip.title}>
                        {clip.title}
                      </div>
                      <div className="text-[10px] text-[#FFF0DC]/75 flex items-center gap-2">
                        <span>{clip.contributor.name}</span>
                        <span>•</span>
                        <span className="font-mono text-[#FFF0DC]">{clip.duration}s</span>
                      </div>
                    </div>
                  </div>

                  {/* Reorder and Delete actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleMoveUp(idx)}
                      disabled={idx === 0}
                      className="p-1 rounded bg-[#790B13] border border-[#FFF0DC]/25 hover:bg-slate-800 disabled:opacity-30 text-[#FFF0DC]/90"
                      title="Move clip earlier"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleMoveDown(idx)}
                      disabled={idx === clips.length - 1}
                      className="p-1 rounded bg-[#790B13] border border-[#FFF0DC]/25 hover:bg-slate-800 disabled:opacity-30 text-[#FFF0DC]/90"
                      title="Move clip later"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleRemoveClip(clip.id)}
                      className="p-1 rounded bg-[#790B13] border border-[#FFF0DC]/25 hover:bg-rose-950 text-rose-400 transition-colors"
                      title="Exclude from stitched video"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stitcher Settings */}
          <div className="p-3.5 rounded-xl bg-[#56070d] border border-[#FFF0DC]/25 space-y-2.5 text-xs">
            <div className="font-semibold text-[#FFF0DC] flex items-center gap-1.5">
              <Settings2 className="w-3.5 h-3.5 text-[#FFF0DC]" />
              <span>Stitching Master Pipeline Options</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[#FFF0DC]/75 text-[11px] block mb-1">Transition Effect:</label>
                <select
                  value={transitionType}
                  onChange={(e) => setTransitionType(e.target.value)}
                  className="w-full bg-[#790B13] border border-[#FFF0DC]/25 rounded-lg px-2 py-1 text-[#FFF0DC] text-xs focus:outline-none"
                >
                  <option value="crossfade">Crossfade (0.5s)</option>
                  <option value="cut">Direct Cut (0s)</option>
                  <option value="wipe">Radial Wipe (0.4s)</option>
                  <option value="dissolve">Film Dissolve (0.8s)</option>
                </select>
              </div>

              <div>
                <label className="text-[#FFF0DC]/75 text-[11px] block mb-1">Audio Master:</label>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-[#790B13] border border-[#FFF0DC]/25 rounded-lg text-emerald-400 font-mono text-[11px]">
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Auto -14 LUFS</span>
                </div>
              </div>
            </div>

            <label className="flex items-center gap-2 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={showWatermark}
                onChange={(e) => setShowWatermark(e.target.checked)}
                className="accent-indigo-500 rounded"
              />
              <span className="text-[#FFF0DC]/90 text-[11px]">
                Burn-in C2PA metadata & contributor attribution watermark
              </span>
            </label>
          </div>

        </div>

      </div>

    </div>
  );
}

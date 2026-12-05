import React, { useState } from 'react';
import { 
  Compass, 
  Film, 
  ShieldCheck, 
  Baby, 
  Server, 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  Play, 
  X,
  Layers,
  ChevronRight
} from 'lucide-react';

export default function KeyJourneysTour({
  onSelectJourney,
  currentTab
}) {
  const [isOpen, setIsOpen] = useState(true);
  const [activeJourneyIndex, setActiveJourneyIndex] = useState(0);

  const journeys = [
    {
      id: 'journey-1',
      title: 'Journey 1: Algorithmic Sovereignty & Focus Modes',
      badge: 'Feed & Controls',
      tab: 'feed',
      icon: Compass,
      color: 'indigo',
      description: 'Switch between Deep Study, Flow State, and Serendipity Horizon. Adjust interest sliders and watch the feed reorder in real-time with zero surveillance.',
      actionLabel: 'Launch Journey 1: Test Feed Controls',
      targetFocusMode: 'serendipity_horizon'
    },
    {
      id: 'journey-2',
      title: 'Journey 2: Moderator Video Stitch Studio',
      badge: 'Video Co-Creation',
      tab: 'stitch',
      icon: Film,
      color: 'purple',
      description: 'Experience community video stitching: reorder timeline clips, verify contributor consent, trigger the FFmpeg stitch engine, and see synchronized on-screen credits.',
      actionLabel: 'Launch Journey 2: Open Stitch Studio'
    },
    {
      id: 'journey-3',
      title: 'Journey 3: Content Integrity & Bot Velocity Defense',
      badge: 'Trust & C2PA',
      tab: 'feed',
      icon: ShieldCheck,
      color: 'cyan',
      description: 'Inspect cryptographic C2PA v2.1 provenance manifests, review model disclosures, and analyze real-time bot velocity curves to suppress synthetic engagement.',
      actionLabel: 'Launch Journey 3: Inspect Trust Engine'
    },
    {
      id: 'journey-4',
      title: 'Journey 4: Age-Adaptive Child & Teen Safety',
      badge: 'Family Guard',
      tab: 'feed',
      icon: Baby,
      color: 'rose',
      description: 'Activate Kid Explorer Mode: observe 100% disabled DMs, blocked commercial funnels, locked sensitive content shields, and cross-device guardian pairing.',
      actionLabel: 'Launch Journey 4: Test Child Safety'
    },
    {
      id: 'journey-5',
      title: 'Journey 5: Admin Command Center & Architecture',
      badge: 'Operations & APIs',
      tab: 'admin',
      icon: Server,
      color: 'emerald',
      description: 'Inspect the live administrator operations center, quarantine Sybil botnet clusters, and test interactive REST APIs in the Modular Architecture Explorer.',
      actionLabel: 'Launch Journey 5: Open Admin Center'
    }
  ];

  const currentJourney = journeys[activeJourneyIndex];

  const handleLaunch = () => {
    onSelectJourney?.(currentJourney);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 bg-[#790B13] text-[#FFF0DC] px-4 py-2.5 rounded-full shadow-lg font-semibold text-xs hover:opacity-95 transition-opacity border border-[#FFF0DC]/30"
      >
        <Sparkles className="w-4 h-4" />
        <span>Demonstration of Key Journeys (Guided Tour)</span>
      </button>
    );
  }

  return (
    <div
      className="border border-[#FFF0DC]/30 rounded-2xl p-4 shadow-2xl mb-6 relative overflow-hidden animate-fade-in text-[#FFF0DC]"
      style={{
        background: 'radial-gradient(circle at 65% 45%, #a1121d 0%, #790B13 55%, #4f060b 100%)'
      }}
    >
      {/* Spider-Man Web & Concentric Rings Background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
      >
        {/* Top-left corner web */}
        <g stroke="#FFF0DC" strokeWidth="1" fill="none" opacity="0.65">
          <path d="M0,0 L140,45 M0,0 L110,95 M0,0 L65,130 M0,0 L20,150" />
          <path d="M40,0 Q35,28 0,40 M80,0 Q70,56 0,80 M120,0 Q105,84 0,120" />
        </g>
        {/* Bottom-right corner web */}
        <g stroke="#FFF0DC" strokeWidth="1" fill="none" opacity="0.65">
          <path d="M1200,220 L1060,175 M1200,220 L1090,125 M1200,220 L1135,90" />
          <path d="M1160,220 Q1165,192 1200,180 M1120,220 Q1130,164 1200,140 M1080,220 Q1095,136 1200,100" />
        </g>
        {/* Concentric radar rings */}
        <circle cx="820" cy="110" r="55" stroke="#FFF0DC" strokeWidth="0.8" fill="none" opacity="0.35" />
        <circle cx="820" cy="110" r="95" stroke="#FFF0DC" strokeWidth="0.8" fill="none" opacity="0.25" />
        <circle cx="820" cy="110" r="135" stroke="#FFF0DC" strokeWidth="0.6" fill="none" opacity="0.15" />
        {/* Glowing web-shooter strand */}
        <path d="M0,195 Q300,170 600,192 T1200,185" stroke="#FFF0DC" strokeWidth="2.2" fill="none" opacity="0.7" />
        <path d="M0,198 Q320,182 620,196 T1200,190" stroke="#FFF0DC" strokeWidth="1" fill="none" opacity="0.45" />
      </svg>

      <button
        onClick={() => setIsOpen(false)}
        className="absolute top-3 right-3 z-10 text-[#FFF0DC]/75 hover:text-[#FFF0DC] p-1"
        title="Minimize tour"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        
        {/* Left: Journey Header & Steps */}
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#FFF0DC]/15 text-[#FFF0DC] border border-[#FFF0DC]/30">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs font-semibold text-[#FFF0DC]">
              Interactive prototype walkthrough · Key evaluator journeys
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {journeys.map((j, idx) => (
              <button
                key={j.id}
                onClick={() => {
                  setActiveJourneyIndex(idx);
                  onSelectJourney?.(j);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                  activeJourneyIndex === idx
                    ? 'bg-[#FFF0DC] text-[#790B13] font-bold shadow-md'
                    : 'bg-[#56070d]/80 text-[#FFF0DC]/80 hover:text-[#FFF0DC] border border-[#FFF0DC]/20'
                }`}
              >
                <span>{idx + 1}. {j.badge}</span>
              </button>
            ))}
          </div>

          <p className="text-xs text-[#FFF0DC]/90 leading-relaxed max-w-3xl pt-1">
            <strong>{currentJourney.title}:</strong> {currentJourney.description}
          </p>
        </div>

        {/* Right: Action Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleLaunch}
            className="flex items-center gap-2 bg-[#FFF0DC] hover:bg-[#FFF0DC]/90 text-[#790B13] px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg transition-all hover:scale-105"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{currentJourney.actionLabel}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}

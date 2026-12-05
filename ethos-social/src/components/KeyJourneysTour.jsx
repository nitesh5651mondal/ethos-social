import React, { useEffect, useState } from 'react';
import {
  Compass,
  Film,
  ShieldCheck,
  Baby,
  Server,
  Play,
  X,
  ChevronRight
} from 'lucide-react';

const JOURNEYS = [
  {
    id: 'journey-1',
    title: 'Algorithmic Sovereignty & Focus Modes',
    badge: 'Feed & Controls',
    tab: 'feed',
    icon: Compass,
    accent: '#818cf8',
    description: 'Switch between Deep Study, Flow State, and Serendipity Horizon. Adjust interest sliders and watch the feed reorder in real-time with zero surveillance.',
    actionLabel: 'Launch Journey 1: Test Feed Controls',
    targetFocusMode: 'serendipity_horizon'
  },
  {
    id: 'journey-2',
    title: 'Moderator Video Stitch Studio',
    badge: 'Video Co-Creation',
    tab: 'stitch',
    icon: Film,
    accent: '#c084fc',
    description: 'Experience community video stitching: reorder timeline clips, verify contributor consent, trigger the FFmpeg stitch engine, and see synchronized on-screen credits.',
    actionLabel: 'Launch Journey 2: Open Stitch Studio'
  },
  {
    id: 'journey-3',
    title: 'Content Integrity & Bot Velocity Defense',
    badge: 'Trust & C2PA',
    tab: 'feed',
    icon: ShieldCheck,
    accent: '#22d3ee',
    description: 'Inspect cryptographic C2PA v2.1 provenance manifests, review model disclosures, and analyze real-time bot velocity curves to suppress synthetic engagement.',
    actionLabel: 'Launch Journey 3: Inspect Trust Engine'
  },
  {
    id: 'journey-4',
    title: 'Age-Adaptive Child & Teen Safety',
    badge: 'Family Guard',
    tab: 'feed',
    icon: Baby,
    accent: '#fb7185',
    description: 'Activate Kid Explorer Mode: observe 100% disabled DMs, blocked commercial funnels, locked sensitive content shields, and cross-device guardian pairing.',
    actionLabel: 'Launch Journey 4: Test Child Safety'
  },
  {
    id: 'journey-5',
    title: 'Admin Command Center & Architecture',
    badge: 'Operations & APIs',
    tab: 'admin',
    icon: Server,
    accent: '#34d399',
    description: 'Inspect the live administrator operations center, quarantine Sybil botnet clusters, and test interactive REST APIs in the Modular Architecture Explorer.',
    actionLabel: 'Launch Journey 5: Open Admin Center'
  }
];

export default function KeyJourneysTour({ isOpen = false, onClose, onSelectJourney }) {
  const [activeJourneyIndex, setActiveJourneyIndex] = useState(0);
  const close = () => onClose?.();

  const activeJourney = JOURNEYS[activeJourneyIndex];

  // Close on Escape while the drawer is open
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock background scroll while the drawer is open
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleSelect = (index) => {
    setActiveJourneyIndex(index);
    onSelectJourney?.(JOURNEYS[index]);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Slide-in sidebar (anchored to the left, under the header) */}
      <aside
        id="guided-tour-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Guided prototype walkthrough"
        aria-hidden={!isOpen}
        className={`fixed left-0 top-0 z-50 flex h-full w-full max-w-sm flex-col border-r border-[#FFF0DC]/20 text-[#FFF0DC] shadow-[16px_0_50px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'pointer-events-none -translate-x-full'
        }`}
        style={{
          background: 'radial-gradient(circle at 20% 0%, #a1121d 0%, #790B13 45%, #4f060b 100%)'
        }}
      >
        {/* Drawer header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#FFF0DC]/15 p-5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFF0DC]/55">
              Guided Walkthrough
            </span>
            <h2 className="mt-1.5 text-base font-bold leading-tight">Key Evaluator Journeys</h2>
            <p className="mt-1 text-[11px] leading-relaxed text-[#FFF0DC]/65">
              Five interactive paths through the prototype.
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            title="Close tour"
            className="rounded-lg p-1.5 text-[#FFF0DC]/70 transition-colors hover:bg-[#FFF0DC]/10 hover:text-[#FFF0DC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Journey list */}
        <div className="flex-1 overflow-y-auto p-4">
          <ol className="space-y-2">
            {JOURNEYS.map((journey, index) => {
              const Icon = journey.icon;
              const isActive = index === activeJourneyIndex;

              return (
                <li key={journey.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(index)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`group flex w-full gap-3 rounded-xl border px-3 py-3 text-left transition-all duration-200 ${
                      isActive
                        ? 'border-[#FFF0DC] bg-[#FFF0DC] text-[#56070d] shadow-lg'
                        : 'border-[#FFF0DC]/15 bg-[#56070d]/60 text-[#FFF0DC] hover:border-[#FFF0DC]/35 hover:bg-[#56070d]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        isActive ? 'bg-[#56070d] text-[#FFF0DC]' : 'bg-[#FFF0DC]/12 text-[#FFF0DC]'
                      }`}
                    >
                      {index + 1}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider ${
                          isActive ? 'text-[#790B13]/75' : 'text-[#FFF0DC]/60'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" style={{ color: isActive ? undefined : journey.accent }} />
                        {journey.badge}
                      </span>
                      <span className="mt-1 block text-[13px] font-semibold leading-snug">
                        {journey.title}
                      </span>
                      {isActive && (
                        <span className="mt-2 block text-[11px] leading-relaxed text-[#56070d]/80">
                          {journey.description}
                        </span>
                      )}
                    </span>

                    <ChevronRight
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isActive ? 'translate-x-0.5' : 'group-hover:translate-x-0.5'
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Action footer */}
        <div className="border-t border-[#FFF0DC]/15 bg-[#4f060b]/70 p-4">
          <button
            type="button"
            onClick={() => {
              onSelectJourney?.(activeJourney);
              close();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFF0DC] px-4 py-3 text-xs font-bold text-[#790B13] shadow-lg transition-all duration-200 hover:bg-white hover:shadow-xl active:scale-[0.98]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span className="truncate">{activeJourney.actionLabel}</span>
            <ChevronRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </aside>
    </>
  );
}

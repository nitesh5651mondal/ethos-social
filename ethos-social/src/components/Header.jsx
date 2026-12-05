import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Users,
  ShieldCheck,
  PlusCircle,
  Lock,
  Baby,
  User,
  GraduationCap,
  Compass,
  Film,
  Cpu,
  Settings,
  Newspaper,
  MessageCircle,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

const TABS = [
  { id: 'feed', label: 'Feed', icon: Compass, color: '#EF233C' },
  { id: 'stitch', label: 'Stitch Studio', icon: Film, color: '#F5F6F8' },
  { id: 'hubs', label: 'Hubs', icon: Users, color: '#EF233C' },
  { id: 'super_stack', label: 'Unpluger', icon: Newspaper, color: '#F5F6F8' },
  { id: 'transparency', label: 'Trust & Appeals', icon: ShieldCheck, color: '#EF233C' },
  { id: 'architecture', label: 'Architecture', icon: Cpu, color: '#F5F6F8' }
];
const ACTIVE_NAV_ICON_COLOR = '#790B13';
const INACTIVE_NAV_ICON_COLOR = '#E7B84B';

function initialsOf(user) {
  const source = user?.name || user?.handle || '';
  const cleaned = source.replace(/^@/, '').trim();
  if (!cleaned) return null;
  const parts = cleaned.split(/[\s._-]+/).filter(Boolean);
  return (parts[0]?.[0] || '') + (parts[1]?.[0] || '');
}

export default function Header({
  activeTab,
  setActiveTab,
  ageMode,
  setAgeMode,
  setIsCreatePostOpen,
  onOpenGuardianModal,
  onOpenPasskeyModal,
  onOpenDmModal,
  onOpenPresetsModal,
  onOpenGuidedTour,
  journeyCount = 5,
  liveConnected = false,
  currentUser = null,
  unreadAppealsCount = 0
}) {
  // 'profile' | 'menu' | null
  const [openPanel, setOpenPanel] = useState(null);
  const profileRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!openPanel) return;
    const handlePointerDown = (event) => {
      const inProfile = profileRef.current?.contains(event.target);
      const inMenu = menuRef.current?.contains(event.target);
      if (!inProfile && !inMenu) setOpenPanel(null);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpenPanel(null);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openPanel]);

  const goToTab = (tab, event) => {
    if (tab === activeTab) {
      setOpenPanel(null);
      return;
    }
    const icon = event?.currentTarget?.querySelector('svg');
    const bounds = (icon || event?.currentTarget)?.getBoundingClientRect();
    const origin = bounds
      ? { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 }
      : undefined;
    setActiveTab(tab, origin);
    setOpenPanel(null);
  };

  const runAction = (action) => {
    setOpenPanel(null);
    action?.();
  };

  const initials = initialsOf(currentUser);
  const ageLabel = ageMode === 'kid' ? 'Kid' : ageMode === 'teen' ? 'Teen' : 'Adult';

  return (
    <header
      className="sticky top-0 z-40 border-b border-[#FFF0DC]/20 text-[#FFF0DC] shadow-[0_4px_18px_rgba(54,0,7,0.24)] backdrop-blur-xl"
      style={{ background: 'linear-gradient(180deg, rgba(151,16,27,0.98) 0%, rgba(85,7,13,0.98) 100%)' }}
    >
      <div className="relative mx-auto flex min-h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* Brand */}
        <button
          type="button"
          onClick={(event) => goToTab('feed', event)}
          className="flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-2 transition-opacity hover:opacity-80"
        >
          <img
            src="/ethos-logo.jpg"
            alt="Ethos"
            className="h-8 w-8 rounded-[10px] border border-white/20 object-cover shadow-sm"
          />
          <span className="text-[15px] font-semibold leading-none tracking-tight text-[#FFF0DC]">
            Ethos
          </span>
        </button>

        {/* Primary navigation */}
        <nav aria-label="Primary navigation" className="hidden h-10 items-center gap-1 rounded-xl bg-[#3D0408]/45 p-1 ring-1 ring-inset ring-[#FFF0DC]/10 xl:flex">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={(event) => goToTab(tab.id, event)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] transition-all duration-150 ${
                  isActive
                    ? 'bg-[#FFF0DC] font-semibold text-[#790B13] shadow-[0_2px_10px_rgba(25,0,0,0.18)]'
                    : 'font-medium text-[#FFF0DC]/65 hover:bg-[#FFF0DC]/[0.08] hover:text-[#FFF0DC]'
                }`}
              >
                <Icon
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:-translate-y-px"
                  stroke={isActive ? ACTIVE_NAV_ICON_COLOR : INACTIVE_NAV_ICON_COLOR}
                  strokeWidth={2.4}
                  style={{ color: isActive ? ACTIVE_NAV_ICON_COLOR : INACTIVE_NAV_ICON_COLOR }}
                />
                <span>{tab.label}</span>
                {tab.id === 'transparency' && unreadAppealsCount > 0 && (
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right cluster: quiet actions + one identity block */}
        <div className="ml-auto flex shrink-0 items-center gap-1.5">

          {/* Components that used to fill the bar now live behind the menu on small screens */}
          <button
            type="button"
            onClick={() => setOpenPanel(openPanel === 'menu' ? null : 'menu')}
            aria-expanded={openPanel === 'menu'}
            aria-label="Open navigation menu"
            className="relative rounded-lg p-2 text-[#FFF0DC]/70 transition-colors hover:bg-[#FFF0DC]/[0.08] hover:text-[#FFF0DC] xl:hidden"
          >
            {openPanel === 'menu' ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>

          <button
            type="button"
            onClick={onOpenGuidedTour}
            title={`Guided tour — ${journeyCount} journeys`}
            aria-haspopup="dialog"
            className="relative rounded-lg p-2 text-[#FFF0DC]/70 transition-colors hover:bg-[#FFF0DC]/[0.08] hover:text-[#FFF0DC]"
          >
            <Sparkles className="h-4.5 w-4.5" />
            <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-300" />
          </button>

          <button
            type="button"
            onClick={() => setIsCreatePostOpen(true)}
            aria-label="Create a new post"
            className="ml-1 flex h-9 items-center gap-1.5 rounded-lg bg-[#FFF0DC] px-3.5 text-[13px] font-semibold text-[#790B13] shadow-[0_2px_10px_rgba(25,0,0,0.18)] transition-colors hover:bg-[#F4D8AF] sm:px-4"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">New Post</span>
          </button>

          {/* Identity block: avatar + My Posts + account actions */}
          <div className="relative ml-1.5" ref={profileRef}>
            <button
              type="button"
              onClick={() => setOpenPanel(openPanel === 'profile' ? null : 'profile')}
              aria-expanded={openPanel === 'profile'}
              aria-haspopup="menu"
              title={currentUser ? `${currentUser.name || currentUser.handle} — profile & my posts` : 'Profile & sign in'}
              className={`flex items-center gap-1.5 rounded-[12px] border p-0.5 pr-1.5 transition-colors ${
                openPanel === 'profile'
                ? 'border-[#EF233C]/35 bg-[#EF233C]/10'
                  : 'border-transparent hover:border-white/15 hover:bg-white/[0.06]'
              }`}
            >
              <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-[10px] bg-[#3D0408] text-[11px] font-bold uppercase tracking-wide text-[#FFF0DC] ring-1 ring-inset ring-[#FFF0DC]/30">
                {initials ? initials : <User className="h-4 w-4" />}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#FFF0DC]/50 transition-transform duration-200 ${
                  openPanel === 'profile' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openPanel === 'profile' && (
              <div
                role="menu"
                className="absolute right-0 top-[calc(100%+10px)] w-64 overflow-hidden rounded-2xl border border-[#FFF0DC]/20 bg-[#5A070C] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
              >
                <div className="flex items-center gap-2.5 px-2.5 pb-2.5 pt-2">
                                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#3D0408] text-[12px] font-bold uppercase text-[#FFF0DC] ring-1 ring-inset ring-[#FFF0DC]/25">
                    {initials ? initials : <User className="h-4 w-4" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold">
                      {currentUser?.name || currentUser?.handle || 'Guest'}
                    </span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#FFF0DC]/50">
                      {currentUser?.handle || 'Not signed in'}
                      {liveConnected && (
                        <span className="flex items-center gap-1 text-emerald-400/80">
                          <span className="h-1 w-1 rounded-full bg-emerald-400" />
                          live
                        </span>
                      )}
                    </span>
                  </span>
                </div>

                <div className="my-1 h-px bg-[#FFF0DC]/10" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={(event) => goToTab('my_posts', event)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13px] text-[#FFF0DC]/80 transition-colors hover:bg-[#FFF0DC]/[0.07] hover:text-[#FFF0DC]"
                >
                  <User className="h-4 w-4 text-[#FFF0DC]/45" />
                  My Posts
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => runAction(onOpenGuardianModal)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13px] text-[#FFF0DC]/80 transition-colors hover:bg-[#FFF0DC]/[0.07] hover:text-[#FFF0DC]"
                >
                  {ageMode === 'kid' ? (
                    <Baby className="h-4 w-4 text-rose-400/80" />
                  ) : ageMode === 'teen' ? (
                    <GraduationCap className="h-4 w-4 text-amber-300/80" />
                  ) : (
                    <Settings className="h-4 w-4 text-[#FFF0DC]/45" />
                  )}
                  <span className="flex-1">Family &amp; Safety</span>
                  <span className="text-[11px] text-[#FFF0DC]/40">{ageLabel}</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => runAction(onOpenPasskeyModal)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13px] text-[#FFF0DC]/80 transition-colors hover:bg-[#FFF0DC]/[0.07] hover:text-[#FFF0DC]"
                >
                  <Lock className="h-4 w-4 text-[#FFF0DC]/45" />
                  <span className="flex-1">Passkey &amp; Pre-Upload</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => runAction(onOpenPresetsModal)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13px] text-[#FFF0DC]/80 transition-colors hover:bg-[#FFF0DC]/[0.07] hover:text-[#FFF0DC]"
                >
                  <Sparkles className="h-4 w-4 text-[#FFF0DC]/45" />
                  Feed Presets
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => runAction(onOpenDmModal)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13px] text-[#FFF0DC]/80 transition-colors hover:bg-[#FFF0DC]/[0.07] hover:text-[#FFF0DC]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FFF0DC]/45" />
                  Direct Messages
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compact menu for narrow viewports */}
      {openPanel === 'menu' && (
        <div ref={menuRef} className="border-t border-[#FFF0DC]/15 bg-[#6B0A11] px-4 pb-3 pt-2 xl:hidden">
          <div className="grid grid-cols-2 gap-1">
            {[...TABS, { id: 'my_posts', label: 'My Posts', icon: User }].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={(event) => goToTab(tab.id, event)}
                  className={`flex min-h-11 items-center gap-2 rounded-xl px-3 py-2.5 text-left text-[13px] transition-colors ${
                    isActive
                    ? 'bg-[#FFF0DC] font-semibold text-[#790B13] ring-1 ring-inset ring-[#FFF0DC]'
                      : 'text-[#FFF0DC]/65 hover:bg-[#FFF0DC]/[0.06] hover:text-[#FFF0DC]'
                  }`}
                >
                  <Icon
                    className="h-4 w-4"
                    stroke={isActive ? ACTIVE_NAV_ICON_COLOR : INACTIVE_NAV_ICON_COLOR}
                    strokeWidth={2.4}
                    style={{ color: isActive ? ACTIVE_NAV_ICON_COLOR : INACTIVE_NAV_ICON_COLOR }}
                  />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

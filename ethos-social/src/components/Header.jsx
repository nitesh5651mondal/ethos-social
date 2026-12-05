import React from 'react';
import { 
  Sparkles, 
  Users, 
  ShieldCheck, 
  PlusCircle, 
  SlidersHorizontal, 
  Lock, 
  Baby, 
  User, 
  GraduationCap, 
  Compass,
  Radio,
  Film,
  Server,
  Cpu,
  Settings,
  Newspaper,
  MessageCircle
} from 'lucide-react';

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
  liveConnected = false,
  currentUser = null,
  unreadAppealsCount = 0
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#790B13] border-b border-[#FFF0DC]/25 text-[#FFF0DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 h-16">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveTab('feed')}
            className="flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <img
              src="/ethos-logo.jpg"
              alt="Ethos Logo"
              className="w-9 h-9 rounded-lg object-cover border border-[#FFF0DC]/20"
            />
            <div>
              <span className="font-bold text-lg tracking-tight text-[#FFF0DC] leading-none block">
                Ethos
              </span>
              <p className="text-[11px] text-[#FFF0DC]/65 hidden xl:block whitespace-nowrap">
                User-governed feed &amp; media studio
              </p>
            </div>
          </div>

          {/* Center Navigation Tabs */}
          <nav className="flex items-center gap-0.5 bg-[#221F22] p-1 rounded-xl border border-[#FFF0DC]/10 shrink-0">
            <button
              onClick={() => setActiveTab('feed')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all shrink-0 whitespace-nowrap ${
                activeTab === 'feed'
                  ? 'bg-[#FFF0DC] text-[#790B13] shadow-md font-bold'
                  : 'text-[#FFF0DC]/75 hover:text-[#FFF0DC] hover:bg-[#FFF0DC]/10'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Feed & Intent</span>
            </button>

            <button
              onClick={() => setActiveTab('stitch')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all shrink-0 whitespace-nowrap ${
                activeTab === 'stitch'
                  ? 'bg-[#FFF0DC] text-[#181618] font-semibold'
                  : 'text-[#FFF0DC]/75 hover:text-[#FFF0DC] hover:bg-[#FFF0DC]/10'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Stitch Studio</span>
            </button>

            <button
              onClick={() => setActiveTab('hubs')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all shrink-0 whitespace-nowrap ${
                activeTab === 'hubs'
                  ? 'bg-[#FFF0DC] text-[#790B13] shadow-md font-bold'
                  : 'text-[#FFF0DC]/75 hover:text-[#FFF0DC] hover:bg-[#FFF0DC]/10'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Hubs</span>
            </button>

            <button
              onClick={() => setActiveTab('my_posts')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all shrink-0 whitespace-nowrap ${
                activeTab === 'my_posts'
                  ? 'bg-[#FFF0DC] text-[#181618] font-semibold'
                  : 'text-[#FFF0DC]/75 hover:text-[#FFF0DC] hover:bg-[#FFF0DC]/10'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>My Posts</span>
            </button>

            <button
              onClick={() => setActiveTab('super_stack')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all shrink-0 whitespace-nowrap ${
                activeTab === 'super_stack'
                  ? 'bg-[#FFF0DC] text-[#181618] font-semibold'
                  : 'text-[#FFF0DC]/75 hover:text-[#FFF0DC] hover:bg-[#FFF0DC]/10'
              }`}
            >
              <Newspaper className="w-3.5 h-3.5" />
              <span>Unpluger</span>
            </button>

            <button
              onClick={() => setActiveTab('transparency')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all relative shrink-0 ${
                activeTab === 'transparency'
                  ? 'bg-[#FFF0DC] text-[#790B13] shadow-md font-bold'
                  : 'text-[#FFF0DC]/75 hover:text-[#FFF0DC] hover:bg-[#FFF0DC]/10'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Trust & Appeals</span>
              {unreadAppealsCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-amber-400 absolute -top-0.5 -right-0.5" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('architecture')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all shrink-0 whitespace-nowrap ${
                activeTab === 'architecture'
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30 font-semibold'
                  : 'text-[#FFF0DC]/75 hover:text-[#FFF0DC] hover:bg-[#FFF0DC]/10'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden xl:inline">Architecture & APIs</span>
              <span className="xl:hidden">APIs</span>
            </button>
          </nav>

          {/* Right Controls: Guardian & Profile */}
          <div className="flex items-center gap-2">
            
            {/* Guardian Console Quick Trigger */}
            <button
              onClick={onOpenGuardianModal}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                ageMode === 'kid'
                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-300 font-bold'
                  : ageMode === 'teen'
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 font-bold'
                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
              title="Open Family & Child Safety Guardian Console"
            >
              {ageMode === 'kid' ? (
                <Baby className="w-3.5 h-3.5 text-rose-400" />
              ) : ageMode === 'teen' ? (
                <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <User className="w-3.5 h-3.5 text-indigo-400" />
              )}
              <span className="capitalize">{ageMode}</span>
              <Settings className="w-3 h-3 text-[#FFF0DC]/75 ml-0.5" />
            </button>

            {/* DM Trigger */}
            <button
              onClick={onOpenDmModal}
              title="Direct Messages"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#221F22] border border-[#FFF0DC]/20 text-[#FFF0DC] hover:bg-[#FFF0DC]/10 text-xs font-medium transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden md:inline">DM</span>
            </button>

            {/* Passkey & Pre-Upload Check Trigger */}
            <button
              onClick={onOpenPasskeyModal}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#56070d] border border-[#FFF0DC]/25 text-xs font-medium text-[#FFF0DC] hover:bg-[#FFF0DC]/10 transition-all"
              title="Passkey Login & Pre-Upload Media Check"
            >
              <Lock className="w-3.5 h-3.5 text-emerald-300" />
              <span className="hidden md:inline">{currentUser ? currentUser.handle : 'Passkey'}</span>
            </button>

            {/* Shareable Feed Presets */}
            <button
              onClick={onOpenPresetsModal}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#56070d] border border-[#FFF0DC]/25 text-xs font-medium text-[#FFF0DC] hover:bg-[#FFF0DC]/10 transition-all"
              title="Shareable Feed Settings"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden lg:inline">Presets</span>
            </button>

            {/* Create Post Button */}
            <button
              onClick={() => setIsCreatePostOpen(true)}
              className="flex items-center gap-1.5 bg-[#FFF0DC] hover:bg-[#FFF0DC]/90 text-[#181618] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Post</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}

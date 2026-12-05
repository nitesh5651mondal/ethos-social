import React, { useState } from 'react';
import { 
  Users, 
  PlusCircle, 
  CheckCircle, 
  Clock, 
  Share2, 
  Scale, 
  BookOpen, 
  LayoutGrid, 
  Sparkles, 
  UserCheck, 
  Bot, 
  ThumbsUp, 
  ArrowRight, 
  ShieldCheck,
  Send,
  Lock,
  ChevronLeft
} from 'lucide-react';
import { CATEGORIES } from '../constants/categories';
import SynapseFolioTemplate from './SynapseFolioTemplate';

export default function CoCreationHubs({
  hubs,
  onApproveDraft,
  onSubmitHubDraft,
  setIsCreateHubOpen
}) {
  const [selectedHubId, setSelectedHubId] = useState(hubs[0]?.id || null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [draftSection, setDraftSection] = useState('New Working Chapter');
  const [draftAiType, setDraftAiType] = useState('human');
  const [isSubmittingDraft, setIsSubmittingDraft] = useState(false);

  const selectedHub = hubs.find(h => h.id === selectedHubId) || hubs[0];

  const handleDraftSubmit = (e) => {
    e.preventDefault();
    if (!draftTitle.trim() || !draftContent.trim() || !selectedHub) return;

    const newDraft = {
      id: `draft-${Date.now()}`,
      title: draftTitle.trim(),
      content: draftContent.trim(),
      author: {
        name: 'You (Citizen Contributor)',
        handle: '@you',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        reputation: 'Verified Human Member'
      },
      section: draftSection.trim(),
      submittedAt: 'Just now',
      approvalsCount: 1, // Author's endorsement
      rejectionsCount: 0,
      requiredApprovals: selectedHub.governance.thresholdVotes || 2,
      status: 'pending_review',
      aiProvenance: {
        type: draftAiType,
        label: draftAiType === 'human' ? 'Verified Human' : 'AI-Assisted'
      }
    };

    onSubmitHubDraft(selectedHub.id, newDraft);
    setDraftTitle('');
    setDraftContent('');
    setIsSubmittingDraft(false);
  };

  return (
    <div className="space-y-6">
      {/* Full Synapse Folio Blueprint Template (Ethos Co-Creation Hubs Edition) */}
      <div className="rounded-3xl overflow-hidden border border-[#3346D8]/40 shadow-2xl">
        <SynapseFolioTemplate
          height="540px"
          brand="ETHOS HUBS"
          playIntro={true}
          lead={["Co-Creation", { slot: "star" }, "safe spaces where", { box: "peer consensus" }, "governs.", { slot: "links" }]}
          body={["From open climate playbooks to", { slot: "eye" }, "verified research digests,", { slot: "coral" }, "communities co-produce knowledge."]}
          note="4 Governance Decisions: Invite • Peer Review • Arrange • CC Reuse"
          noteTag="CO-CREATION HUBS"
          essentially="Collaborative Safe Spaces & Co-Creation Hubs"
          projects={[
            { title: "Global Open Climate & Energy Transition Playbook 2026", kind: "Peer Consensus · CC BY-SA 4.0", year: "2026", blurb: "Community-reviewed clean energy microgrid blueprints, battery trials, and open policy briefs.", image: "p1.webp" },
            { title: "Open Civic AI & Provenance Standards", kind: "Governance · C2PA v2.1", year: "2026", blurb: "Shared attribution rules and cryptographic verification guides authored by independent researchers.", image: "p2.webp" },
            { title: "Youth-Safe Digital Commons", kind: "Safety · Guardian Tier", year: "2026", blurb: "Zero-commercial, educator-curated learning hubs with strict peer review.", image: "p3.webp" }
          ]}
          clients={[
            { name: "Peer Jury", work: "Consensus threshold (2/3 or 3/5) before publishing", year: "Live" },
            { name: "Open Licensing", work: "CC BY-SA 4.0 & CC0 1.0 multi-author attribution", year: "Verified" },
            { name: "Zero Surveillance", work: "Local-first participation with no behavioral tracking", year: "Active" }
          ]}
          closing="Build together."
          email="hubs@ethos.social"
          city="Global Commons"
        />
      </div>

      {/* Top Banner & Hub Selector */}
      <div
        className="border border-[#FFF0DC]/30 rounded-2xl p-5 shadow-xl relative overflow-hidden"
        style={{ background: 'radial-gradient(circle at 65% 45%, #a1121d 0%, #790B13 55%, #4f060b 100%)' }}
      >
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1200 220" preserveAspectRatio="none">
          <g stroke="#FFF0DC" strokeWidth="1" fill="none" opacity="0.65">
            <path d="M0,0 L140,45 M0,0 L110,95 M0,0 L65,130" />
            <path d="M40,0 Q35,28 0,40 M80,0 Q70,56 0,80 M120,0 Q105,84 0,120" />
            <path d="M1200,220 L1060,175 M1200,220 L1090,125 M1200,220 L1135,90" />
            <path d="M1160,220 Q1165,192 1200,180 M1120,220 Q1130,164 1200,140" />
          </g>
          <circle cx="880" cy="110" r="65" stroke="#FFF0DC" strokeWidth="0.8" fill="none" opacity="0.35" />
          <circle cx="880" cy="110" r="110" stroke="#FFF0DC" strokeWidth="0.6" fill="none" opacity="0.2" />
          <path d="M0,198 Q320,175 620,195 T1200,188" stroke="#FFF0DC" strokeWidth="2" fill="none" opacity="0.6" />
        </svg>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#FFF0DC]/15 text-[#FFF0DC] border border-[#FFF0DC]/30">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Collaborative Safe Spaces & Co-Creation Hubs
              </h2>
              <p className="text-xs text-[#FFF0DC]/75">
                Shared initiatives where participants vote on governance, review drafts, and arrange collective knowledge
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCreateHubOpen(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all hover:scale-[1.02]"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Hub</span>
          </button>
        </div>

        {/* Hubs Tab Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {hubs.map((hub) => {
            const isSelected = hub.id === selectedHubId;
            const categoryObj = CATEGORIES.find(c => c.id === hub.category) || {};
            return (
              <div
                key={hub.id}
                onClick={() => setSelectedHubId(hub.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-indigo-600/15 border-indigo-500 ring-1 ring-indigo-500/40 shadow-md'
                    : 'bg-[#56070d]/60 border-[#FFF0DC]/25 hover:border-[#FFF0DC]/30 hover:bg-[#790B13]/75'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#790B13] text-[#FFF0DC]/90 border border-[#FFF0DC]/25">
                    {categoryObj.name || hub.category}
                  </span>
                  <span className="text-[11px] text-[#FFF0DC]/75 flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#FFF0DC]" />
                    <span>{hub.participantsCount} participants</span>
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-100 line-clamp-1 mb-1">
                  {hub.title}
                </h3>
                <p className="text-xs text-[#FFF0DC]/75 line-clamp-2">
                  {hub.purpose}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Hub Deep-Dive */}
      {selectedHub && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Hub Overview Banner */}
          <div className="bg-[#790B13] border border-[#FFF0DC]/25 rounded-2xl overflow-hidden shadow-xl">
            <div className="h-32 sm:h-40 w-full relative bg-[#56070d]">
              <img
                src={selectedHub.coverImage}
                alt={selectedHub.title}
                className="w-full h-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
              
              <div className="absolute bottom-4 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/20 text-[#FFF0DC] border border-indigo-500/30">
                    Shared Topic: {selectedHub.topic}
                  </span>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                    {selectedHub.title}
                  </h1>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsSubmittingDraft(true)}
                    className="px-3.5 py-1.5 bg-[#FFF0DC] hover:bg-[#FFF0DC]/90 text-[#790B13] font-bold text-white rounded-lg text-xs font-semibold shadow-md transition-colors flex items-center gap-1.5"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Contribute Draft</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Governance Charter Matrix (Prompt Requirement) */}
            <div className="p-4 sm:p-5 bg-[#56070d]/60 border-t border-[#FFF0DC]/25">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#FFF0DC]/75 mb-3 flex items-center gap-2">
                <Scale className="w-4 h-4 text-[#FFF0DC]" />
                <span>Co-Decided Participant Governance Rules:</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {/* 1. Invited */}
                <div className="p-3 rounded-xl bg-[#790B13]/90 border border-[#FFF0DC]/25">
                  <div className="text-[#FFF0DC]/75 font-mono text-[11px] mb-1">1. How Invited</div>
                  <div className="font-semibold text-[#FFF0DC]">
                    {selectedHub.governance.invitationLabel}
                  </div>
                </div>

                {/* 2. Reviewed */}
                <div className="p-3 rounded-xl bg-[#790B13]/90 border border-[#FFF0DC]/25">
                  <div className="text-[#FFF0DC]/75 font-mono text-[11px] mb-1">2. How Reviewed</div>
                  <div className="font-semibold text-[#FFF0DC]">
                    {selectedHub.governance.reviewLabel}
                  </div>
                </div>

                {/* 3. Arranged */}
                <div className="p-3 rounded-xl bg-[#790B13]/90 border border-[#FFF0DC]/25">
                  <div className="text-[#FFF0DC]/75 font-mono text-[11px] mb-1">3. How Arranged</div>
                  <div className="font-semibold text-[#FFF0DC]">
                    {selectedHub.governance.arrangementLabel}
                  </div>
                </div>

                {/* 4. Reused */}
                <div className="p-3 rounded-xl bg-[#790B13]/90 border border-[#FFF0DC]/25">
                  <div className="text-[#FFF0DC]/75 font-mono text-[11px] mb-1">4. Reuse & Remix License</div>
                  <div className="font-semibold text-emerald-400">
                    {selectedHub.governance.reuseLabel}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Draft Submission Modal / Drawer */}
          {isSubmittingDraft && (
            <div className="bg-[#790B13] border border-indigo-500/40 rounded-2xl p-5 shadow-2xl animate-fade-in space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-[#FFF0DC]" />
                  <h3 className="font-bold text-sm text-white">
                    Submit New Contribution to Review Queue
                  </h3>
                </div>
                <button
                  onClick={() => setIsSubmittingDraft(false)}
                  className="text-[#FFF0DC]/75 hover:text-[#FFF0DC] text-xs"
                >
                  Cancel
                </button>
              </div>

              <form onSubmit={handleDraftSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="Contribution Title / Section Header..."
                    className="w-full bg-[#56070d] border border-[#FFF0DC]/25 rounded-xl px-3 py-2 text-xs text-[#FFF0DC] placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                  <input
                    type="text"
                    value={draftSection}
                    onChange={(e) => setDraftSection(e.target.value)}
                    placeholder="Target Chapter or Thematic Cluster..."
                    className="w-full bg-[#56070d] border border-[#FFF0DC]/25 rounded-xl px-3 py-2 text-xs text-[#FFF0DC] placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <textarea
                  required
                  rows={4}
                  value={draftContent}
                  onChange={(e) => setDraftContent(e.target.value)}
                  placeholder="Provide your verified research data, field results, code, or essay..."
                  className="w-full bg-[#56070d] border border-[#FFF0DC]/25 rounded-xl p-3 text-xs text-[#FFF0DC] placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-[#FFF0DC]/75">AI Declaration:</span>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="radio"
                        name="draftAi"
                        checked={draftAiType === 'human'}
                        onChange={() => setDraftAiType('human')}
                        className="accent-indigo-500"
                      />
                      <span className="text-[#FFF0DC]/90">100% Human</span>
                    </label>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="radio"
                        name="draftAi"
                        checked={draftAiType === 'ai_assisted'}
                        onChange={() => setDraftAiType('ai_assisted')}
                        className="accent-indigo-500"
                      />
                      <span className="text-[#FFF0DC]/90">AI Assisted</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#FFF0DC] hover:bg-[#FFF0DC]/90 text-[#790B13] font-bold text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit for Peer Consensus</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Section: Peer Review Queue (Where participants decide publication) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <h3 className="font-bold text-sm text-[#FFF0DC] uppercase tracking-wider">
                  Community Review Queue ({selectedHub.reviewQueue?.length || 0} Pending)
                </h3>
              </div>
              <span className="text-xs text-[#FFF0DC]/75 font-mono">
                Threshold: {selectedHub.governance.thresholdVotes || 2} Peer Approvals Needed
              </span>
            </div>

            {selectedHub.reviewQueue?.length === 0 ? (
              <div className="p-6 rounded-2xl bg-[#790B13]/75 border border-[#FFF0DC]/25 text-center text-xs text-[#FFF0DC]/75">
                All submitted contributions have achieved consensus and are published below!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedHub.reviewQueue.map((draft) => {
                  const needed = draft.requiredApprovals || 2;
                  const current = draft.approvalsCount || 0;
                  const progressPct = Math.min(100, (current / needed) * 100);

                  return (
                    <div
                      key={draft.id}
                      className="p-4 rounded-2xl bg-[#790B13] border border-[#FFF0DC]/25 space-y-3 shadow-lg"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <img
                            src={draft.author.avatar}
                            alt={draft.author.name}
                            className="w-7 h-7 rounded-full object-cover"
                          />
                          <div>
                            <div className="text-xs font-bold text-[#FFF0DC]">{draft.author.name}</div>
                            <div className="text-[10px] text-[#FFF0DC]/75">{draft.author.handle}</div>
                          </div>
                        </div>

                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#56070d] text-[#FFF0DC] border border-[#FFF0DC]/25">
                          {draft.section}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-bold text-sm text-slate-100 mb-1">{draft.title}</h4>
                        <p className="text-xs text-[#FFF0DC]/90 line-clamp-3 leading-relaxed">
                          {draft.content}
                        </p>
                      </div>

                      {/* AI Provenance Label */}
                      <div className="flex items-center gap-2 text-[11px] text-[#FFF0DC]/75 font-mono">
                        <span className="px-1.5 py-0.5 rounded bg-[#56070d] border border-[#FFF0DC]/25">
                          {draft.aiProvenance?.label || 'Verified Human'}
                        </span>
                        <span>•</span>
                        <span>{draft.submittedAt}</span>
                      </div>

                      {/* Approval Progress Bar & Vote Action */}
                      <div className="pt-2 border-t border-[#FFF0DC]/25/80 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#FFF0DC]/75">Peer Consensus Progress:</span>
                          <span className="font-mono font-bold text-emerald-400">
                            {current} / {needed} Approvals
                          </span>
                        </div>

                        <div className="w-full bg-[#56070d] h-2 rounded-full overflow-hidden border border-[#FFF0DC]/25">
                          <div
                            className="bg-emerald-500 h-full transition-all duration-300"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-1">
                          <button
                            onClick={() => onApproveDraft(selectedHub.id, draft.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow-md transition-colors"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>Cast Peer Approval ({needed - current} needed to merge)</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Section: Published Collaborative Digest / Canvas */}
          <div className="space-y-3 pt-4 border-t border-[#FFF0DC]/25">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <h3 className="font-bold text-sm text-[#FFF0DC] uppercase tracking-wider">
                  Live Published Collection ({selectedHub.publishedContributions?.length || 0} Sections)
                </h3>
              </div>
              <span className="text-xs text-emerald-400 font-mono">
                Licensed under {selectedHub.governance.reuseLicense}
              </span>
            </div>

            <div className="space-y-3">
              {selectedHub.publishedContributions?.map((pub) => (
                <div
                  key={pub.id}
                  className="p-4 sm:p-5 rounded-2xl bg-[#790B13] border border-[#FFF0DC]/25/90 shadow-md space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-[#FFF0DC] px-2 py-0.5 rounded bg-[#FFF0DC]/15 border border-[#FFF0DC]/30">
                      {pub.section}
                    </span>
                    <span className="text-xs text-[#FFF0DC]/75">
                      Published {pub.publishedAt}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white">
                    {pub.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-[#FFF0DC]/90 leading-relaxed">
                    {pub.content}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-[#FFF0DC]/25/80 text-xs text-[#FFF0DC]/75">
                    <div className="flex items-center gap-2">
                      <img
                        src={pub.author.avatar}
                        alt={pub.author.name}
                        className="w-5 h-5 rounded-full object-cover"
                      />
                      <span>Co-authored by <strong className="text-[#FFF0DC]">{pub.author.name}</strong></span>
                    </div>

                    <div className="flex items-center gap-1 font-mono text-emerald-400">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{pub.endorsements} endorsements</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

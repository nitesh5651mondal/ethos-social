import React, { useState } from 'react';
import { 
  X, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  ShieldCheck, 
  Scale, 
  Share2, 
  Lock, 
  BookOpen, 
  LayoutGrid, 
  Clock,
  Compass
} from 'lucide-react';
import { CATEGORIES } from '../constants/categories';

export default function CreateHubModal({
  isOpen,
  onClose,
  onSubmitHub
}) {
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [purpose, setPurpose] = useState('');
  const [category, setCategory] = useState('social_causes');
  const [invitationModel, setInvitationModel] = useState('open_public');
  const [reviewWorkflow, setReviewWorkflow] = useState('peer_consensus');
  const [arrangementLayout, setArrangementLayout] = useState('collaborative_digest');
  const [reuseLicense, setReuseLicense] = useState('CC_BY_SA_4.0');
  const [thresholdVotes, setThresholdVotes] = useState(2);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !topic.trim()) return;

    const invitationLabels = {
      open_public: 'Open Public Access (Anyone can contribute drafts)',
      vetted_topic_pass: 'Topic Pass Verified (Contributors hold topic credentials)',
      invite_only: 'Curated Working Group (Invitation by existing members)'
    };

    const reviewLabels = {
      peer_consensus: `Peer Consensus (${thresholdVotes} approvals required to merge)`,
      moderator_curated: 'Steward Curated (Reviewed by elected moderators)',
      open_post_review: 'Instant Publish with Community Challenge Window'
    };

    const layoutLabels = {
      collaborative_digest: 'Collaborative Digest (Thematic structured chapters)',
      thematic_board: 'Thematic Canvas (Categorized pinboards)',
      multimedia_gallery: 'Multimedia Gallery (Visual & audio showcases)',
      chronological_journal: 'Living Timeline Journal'
    };

    const licenseLabels = {
      'CC_BY_SA_4.0': 'Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA)',
      'CC0_PUBLIC_DOMAIN': 'CC0 1.0 Universal (Public Domain Dedication)',
      'NON_COMMERCIAL_REMIX': 'CC BY-NC 4.0 (Non-Commercial Remix)',
      'RESTRICTED_ATTRIBUTION': 'Collective Guild Attribution Only'
    };

    const newHub = {
      id: `hub-${Date.now()}`,
      title: title.trim(),
      topic: topic.trim(),
      purpose: purpose.trim() || 'Collaborative open inquiry and action.',
      category,
      secondaryCategory: 'learning',
      coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80',
      participantsCount: 1,
      creator: {
        name: 'You (Citizen Organizer)',
        handle: '@you'
      },
      governance: {
        invitationModel,
        invitationLabel: invitationLabels[invitationModel],
        reviewWorkflow,
        reviewLabel: reviewLabels[reviewWorkflow],
        thresholdVotes: Number(thresholdVotes),
        arrangementLayout,
        arrangementLabel: layoutLabels[arrangementLayout],
        reuseLicense,
        reuseLabel: licenseLabels[reuseLicense],
        aiPolicy: 'All assistive AI generation must include full prompt and model metadata'
      },
      reviewQueue: [],
      publishedContributions: []
    };

    onSubmitHub(newHub);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div 
        className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">
                Create Collaborative Co-Creation Space
              </h3>
              <p className="text-xs text-slate-400">
                You and participants decide how contributions are invited, reviewed, arranged, published, and reused
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[82vh] overflow-y-auto">
          
          {/* Hub Title & Topic */}
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Collaborative Space Title:
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Open Ocean Microplastic Filtration Blueprint"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Shared Topic & Scope:
              </label>
              <input
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Low-cost bio-absorbent filters for harbor runoff"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Shared Purpose & Charter:
              </label>
              <textarea
                rows={2}
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="Describe what we are building together, why it matters, and community norms..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Primary Pillar */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 block">
              Primary Pillar:
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* 4 Governance Decisions (Mandated by Prompt) */}
          <div className="border-t border-slate-800 pt-3 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
              <Scale className="w-4 h-4" />
              <span>Participant Governance Decisions:</span>
            </div>

            {/* 1. How Contributions are Invited */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <label className="text-xs font-semibold text-slate-200 block">
                1. How are contributions invited?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setInvitationModel('open_public')}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    invitationModel === 'open_public' ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="font-semibold">Open Public</div>
                  <div className="text-[10px] opacity-80">Anyone can draft</div>
                </button>

                <button
                  type="button"
                  onClick={() => setInvitationModel('vetted_topic_pass')}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    invitationModel === 'vetted_topic_pass' ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="font-semibold">Vetted Topic Pass</div>
                  <div className="text-[10px] opacity-80">Demonstrated domain interest</div>
                </button>

                <button
                  type="button"
                  onClick={() => setInvitationModel('invite_only')}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    invitationModel === 'invite_only' ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="font-semibold">Invite-Only Group</div>
                  <div className="text-[10px] opacity-80">Core curated guild</div>
                </button>
              </div>
            </div>

            {/* 2. How Contributions are Reviewed */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <label className="text-xs font-semibold text-slate-200 block">
                2. How are contributions reviewed before publishing?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setReviewWorkflow('peer_consensus')}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    reviewWorkflow === 'peer_consensus' ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="font-semibold">Peer Consensus</div>
                  <div className="text-[10px] opacity-80">Requires peer approvals</div>
                </button>

                <button
                  type="button"
                  onClick={() => setReviewWorkflow('moderator_curated')}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    reviewWorkflow === 'moderator_curated' ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="font-semibold">Steward Curated</div>
                  <div className="text-[10px] opacity-80">Reviewed by topic leads</div>
                </button>

                <button
                  type="button"
                  onClick={() => setReviewWorkflow('open_post_review')}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    reviewWorkflow === 'open_post_review' ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="font-semibold">Instant Merge</div>
                  <div className="text-[10px] opacity-80">Rapid challenge window</div>
                </button>
              </div>

              {reviewWorkflow === 'peer_consensus' && (
                <div className="flex items-center gap-2 pt-1 text-xs text-slate-400">
                  <span>Required peer approvals to merge:</span>
                  <select
                    value={thresholdVotes}
                    onChange={(e) => setThresholdVotes(Number(e.target.value))}
                    className="bg-slate-900 border border-slate-800 rounded px-2 py-0.5 text-slate-200"
                  >
                    <option value={2}>2 peer votes</option>
                    <option value={3}>3 peer votes</option>
                    <option value={5}>5 peer votes</option>
                  </select>
                </div>
              )}
            </div>

            {/* 3. How Contributions are Arranged */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <label className="text-xs font-semibold text-slate-200 block">
                3. How is published content arranged?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setArrangementLayout('collaborative_digest')}
                  className={`p-2 rounded-lg border text-center transition-all ${
                    arrangementLayout === 'collaborative_digest' ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 mx-auto mb-1 text-indigo-400" />
                  <div className="font-semibold text-[11px]">Digest Chapters</div>
                </button>

                <button
                  type="button"
                  onClick={() => setArrangementLayout('thematic_board')}
                  className={`p-2 rounded-lg border text-center transition-all ${
                    arrangementLayout === 'thematic_board' ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5 mx-auto mb-1 text-indigo-400" />
                  <div className="font-semibold text-[11px]">Thematic Board</div>
                </button>

                <button
                  type="button"
                  onClick={() => setArrangementLayout('multimedia_gallery')}
                  className={`p-2 rounded-lg border text-center transition-all ${
                    arrangementLayout === 'multimedia_gallery' ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 mx-auto mb-1 text-indigo-400" />
                  <div className="font-semibold text-[11px]">Media Gallery</div>
                </button>

                <button
                  type="button"
                  onClick={() => setArrangementLayout('chronological_journal')}
                  className={`p-2 rounded-lg border text-center transition-all ${
                    arrangementLayout === 'chronological_journal' ? 'bg-indigo-600/20 border-indigo-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 mx-auto mb-1 text-indigo-400" />
                  <div className="font-semibold text-[11px]">Timeline Log</div>
                </button>
              </div>
            </div>

            {/* 4. How Content is Reused */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <label className="text-xs font-semibold text-slate-200 block">
                4. Content reuse, licensing & remix permissions:
              </label>
              <select
                value={reuseLicense}
                onChange={(e) => setReuseLicense(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option value="CC_BY_SA_4.0">Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA)</option>
                <option value="CC0_PUBLIC_DOMAIN">CC0 1.0 Universal (Public Domain Dedication)</option>
                <option value="NON_COMMERCIAL_REMIX">CC BY-NC 4.0 (Non-Commercial Remix with Attribution)</option>
                <option value="RESTRICTED_ATTRIBUTION">Collective Guild Rights Reserved (Author attribution mandatory)</option>
              </select>
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-colors shadow-lg shadow-indigo-600/20"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Launch Governed Co-Creation Space</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

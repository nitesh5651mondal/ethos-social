import React from 'react';
import { 
  X, 
  HelpCircle, 
  Sliders, 
  ShieldCheck, 
  Lock, 
  Scale, 
  CheckCircle, 
  AlertTriangle,
  Sparkles,
  Bot
} from 'lucide-react';
import { CATEGORIES } from '../constants/categories';

export default function WhySeeingModal({
  post,
  onClose,
  interestWeights,
  serendipity,
  onTuneTopicDown,
  onMuteTag
}) {
  if (!post) return null;

  const primaryCat = CATEGORIES.find(c => c.id === post.category) || { name: post.category, accentColor: '#6366f1' };
  const userPrimaryWeight = interestWeights[post.category] || 0;
  const postPrimaryWeight = post.interests[post.category] || 0;
  const matchScore = Math.min(100, Math.round((userPrimaryWeight * 0.6) + (postPrimaryWeight * 0.4)));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div 
        className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">
                Algorithmic Explainability & Decision Provenance
              </h3>
              <p className="text-xs text-slate-400">
                Transparent breakdown of why this item appeared on your feed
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

        {/* Modal Body */}
        <div className="p-5 space-y-5 max-h-[80vh] overflow-y-auto">
          
          {/* Post Snippet */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs text-slate-400 mb-1 font-mono">Examining item:</div>
            <div className="font-semibold text-slate-200 text-sm">{post.title}</div>
            <div className="text-xs text-slate-400 mt-1">By {post.author.name} ({post.author.handle})</div>
          </div>

          {/* Mathematical Match Factors */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-indigo-400" />
              <span>Factor Attribution (Calculated Locally on Your Device):</span>
            </h4>

            {/* Factor 1: Interest Slider Match */}
            <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryCat.accentColor }} />
                  <span>Category Affinity: {primaryCat.name}</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  You allocated <strong className="text-slate-200">{userPrimaryWeight}%</strong> to {primaryCat.name}. This post contains {postPrimaryWeight}% {primaryCat.name} vector density.
                </p>
              </div>
              <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                +{matchScore} pts
              </span>
            </div>

            {/* Factor 2: Serendipity Injection */}
            {serendipity > 0 && (
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-200 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>Discovery & Serendipity Dial ({serendipity}%)</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Your discovery setting authorized surface exploration to introduce fresh ideas beyond your primary silo.
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-purple-400 bg-purple-500/10 px-2 py-1 rounded border border-purple-500/20">
                  +{Math.round(serendipity * 0.3)} pts
                </span>
              </div>
            )}

            {/* Factor 3: Human Verification & Trust Rating */}
            <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-slate-200 flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Author Trust & Sybil Defense Rating</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Author holds a trust score of {post.author.trustScore}/100. Bot cluster audit filtered non-human engagement bursts.
                </p>
              </div>
              <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded border border-cyan-500/20">
                Verified
              </span>
            </div>
          </div>

          {/* Zero Surveillance Verification */}
          <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
              <Lock className="w-4 h-4" />
              <span>Zero Surveillance Guarantee</span>
            </div>
            <p className="text-xs text-slate-300">
              This recommendation did <strong>NOT</strong> use cross-site tracking cookies, device finger-printing, microphone sniffing, private message analysis, or targeted advertising profiles.
            </p>
          </div>

          {/* Instant Control Actions */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-400">
              Take Immediate Control Over Similar Posts:
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  onTuneTopicDown(post.category);
                  onClose();
                }}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                <span>Reduce {primaryCat.name} weight by 10%</span>
              </button>

              {post.tags?.[0] && (
                <button
                  onClick={() => {
                    onMuteTag(post.tags[0]);
                    onClose();
                  }}
                  className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
                >
                  Mute #{post.tags[0]}
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-colors"
          >
            Got It
          </button>
        </div>

      </div>
    </div>
  );
}

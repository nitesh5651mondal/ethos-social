import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  ShieldCheck, 
  AlertTriangle, 
  DollarSign, 
  HelpCircle, 
  Heart, 
  MessageSquare, 
  Share2, 
  CheckCircle, 
  Radio, 
  Clock, 
  FileText, 
  Tag, 
  ChevronDown, 
  ChevronUp,
  Cpu,
  UserCheck,
  Send
} from 'lucide-react';
import { CATEGORIES } from '../constants/categories';

export default function PostCard({
  post,
  hideVanityMetrics,
  onOpenWhySeeing,
  onOpenReport,
  onOpenC2pa,
  onOpenBotVelocity,
  onLikePost
}) {
  const [showAiDetails, setShowAiDetails] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [isRevealed, setIsRevealed] = useState(!post.sensitiveShield);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([
    {
      id: 'c1',
      author: 'Marcus Vance',
      handle: '@safety_marcus',
      time: '1 hour ago',
      text: 'The open reproducible data methodology is a model for science communications.'
    }
  ]);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const categoryObj = CATEGORIES.find(c => c.id === post.category) || {
    name: post.category,
    color: 'indigo',
    badgeClass: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
  };

  const handleLike = () => {
    if (!isLiked) {
      setIsLiked(true);
      setLikeCount(prev => prev + 1);
      onLikePost?.(post.id);
    } else {
      setIsLiked(false);
      setLikeCount(prev => prev - 1);
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setComments([
      ...comments,
      {
        id: `c-${Date.now()}`,
        author: 'You (Citizen Contributor)',
        handle: '@you',
        time: 'Just now',
        text: commentText.trim()
      }
    ]);
    setCommentText('');
  };

  // Determine AI Provenance styling
  const getAiBadge = () => {
    const prov = post.aiProvenance;
    if (!prov) return null;

    if (prov.type === 'human') {
      return {
        icon: UserCheck,
        badgeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        label: prov.label || 'Verified Human'
      };
    }
    if (prov.type === 'ai_assisted') {
      return {
        icon: Sparkles,
        badgeClass: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        label: prov.label || 'AI-Assisted'
      };
    }
    return {
      icon: Bot,
      badgeClass: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      label: prov.label || 'Synthetic Media'
    };
  };

  const aiBadge = getAiBadge();
  const AiIcon = aiBadge?.icon || Bot;

  // Commercial Tag styling
  const getCommercialBadge = () => {
    const comm = post.commercialTransparency;
    if (!comm) return null;

    if (comm.type === 'organic') {
      return {
        text: comm.label || 'Organic',
        className: 'bg-slate-800 text-slate-300 border-slate-700'
      };
    }
    if (comm.type === 'affiliate') {
      return {
        text: 'Affiliate Disclosure',
        className: 'bg-amber-500/10 text-amber-400 border-amber-500/30'
      };
    }
    if (comm.type === 'sponsored') {
      return {
        text: 'Sponsored Content',
        className: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30'
      };
    }
    return {
      text: 'Hidden Ad Warning',
      className: 'bg-rose-500/15 text-rose-300 border-rose-500/30'
    };
  };

  const commBadge = getCommercialBadge();

  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900 p-3 shadow-lg transition-all duration-200 hover:border-slate-700/80 sm:rounded-2xl sm:p-5">
      
      {/* Top Meta Header: Author & Integrity Badges */}
      <div className="mb-3.5 flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-800"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-bold text-sm text-slate-100 hover:text-indigo-400 cursor-pointer transition-colors">
                {post.author.name}
              </span>
              <span className="break-all text-[11px] text-slate-400 sm:text-xs">{post.author.handle}</span>
              
              {/* Human / Organization Trust Badge */}
              {post.author.humanVerification === 'verified_human' && (
                <span className="text-[10px] flex items-center gap-1 font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" title="Verified Unique Human Account">
                  <UserCheck className="w-3 h-3" />
                  <span>Human</span>
                </span>
              )}
              {post.author.humanVerification === 'organization' && (
                <span className="text-[10px] flex items-center gap-1 font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" title="Verified Public Interest Organization">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Org</span>
                </span>
              )}
              {post.author.humanVerification === 'bot_flagged' && (
                <span className="text-[10px] flex items-center gap-1 font-mono px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-400 border border-rose-500/30 animate-pulse" title="High risk bot cluster detected">
                  <Radio className="w-3 h-3" />
                  <span>Suspected Bot</span>
                </span>
              )}
            </div>

            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
              <span>{post.createdAt}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{post.readingTimeMinutes}m read</span>
              </span>
              <span>•</span>
              <span className="font-mono text-emerald-400">
                Trust {post.author.trustScore}%
              </span>
            </div>
          </div>
        </div>

        {/* Category Badge */}
        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${categoryObj.badgeClass}`}>
          {categoryObj.name}
        </span>
      </div>

      {/* Title & Post Content */}
      <div className="mb-4">
        <h3 className="text-base sm:text-lg font-bold text-slate-100 mb-2 leading-snug">
          {post.title}
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
          {post.content}
        </p>

        {/* Stitched Video Player if post is a stitched reel */}
        {(post.stitchedVideoUrl || post.videoUrl) && (
          <div className="mt-3 rounded-xl overflow-hidden border border-purple-500/30 bg-black aspect-video relative group">
            <video
              src={post.stitchedVideoUrl || post.videoUrl}
              controls
              playsInline
              className="w-full h-full object-contain"
            />
            <div className="absolute top-2 left-2 pointer-events-none bg-slate-950/80 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-mono text-purple-300 border border-purple-500/20">
              Community Stitched Master Reel
            </div>
          </div>
        )}

        {/* Media image attachment if present */}
        {post.mediaUrl && !post.stitchedVideoUrl && (
          <div className="mt-3 rounded-xl overflow-hidden border border-slate-800 max-h-72 bg-slate-950">
            <img
              src={post.mediaUrl}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono text-slate-400 hover:text-slate-200 bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800 transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Content Integrity & Provenance Strip */}
      <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/90 space-y-2 mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          
          {/* AI Provenance Trigger */}
          {aiBadge && (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setShowAiDetails(!showAiDetails)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium transition-all ${aiBadge.badgeClass}`}
                title="Click to toggle quick disclosure preview"
              >
                <AiIcon className="w-3.5 h-3.5" />
                <span>{aiBadge.label}</span>
                {showAiDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
              <button
                onClick={() => onOpenC2pa?.(post)}
                className="px-2 py-1 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 text-[11px] font-mono transition-colors"
                title="Open full C2PA cryptographic provenance manifest"
              >
                Inspect C2PA
              </button>
            </div>
          )}

          {/* Commercial Transparency Badge */}
          {commBadge && (
            <span className={`text-[11px] px-2 py-0.5 rounded-lg border font-medium ${commBadge.className}`}>
              {commBadge.text}
            </span>
          )}

          {/* Popularity Authenticity Audit (Anti-Bot) */}
          {post.popularityAudit && (
            <button
              onClick={() => onOpenBotVelocity?.(post)}
              className="flex items-center gap-1.5 text-[11px] text-slate-300 font-mono bg-slate-900 hover:bg-slate-800 px-2 py-1 rounded border border-slate-700 transition-colors cursor-pointer"
              title="Click to inspect real-time Bot Velocity and Sybil cluster defense curve"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>{post.popularityAudit.organicReachPct}% Human Reach</span>
              <span className="text-cyan-400 text-[10px] underline ml-0.5">Audit</span>
            </button>
          )}
        </div>

        {/* Expanded C2PA Metadata Details */}
        {showAiDetails && post.aiProvenance && (
          <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 space-y-1 animate-fade-in font-mono bg-slate-900/40 p-2.5 rounded-lg">
            <div className="flex justify-between">
              <span className="text-slate-400">Model / Tool:</span>
              <span className="text-slate-200 font-bold">{post.aiProvenance.modelUsed}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Provenance Manifest:</span>
              <span className="text-indigo-400">{post.aiProvenance.c2paStatus}</span>
            </div>
            <p className="text-slate-400 font-sans mt-1 text-[11px]">
              {post.aiProvenance.disclosure}
            </p>
            <div className="pt-1 flex justify-end">
              <button
                onClick={() => onOpenC2pa?.(post)}
                className="text-indigo-400 hover:text-indigo-300 underline text-[11px] font-mono"
              >
                View Cryptographic Certificate & Manifest Ledger →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Community Credibility Note / Fact Check Card */}
      {post.credibilityNote?.hasNote && (
        <div className={`p-3.5 rounded-xl border mb-4 text-xs ${
          post.credibilityNote.status === 'disputed'
            ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
        }`}>
          <div className="flex items-center gap-2 font-bold mb-1">
            {post.credibilityNote.status === 'disputed' ? (
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            ) : (
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            )}
            <span>
              {post.credibilityNote.status === 'disputed' 
                ? 'Community Dispute & Consensus Warning' 
                : 'Community Verified Citations'}
            </span>
            <span className="text-[10px] ml-auto font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-current">
              {post.credibilityNote.consensusRatio}
            </span>
          </div>

          <p className="text-slate-300 mb-2 leading-relaxed">
            {post.credibilityNote.summary}
          </p>

          {post.credibilityNote.citations && (
            <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-400">
              <span className="text-slate-400">Sources:</span>
              {post.credibilityNote.citations.map((cite, i) => (
                <span key={i} className="text-indigo-300 underline cursor-pointer">
                  {cite}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Card Footer Actions & Explainability Triggers */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
        
        {/* Left: Engagement buttons with vanity protection */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            onClick={handleLike}
            className={`flex min-h-10 items-center gap-1.5 rounded-lg px-2 py-1 transition-colors ${
              isLiked ? 'text-rose-400 bg-rose-500/10' : 'hover:text-slate-200 hover:bg-slate-800'
            }`}
            title="Endorse this perspective"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            {hideVanityMetrics ? (
              <span>Resonant</span>
            ) : (
              <span className="font-mono">{likeCount}</span>
            )}
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex min-h-10 items-center gap-1.5 rounded-lg px-2 py-1 transition-colors hover:bg-slate-800 hover:text-slate-200"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="font-mono">{comments.length}</span>
            <span className="hidden sm:inline">Replies</span>
          </button>

          <button
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href);
              }
            }}
            className="flex min-h-10 items-center gap-1.5 rounded-lg px-2 py-1 transition-colors hover:bg-slate-800 hover:text-slate-200"
            title="Copy share link with privacy parameters"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>

        {/* Right: "Why am I seeing this?" & "Report / Question" */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onOpenWhySeeing(post)}
            className="flex min-h-10 items-center gap-1 rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 font-medium text-indigo-300 transition-colors hover:bg-indigo-500/20"
            title="Inspect algorithmic decision factors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Why this?</span>
          </button>

          <button
            onClick={() => onOpenReport(post)}
            className="flex min-h-10 items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-slate-400 transition-colors hover:bg-slate-700 hover:text-slate-200"
            title="Report, add community citation, or question claim"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            <span className="hidden sm:inline">Question/Report</span>
          </button>
        </div>

      </div>

      {/* Discussion Drawer */}
      {showComments && (
        <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-3 animate-fade-in">
          <div className="text-xs font-semibold text-slate-300 flex items-center justify-between">
            <span>Civil Discourse Sandbox ({comments.length} responses)</span>
            <span className="text-[10px] text-emerald-400 font-mono">Protected by Civil AI Filter</span>
          </div>

          <div className="space-y-2">
            {comments.map((c) => (
              <div key={c.id} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-slate-200">{c.author}</span>
                  <span className="text-slate-400 text-[10px]">{c.time}</span>
                </div>
                <p className="text-slate-300">{c.text}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddComment} className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Contribute constructive perspective or question..."
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5 text-sm text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:outline-none sm:text-xs"
            />
            <button
              type="submit"
              className="flex min-h-11 items-center justify-center gap-1 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 sm:min-h-9"
            >
              <Send className="w-3 h-3" />
              <span>Reply</span>
            </button>
          </form>
        </div>
      )}

    </article>
  );
}

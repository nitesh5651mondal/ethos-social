import React, { useState } from 'react';
import { 
  X, 
  Send, 
  Sparkles, 
  Bot, 
  UserCheck, 
  DollarSign, 
  Tag, 
  Baby, 
  Layers, 
  CheckCircle2,
  FileText
} from 'lucide-react';
import { CATEGORIES } from '../constants/categories';

export default function CreatePostModal({
  isOpen,
  onClose,
  onSubmitPost,
  hubs = []
}) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('learning');
  const [tags, setTags] = useState('open-source, technology');
  const [aiType, setAiType] = useState('human'); // 'human' | 'ai_assisted' | 'synthetic_genai'
  const [aiModelUsed, setAiModelUsed] = useState('');
  const [aiPromptDisclosure, setAiPromptDisclosure] = useState('');
  const [commercialType, setCommercialType] = useState('organic'); // 'organic' | 'sponsored' | 'affiliate'
  const [commercialDisclosure, setCommercialDisclosure] = useState('');
  const [ageRating, setAgeRating] = useState('all');
  const [selectedHubId, setSelectedHubId] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const parsedTags = tags
      .split(',')
      .map(t => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    // AI provenance object
    let aiProvenanceObj = {
      type: 'human',
      label: 'Verified Human Authored',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Direct human authoring with local cryptographic signature.',
      c2paStatus: 'Signed (C2PA v2.1 Local Manifest)'
    };

    if (aiType === 'ai_assisted') {
      aiProvenanceObj = {
        type: 'ai_assisted',
        label: `AI-Assisted (${aiModelUsed || 'LLM Tool'})`,
        badgeColor: 'amber',
        modelUsed: aiModelUsed || 'AI Editorial Assistant',
        disclosure: aiPromptDisclosure || 'Assisted with grammar, summarization, or translation.',
        c2paStatus: 'Signed (AI-Assisted Edit Spec)'
      };
    } else if (aiType === 'synthetic_genai') {
      aiProvenanceObj = {
        type: 'synthetic_genai',
        label: `Synthetic Media (${aiModelUsed || 'GenAI'})`,
        badgeColor: 'rose',
        modelUsed: aiModelUsed || 'Generative Diffusion / Language Model',
        disclosure: aiPromptDisclosure || 'Synthetic output created via prompt instructions.',
        c2paStatus: 'Cryptographically Watermarked (GenAI Synthesized)'
      };
    }

    // Commercial object
    let commercialObj = {
      type: 'organic',
      label: 'Organic Post',
      badgeColor: 'emerald',
      disclosure: 'Zero commercial sponsorships detected or declared.'
    };

    if (commercialType === 'sponsored') {
      commercialObj = {
        type: 'sponsored',
        label: 'Paid Sponsorship',
        badgeColor: 'indigo',
        disclosure: commercialDisclosure || 'Sponsored collaboration disclosed transparently.'
      };
    } else if (commercialType === 'affiliate') {
      commercialObj = {
        type: 'affiliate',
        label: 'Affiliate Links Included',
        badgeColor: 'amber',
        disclosure: commercialDisclosure || 'Contains affiliate referral commission link.'
      };
    }

    // Build the new post
    const newPost = {
      id: `post-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      author: {
        name: 'You (Citizen Creator)',
        handle: '@you',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        reputation: 'Citizen Member · High Trust',
        humanVerification: 'verified_human',
        trustScore: 98
      },
      category,
      secondaryCategory: 'technology',
      interests: {
        learning: category === 'learning' ? 70 : 15,
        technology: category === 'technology' ? 70 : 15,
        art: category === 'art' ? 70 : 10,
        sports: category === 'sports' ? 70 : 5,
        entertainment: category === 'entertainment' ? 70 : 10,
        personal: category === 'personal' ? 70 : 10,
        social_causes: category === 'social_causes' ? 70 : 10
      },
      tags: parsedTags,
      createdAt: 'Just now',
      likes: 1,
      shares: 0,
      commentsCount: 0,
      aiProvenance: aiProvenanceObj,
      commercialTransparency: commercialObj,
      credibilityNote: {
        hasNote: false,
        status: 'none'
      },
      popularityAudit: {
        organicReachPct: 100,
        botActivityFiltered: '0% automated bots',
        organicInteractions: 1
      },
      ageRating,
      readingTimeMinutes: Math.max(1, Math.round(content.split(' ').length / 150)),
      distractionLevel: 'low',
      coCreationTarget: selectedHubId || null
    };

    onSubmitPost(newPost);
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
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">
                Create Intentional & Transparent Post
              </h3>
              <p className="text-xs text-slate-400">
                Ethos requires clear disclosure of AI assistance and commercial interests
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
          
          {/* Post Title */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 block">
              Headline / Topic:
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Decentralized Water Desalination Prototypes in Coastal Chile"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Content Body */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 block">
              Body & Insights:
            </label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share thoughtful discoveries, methodologies, data or stories..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Category & Tags Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 block">
                Primary Interest Pillar:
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

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 block">
                Keywords / Tags (comma separated):
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="clean-tech, open-science"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* AI Provenance Declaration (Mandatory Ethical Transparency) */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-indigo-400" />
              <label className="text-xs font-bold uppercase tracking-wider text-slate-200">
                AI Media & Text Transparency Declaration
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <label className={`p-2.5 rounded-xl border text-center cursor-pointer transition-all ${
                aiType === 'human' ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}>
                <input
                  type="radio"
                  name="aiType"
                  value="human"
                  checked={aiType === 'human'}
                  onChange={() => setAiType('human')}
                  className="hidden"
                />
                <UserCheck className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <div className="text-xs font-semibold">100% Human</div>
                <div className="text-[10px] opacity-80">No generative synthesis</div>
              </label>

              <label className={`p-2.5 rounded-xl border text-center cursor-pointer transition-all ${
                aiType === 'ai_assisted' ? 'bg-amber-500/15 border-amber-500/50 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}>
                <input
                  type="radio"
                  name="aiType"
                  value="ai_assisted"
                  checked={aiType === 'ai_assisted'}
                  onChange={() => setAiType('ai_assisted')}
                  className="hidden"
                />
                <Sparkles className="w-4 h-4 mx-auto mb-1 text-amber-400" />
                <div className="text-xs font-semibold">AI Assisted</div>
                <div className="text-[10px] opacity-80">Editing / Summary / Code</div>
              </label>

              <label className={`p-2.5 rounded-xl border text-center cursor-pointer transition-all ${
                aiType === 'synthetic_genai' ? 'bg-rose-500/15 border-rose-500/50 text-rose-300' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}>
                <input
                  type="radio"
                  name="aiType"
                  value="synthetic_genai"
                  checked={aiType === 'synthetic_genai'}
                  onChange={() => setAiType('synthetic_genai')}
                  className="hidden"
                />
                <Bot className="w-4 h-4 mx-auto mb-1 text-rose-400" />
                <div className="text-xs font-semibold">Synthetic GenAI</div>
                <div className="text-[10px] opacity-80">Generated media / text</div>
              </label>
            </div>

            {aiType !== 'human' && (
              <div className="space-y-2 pt-1 animate-fade-in">
                <input
                  type="text"
                  value={aiModelUsed}
                  onChange={(e) => setAiModelUsed(e.target.value)}
                  placeholder="Tool / Model Name (e.g., Midjourney v6, Claude 3.7, Custom Local Llama)"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="text"
                  value={aiPromptDisclosure}
                  onChange={(e) => setAiPromptDisclosure(e.target.value)}
                  placeholder="Optional disclosure / prompt notes for readers..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            )}
          </div>

          {/* Commercial Intent Transparency */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <label className="text-xs font-bold uppercase tracking-wider text-slate-200">
                Commercial Relationship Disclosure
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <label className={`p-2 rounded-xl border text-center cursor-pointer transition-all ${
                commercialType === 'organic' ? 'bg-indigo-600/15 border-indigo-500/50 text-indigo-300' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}>
                <input
                  type="radio"
                  name="commType"
                  value="organic"
                  checked={commercialType === 'organic'}
                  onChange={() => setCommercialType('organic')}
                  className="hidden"
                />
                <div className="font-semibold">Organic</div>
                <div className="text-[10px] opacity-80">Zero financial ties</div>
              </label>

              <label className={`p-2 rounded-xl border text-center cursor-pointer transition-all ${
                commercialType === 'affiliate' ? 'bg-amber-500/15 border-amber-500/50 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}>
                <input
                  type="radio"
                  name="commType"
                  value="affiliate"
                  checked={commercialType === 'affiliate'}
                  onChange={() => setCommercialType('affiliate')}
                  className="hidden"
                />
                <div className="font-semibold">Affiliate Links</div>
                <div className="text-[10px] opacity-80">Commission on sales</div>
              </label>

              <label className={`p-2 rounded-xl border text-center cursor-pointer transition-all ${
                commercialType === 'sponsored' ? 'bg-rose-500/15 border-rose-500/50 text-rose-300' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}>
                <input
                  type="radio"
                  name="commType"
                  value="sponsored"
                  checked={commercialType === 'sponsored'}
                  onChange={() => setCommercialType('sponsored')}
                  className="hidden"
                />
                <div className="font-semibold">Sponsored</div>
                <div className="text-[10px] opacity-80">Brand compensation</div>
              </label>
            </div>
          </div>

          {/* Age Appropriateness */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            <span className="text-slate-300 font-semibold flex items-center gap-1.5">
              <Baby className="w-3.5 h-3.5 text-indigo-400" />
              <span>Audience Suitability:</span>
            </span>
            <select
              value={ageRating}
              onChange={(e) => setAgeRating(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-slate-200 rounded-lg px-2.5 py-1 focus:outline-none"
            >
              <option value="all">All Audiences (Suitable for youth)</option>
              <option value="teen_plus">Teen+ (Contains complex topics)</option>
              <option value="adult_only">Adult Only (Mature/Intensive)</option>
            </select>
          </div>

          {/* Footer Submit */}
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
              <Send className="w-3.5 h-3.5" />
              <span>Publish with Cryptographic Provenance</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

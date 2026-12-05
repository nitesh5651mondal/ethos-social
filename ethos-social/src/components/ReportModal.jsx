import React, { useState } from 'react';
import { 
  X, 
  AlertTriangle, 
  Bot, 
  DollarSign, 
  HelpCircle, 
  ShieldAlert, 
  Send, 
  Baby, 
  Radio, 
  CheckCircle2,
  FileQuestion
} from 'lucide-react';

export default function ReportModal({
  post,
  onClose,
  onSubmitReport
}) {
  const [selectedReason, setSelectedReason] = useState('deceptive_ai');
  const [details, setDetails] = useState('');
  const [citationUrl, setCitationUrl] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!post) return null;

  const reasons = [
    {
      id: 'deceptive_ai',
      label: 'Undisclosed AI or Synthetic Deepfake',
      desc: 'Synthetic or AI-altered media presented without mandatory C2PA provenance transparency.',
      icon: Bot,
      color: 'rose'
    },
    {
      id: 'hidden_commercial',
      label: 'Hidden Advertising or Covert Commercial Funnel',
      desc: 'Undeclared affiliate link, stealth sponsored product pitch, or commercial astroturfing.',
      icon: DollarSign,
      color: 'amber'
    },
    {
      id: 'false_information',
      label: 'False Information / Disinformation Claim',
      desc: 'Demonstrably inaccurate factual, medical, historical, or scientific claims.',
      icon: HelpCircle,
      color: 'rose'
    },
    {
      id: 'fake_account_bots',
      label: 'Fake Account / Bot Swarm Manipulation',
      desc: 'Coordinated automated behavior, artificial popularity inflation, or impersonation.',
      icon: Radio,
      color: 'cyan'
    },
    {
      id: 'child_safety',
      label: 'Child Safety Concern',
      desc: 'Predatory behavior, unsafe challenges, or content unsuitable for young explorers.',
      icon: Baby,
      color: 'amber'
    },
    {
      id: 'harmful_harassment',
      label: 'Harmful Content or Harassment',
      desc: 'Direct harassment, bullying, hate speech, or incitement of violence.',
      icon: ShieldAlert,
      color: 'rose'
    },
    {
      id: 'question_claim',
      label: 'Question Claim (Propose Community Note / Citation)',
      desc: 'Add context, missing nuance, or peer-reviewed counter-citations without censorship.',
      icon: FileQuestion,
      color: 'indigo'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const reasonObj = reasons.find(r => r.id === selectedReason);
    onSubmitReport({
      id: `rep-${Date.now()}`,
      targetPostId: post.id,
      targetTitle: post.title,
      targetAuthor: post.author.handle,
      reportedBy: 'You (Citizen Auditor)',
      reportedAt: 'Just now',
      category: selectedReason,
      categoryLabel: reasonObj?.label || 'Community Inquiry',
      details,
      citationUrl,
      status: 'under_community_review',
      statusLabel: 'Under Community Peer Review',
      statusColor: 'amber',
      communityVotes: {
        agreeViolation: 1,
        disagreeViolation: 0
      },
      actionTaken: 'Flag registered in Transparency Center; automated bot probe dispatched.',
      appealAvailable: true,
      transparencyLog: [
        { time: 'Just now', event: `User reported under: ${reasonObj?.label}` },
        { time: 'Just now', event: details ? `Context note provided: "${details}"` : 'Pending peer tribunal triage.' }
      ]
    });

    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div 
        className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">
                Report or Question Content
              </h3>
              <p className="text-xs text-slate-400">
                Ethos uses transparent, community-verifiable adjudication — not secret censorship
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

        {isSubmitted ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-100">
              Inquiry Filed Transparently
            </h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Your inquiry has been logged in the public <strong>Trust & Transparency Center</strong>. You can follow the audit trail and community consensus in real time.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
            {/* Post Target Snippet */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
              <span className="text-slate-400 font-mono">Flagging: </span>
              <span className="text-slate-200 font-semibold">{post.title}</span>
              <span className="text-slate-400"> ({post.author.handle})</span>
            </div>

            {/* Select Reason */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                Select Concern Category:
              </label>

              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {reasons.map((r) => {
                  const Icon = r.icon;
                  const isChecked = selectedReason === r.id;
                  return (
                    <label
                      key={r.id}
                      className={`flex items-start gap-3 p-2.5 rounded-xl border cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-indigo-600/15 border-indigo-500/50 text-white'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:bg-slate-800/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="reportReason"
                        checked={isChecked}
                        onChange={() => setSelectedReason(r.id)}
                        className="mt-0.5 accent-indigo-500"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold flex items-center gap-1.5 text-slate-200">
                          <Icon className="w-3.5 h-3.5 text-indigo-400" />
                          <span>{r.label}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">{r.desc}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Additional Context / Citation Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 block">
                Context / Explanation (Optional):
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Explain the discrepancy, forensic artifacts noticed, or why context is missing..."
                rows={2}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Verification Link / Counter-Source */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 block">
                Verifying Evidence or Counter-Citation Link:
              </label>
              <input
                type="text"
                value={citationUrl}
                onChange={(e) => setCitationUrl(e.target.value)}
                placeholder="e.g. https://zenodo.org/... or public scientific registry"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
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
                className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold transition-colors shadow-lg shadow-rose-600/20"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit to Public Tribunal</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}

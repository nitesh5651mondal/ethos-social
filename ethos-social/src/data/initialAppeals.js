export const INITIAL_APPEALS = [
  {
    id: 'rep-101',
    targetPostId: 'post-7',
    targetTitle: 'BREAKING: Revolutionary Miraculous Metabolism Tea Melts 15kg in 3 Days!',
    targetAuthor: '@alpha_bot_network_88',
    reportedBy: 'You (Citizen Auditor)',
    reportedAt: '15 minutes ago',
    category: 'harmful_disinformation',
    categoryLabel: 'Unsubstantiated Health Disinformation & Hidden Scam Ad',
    status: 'quarantined_under_review',
    statusLabel: 'Quarantined (92% Bot Engagement Suppressed)',
    statusColor: 'amber',
    communityVotes: {
      agreeViolation: 488,
      disagreeViolation: 4
    },
    actionTaken: 'Demoted in algorithmic distribution, warning banner attached, referred to Public Appeals Tribunal for bot cluster decommissioning.',
    appealAvailable: true,
    transparencyLog: [
      { time: '14 min ago', event: 'Automated Bot Frequency Analysis flagged coordinated retweet swarm (8,200 requests from 14 IP clusters).' },
      { time: '12 min ago', event: 'Community Credibility Note verified zero peer-reviewed clinical citations.' },
      { time: '10 min ago', event: 'Commercial Shield identified disguised affiliate funnel lacking mandatory FTC/EU transparency tokens.' }
    ]
  },
  {
    id: 'rep-102',
    targetPostId: 'post-5',
    targetTitle: 'Synthetic Deep-Scan: "Leaked" Video of New Fusion Reactor Is 100% Generative Video',
    targetAuthor: '@truth_forensics',
    reportedBy: 'Anonymous User',
    reportedAt: '2 days ago',
    category: 'question_claim',
    categoryLabel: 'Questioning Claim Accuracy',
    status: 'resolved_upheld',
    statusLabel: 'Upheld as Accurate Forensic Research',
    statusColor: 'emerald',
    communityVotes: {
      agreeViolation: 12,
      disagreeViolation: 560
    },
    actionTaken: 'Post confirmed as peer-verified synthetic media debunk. Badged as High Trust Educational.',
    appealAvailable: false,
    transparencyLog: [
      { time: '2 days ago', event: 'Reporter questioned whether audio was genuinely synthetic or compressed analogue line noise.' },
      { time: '1 day ago', event: 'Independent acoustic lab at CNRS France uploaded spectrogram confirming synthetic diffusion artifacting.' },
      { time: '1 day ago', event: 'Consensus panel closed report with "Upheld as Accurate".' }
    ]
  }
];

export const TRANSPARENCY_SYSTEM_STATS = {
  totalAuditedPostsToday: 14820,
  syntheticMediaIdentified: 2419,
  botClustersDismantled: 34,
  hiddenAdsUnmasked: 182,
  userAppealsGrantedRatio: '31% overturned on human community review',
  averageExplainabilityLatencyMs: 12,
  zeroDataTrackingVerified: '100% Local-First Interest Vectoring'
};

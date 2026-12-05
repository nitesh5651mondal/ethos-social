export const FOCUS_MODES = [
  {
    id: 'deep_learning',
    name: 'Deep Study & Science',
    shortName: 'Deep Study',
    icon: 'GraduationCap',
    badgeColor: 'indigo',
    description: 'Suppresses viral memes & clickbait; enforces chapter pacing, citation checks, and long-form research.',
    defaultWeights: {
      learning: 50,
      technology: 35,
      art: 10,
      sports: 0,
      entertainment: 0,
      personal: 5,
      social_causes: 15
    },
    serendipity: 25,
    hideVanityMetrics: false,
    useChapterPagination: true,
    aiFilter: 'all',
    themeAccent: 'indigo'
  },
  {
    id: 'flow_state',
    name: 'Flow State & Zen',
    shortName: 'Flow / Zen',
    icon: 'Sparkles',
    badgeColor: 'emerald',
    description: 'Eliminates ALL vanity metrics (zero numbers), suppresses alerts, provides clean visual calm.',
    defaultWeights: {
      learning: 25,
      technology: 20,
      art: 30,
      sports: 10,
      entertainment: 5,
      personal: 10,
      social_causes: 10
    },
    serendipity: 20,
    hideVanityMetrics: true,
    useChapterPagination: true,
    aiFilter: 'all',
    themeAccent: 'emerald'
  },
  {
    id: 'serendipity_horizon',
    name: 'Serendipity Horizon',
    shortName: 'Serendipity',
    icon: 'Compass',
    badgeColor: 'cyan',
    description: 'Breaks filter bubbles by actively introducing cross-disciplinary bridges and diverse non-toxic viewpoints.',
    defaultWeights: {
      learning: 20,
      technology: 15,
      art: 25,
      sports: 15,
      entertainment: 10,
      personal: 15,
      social_causes: 20
    },
    serendipity: 85,
    hideVanityMetrics: false,
    useChapterPagination: true,
    aiFilter: 'all',
    themeAccent: 'cyan'
  },
  {
    id: 'creative_jam',
    name: 'Creative Jam & Co-Creation',
    shortName: 'Creative Jam',
    icon: 'Layers',
    badgeColor: 'amber',
    description: 'Surfaces community hubs, CC-licensed assets, collaborative reels, and video stitching challenges.',
    defaultWeights: {
      learning: 15,
      technology: 20,
      art: 45,
      sports: 5,
      entertainment: 15,
      personal: 10,
      social_causes: 10
    },
    serendipity: 45,
    hideVanityMetrics: false,
    useChapterPagination: false,
    aiFilter: 'all',
    themeAccent: 'amber'
  },
  {
    id: 'guardian_safe',
    name: 'Family & Guardian Guard',
    shortName: 'Guardian Guard',
    icon: 'ShieldCheck',
    badgeColor: 'rose',
    description: 'Restricted safe exploration with sensitive content shielding, locked unvetted DMs, and screen-time bounds.',
    defaultWeights: {
      learning: 40,
      technology: 20,
      art: 25,
      sports: 15,
      entertainment: 0,
      personal: 0,
      social_causes: 10
    },
    serendipity: 15,
    hideVanityMetrics: true,
    useChapterPagination: true,
    aiFilter: 'human_only',
    themeAccent: 'rose'
  }
];

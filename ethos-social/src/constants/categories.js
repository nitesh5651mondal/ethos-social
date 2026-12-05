export const CATEGORIES = [
  {
    id: 'learning',
    name: 'Learning',
    icon: 'GraduationCap',
    color: 'emerald',
    badgeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    accentColor: '#10b981',
    description: 'Science, history, research papers, self-improvement, tutorials'
  },
  {
    id: 'technology',
    name: 'Technology',
    icon: 'Cpu',
    color: 'cyan',
    badgeClass: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    accentColor: '#06b6d4',
    description: 'Open source, computing, clean energy, space exploration, software'
  },
  {
    id: 'art',
    name: 'Art & Design',
    icon: 'Palette',
    color: 'purple',
    badgeClass: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    accentColor: '#a855f7',
    description: 'Digital art, typography, architecture, traditional media, music'
  },
  {
    id: 'sports',
    name: 'Sports & Movement',
    icon: 'Trophy',
    color: 'amber',
    badgeClass: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    accentColor: '#f59e0b',
    description: 'Athletics, outdoor expeditions, climbing, teamwork, wellness'
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    icon: 'Film',
    color: 'pink',
    badgeClass: 'bg-pink-500/10 text-pink-400 border-pink-500/30',
    accentColor: '#ec4899',
    description: 'Cinema, gaming, interactive storytelling, humor, music reviews'
  },
  {
    id: 'personal',
    name: 'Personal Stories',
    icon: 'BookOpen',
    color: 'indigo',
    badgeClass: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    accentColor: '#6366f1',
    description: 'Lived experiences, reflections, memoirs, community essays'
  },
  {
    id: 'social_causes',
    name: 'Social Causes',
    icon: 'HeartHandshake',
    color: 'rose',
    badgeClass: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    accentColor: '#f43f5e',
    description: 'Community initiatives, environmental justice, human rights, civic action'
  }
];

export const PRESET_MODES = [
  {
    id: 'balanced',
    name: 'Balanced Discovery',
    description: 'Even distribution across all chosen interests with healthy variety',
    icon: 'Compass',
    weights: {
      learning: 20,
      technology: 20,
      art: 15,
      sports: 10,
      entertainment: 10,
      personal: 10,
      social_causes: 15
    },
    serendipity: 35
  },
  {
    id: 'deep_study',
    name: 'Deep Learning & Tech',
    description: 'Zero entertainment distraction; focused on science, code, and academic growth',
    icon: 'Brain',
    weights: {
      learning: 55,
      technology: 35,
      art: 5,
      sports: 0,
      entertainment: 0,
      personal: 0,
      social_causes: 5
    },
    serendipity: 10
  },
  {
    id: 'creative_studio',
    name: 'Creative Studio',
    description: 'Inspiring design, architecture, digital media and personal craft',
    icon: 'Sparkles',
    weights: {
      learning: 15,
      technology: 15,
      art: 50,
      sports: 0,
      entertainment: 10,
      personal: 10,
      social_causes: 0
    },
    serendipity: 40
  },
  {
    id: 'civic_impact',
    name: 'Civic Impact & Action',
    description: 'Grassroots movements, environmental stewardship and shared causes',
    icon: 'Flame',
    weights: {
      learning: 20,
      technology: 10,
      art: 0,
      sports: 0,
      entertainment: 0,
      personal: 20,
      social_causes: 50
    },
    serendipity: 25
  },
  {
    id: 'serendipity_lounge',
    name: 'Serendipity Horizon',
    description: 'Maximum exposure to contrasting, cross-disciplinary viewpoints',
    icon: 'Radio',
    weights: {
      learning: 15,
      technology: 15,
      art: 15,
      sports: 15,
      entertainment: 15,
      personal: 10,
      social_causes: 15
    },
    serendipity: 85
  }
];

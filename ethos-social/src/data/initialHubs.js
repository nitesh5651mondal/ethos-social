export const INITIAL_HUBS = [
  {
    id: 'hub-1',
    title: 'Global Open Climate & Energy Transition Playbook 2026',
    topic: 'Decarbonization, Micro-grids & Community Solar Solutions',
    purpose: 'Co-creating open blueprints for municipal clean energy transition, neighborhood battery banks, and heat pump retrofits without proprietary vendor lock-in.',
    category: 'social_causes',
    secondaryCategory: 'technology',
    coverImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&auto=format&fit=crop&q=80',
    participantsCount: 384,
    creator: {
      name: 'Elena Rostova & Climate Commons Collective',
      handle: '@climate_commons'
    },
    governance: {
      invitationModel: 'vetted_topic_pass', // 'open_public' | 'vetted_topic_pass' | 'invite_only'
      invitationLabel: 'Topic Pass Verified (Open to verified practitioners & community advocates)',
      reviewWorkflow: 'peer_consensus', // 'peer_consensus' | 'moderator_curated' | 'open_post_review'
      reviewLabel: 'Community Peer Consensus (Requires 3 positive peer reviews to publish)',
      thresholdVotes: 3,
      arrangementLayout: 'collaborative_digest', // 'thematic_board' | 'chronological_journal' | 'collaborative_digest' | 'multimedia_gallery'
      arrangementLabel: 'Collaborative Digest (Structured thematic chapters)',
      reuseLicense: 'CC_BY_SA_4.0',
      reuseLabel: 'Creative Commons Attribution-ShareAlike 4.0 International',
      aiPolicy: 'AI-assisted analysis allowed; must disclose models and raw validation source'
    },
    reviewQueue: [
      {
        id: 'draft-101',
        title: 'Micro-Grid Inverter Schematics for Residential Battery Clusters',
        content: 'Technical schematics and firmware configurations for open-hardware bidirectional inverters. Tested safely under ISO 12100 safety margins for low-voltage residential storage.',
        author: {
          name: 'Kavita Patel',
          handle: '@kavita_hw',
          avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80',
          reputation: 'Electrical Engineer · Verified Human'
        },
        section: 'Chapter 2: Hardware Architecture',
        submittedAt: '3 hours ago',
        approvalsCount: 2,
        rejectionsCount: 0,
        requiredApprovals: 3,
        status: 'pending_review',
        aiProvenance: {
          type: 'human',
          label: 'Human Engineer Authored'
        }
      },
      {
        id: 'draft-102',
        title: 'Municipal Permitting Checklist for US and EU Neighborhoods',
        content: 'Standardized checklist of regulatory hurdles, zoning permits, and grid interconnection forms for non-profit energy collectives.',
        author: {
          name: 'Lars Lindqvist',
          handle: '@lars_law',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
          reputation: 'Environmental Law Researcher'
        },
        section: 'Chapter 4: Legal & Permitting',
        submittedAt: '5 hours ago',
        approvalsCount: 1,
        rejectionsCount: 0,
        requiredApprovals: 3,
        status: 'pending_review',
        aiProvenance: {
          type: 'ai_assisted',
          label: 'AI-Assisted Comparative Legal Table (Manually Validated)'
        }
      }
    ],
    publishedContributions: [
      {
        id: 'pub-1',
        title: 'Executive Summary: Why Decentralized Energy Sovereignty Matters',
        content: 'Centralized utilities face severe grid congestion. By clustering localized distributed energy resources (DERs) with community ownership, neighborhoods achieve 99.98% resilience while cutting household energy expenditures by 42%.',
        author: {
          name: 'Elena Rostova',
          handle: '@elena_materials',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
        },
        section: 'Chapter 1: Foundations',
        publishedAt: '2 days ago',
        endorsements: 142
      },
      {
        id: 'pub-2',
        title: 'Battery Safety Standards & Fire Mitigation for Urban Garages',
        content: 'Thermal runaway prevention protocols, safe sodium chemistry comparisons, and ventilation blueprints verified by municipal fire safety officers.',
        author: {
          name: 'Marcus Vance',
          handle: '@safety_marcus',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
        },
        section: 'Chapter 3: Safety Standards',
        publishedAt: '1 day ago',
        endorsements: 98
      }
    ]
  },
  {
    id: 'hub-2',
    title: 'Generative AI Provenance & Ethical Attribution Standards',
    topic: 'C2PA Metadata, Synthetic Media Transparency & Creator Rights',
    purpose: 'Drafting an open protocol for human creator consent, opt-out crawler registries, and transparent synthetic media watermarking.',
    category: 'technology',
    secondaryCategory: 'learning',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    participantsCount: 512,
    creator: {
      name: 'Open Truth Consortium',
      handle: '@truth_forensics'
    },
    governance: {
      invitationModel: 'open_public',
      invitationLabel: 'Open to All Participants (Open invite with transparent audit)',
      reviewWorkflow: 'moderator_curated',
      reviewLabel: 'Curator & Working Group Stewardship (Reviewed by elected stewards)',
      thresholdVotes: 2,
      arrangementLayout: 'thematic_board',
      arrangementLabel: 'Thematic Canvas & Working Pinboards',
      reuseLicense: 'CC0_PUBLIC_DOMAIN',
      reuseLabel: 'CC0 1.0 Universal (Public Domain Dedication)',
      aiPolicy: 'Generative content must include full seed, prompt, and tamper-evident C2PA manifest'
    },
    reviewQueue: [
      {
        id: 'draft-201',
        title: 'Cryptographic Signing Protocol for Independent Photojournalists',
        content: 'Hardware-enclave signing proposal for cameras and mobile devices ensuring end-to-end provenance from capture to social distribution.',
        author: {
          name: 'Sora Tanaka',
          handle: '@sora_lens',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
          reputation: 'Documentary Photographer'
        },
        section: 'Hardware Standards',
        submittedAt: '1 hour ago',
        approvalsCount: 1,
        rejectionsCount: 0,
        requiredApprovals: 2,
        status: 'pending_review',
        aiProvenance: {
          type: 'human',
          label: 'Human Authored'
        }
      }
    ],
    publishedContributions: [
      {
        id: 'pub-201',
        title: 'Universal Synthetic Nutrition Label Proposal (Draft v1.4)',
        content: 'Establishing standardized 4-tier visual indicators for social media feeds: Human Crafted, AI-Assisted Edit, Fully Synthetic Generation, and Manipulated/Parody.',
        author: {
          name: 'Open Truth Forensics',
          handle: '@truth_forensics',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
        },
        section: 'Standards & Policy',
        publishedAt: '3 days ago',
        endorsements: 320
      }
    ]
  },
  {
    id: 'hub-3',
    title: 'Indie Game Narrative Anthology: Tales of the Silent Archipelago',
    topic: 'Collaborative Worldbuilding, Interactive Lore & Soundtrack Stems',
    purpose: 'A shared creative world where independent writers, pixel artists, and sound designers co-produce interconnected vignettes for an open-source adventure game.',
    category: 'art',
    secondaryCategory: 'entertainment',
    coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
    participantsCount: 165,
    creator: {
      name: 'Maya Lin & Studio Kroma',
      handle: '@maya_indie'
    },
    governance: {
      invitationModel: 'open_public',
      invitationLabel: 'Open Creative Jam (Anyone can contribute worldbuilding vignettes)',
      reviewWorkflow: 'peer_consensus',
      reviewLabel: 'Peer Consensus (Requires 2 peer endorsements from guild members)',
      thresholdVotes: 2,
      arrangementLayout: 'multimedia_gallery',
      arrangementLabel: 'Interactive Multimedia Story Gallery',
      reuseLicense: 'NON_COMMERCIAL_REMIX',
      reuseLabel: 'CC BY-NC 4.0 (Non-Commercial Remix with Attribution)',
      aiPolicy: 'Human voice and original artwork prioritized; assistive tools must be declared'
    },
    reviewQueue: [],
    publishedContributions: [
      {
        id: 'pub-301',
        title: 'The Cartographer of Obsidian Reef',
        content: 'Vignette introducing Master Osei, who charts currents using phosphorescent deep-sea jellyfish migration patterns instead of stars.',
        author: {
          name: 'Maya Lin',
          handle: '@maya_indie',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
        },
        section: 'Character Vignettes',
        publishedAt: '4 days ago',
        endorsements: 84
      }
    ]
  }
];

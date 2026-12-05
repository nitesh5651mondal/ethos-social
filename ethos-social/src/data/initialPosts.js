export const INITIAL_POSTS = [
  {
    id: 'post-1',
    title: 'Solid-State Sodium Batteries Achieve 800 Wh/kg in Open Lab Trials',
    content: 'Our university lab just validated ambient-temperature solid-state sodium ion cycling over 4,000 cycles with zero dendrite formation. Because sodium is abundant and non-toxic, this could slash grid-scale storage costs by 68% without rare-earth mineral mining bottlenecks.',
    author: {
      name: 'Dr. Elena Rostova',
      handle: '@elena_materials',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      reputation: 'Verified Academic · Materials Science',
      humanVerification: 'verified_human',
      trustScore: 98
    },
    category: 'learning',
    secondaryCategory: 'technology',
    interests: {
      learning: 60,
      technology: 40,
      art: 0,
      sports: 0,
      entertainment: 0,
      personal: 0,
      social_causes: 20
    },
    tags: ['battery-tech', 'clean-energy', 'open-science', 'materials'],
    createdAt: '2 hours ago',
    likes: 1240,
    shares: 312,
    commentsCount: 84,
    aiProvenance: {
      type: 'human',
      label: 'Verified Human Authored',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Authored directly by human researcher with cryptographically signed lab token.',
      c2paStatus: 'Signed (C2PA v2.1 Manifest: SHA256 verified)'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Organic Research',
      badgeColor: 'emerald',
      disclosure: 'No commercial sponsorships or affiliate links detected. Non-profit lab grant funded.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'Corroborated by independent preprint replication from ETH Zürich and raw data repository on Zenodo.',
      citations: ['Zenodo DOI: 10.5281/zenodo.94821', 'ETH Materials Preprint #441'],
      consensusRatio: '98% Verified by 241 peer reviewers'
    },
    popularityAudit: {
      organicReachPct: 97,
      botActivityFiltered: '3% coordinated bot pings quarantined',
      organicInteractions: 1204
    },
    ageRating: 'all',
    readingTimeMinutes: 3,
    distractionLevel: 'low',
    coCreationTarget: null
  },
  {
    id: 'post-2',
    title: 'Generative Architecture: Bio-Algorithmic Pavilion for Urban Pollinators',
    content: 'We integrated local micro-climate thermal modeling with generative 3D algorithmic Voronoi meshes to create vertical pocket sanctuaries for native wild bees. The structure is 3D printed with algae-derived calcium carbonate that naturally captures ambient moisture.',
    mediaUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80',
    mediaType: 'image',
    author: {
      name: 'Studio Kroma',
      handle: '@kroma_design',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      reputation: 'Design Collective',
      humanVerification: 'verified_human',
      trustScore: 94
    },
    category: 'art',
    secondaryCategory: 'technology',
    interests: {
      learning: 20,
      technology: 40,
      art: 60,
      sports: 0,
      entertainment: 0,
      personal: 10,
      social_causes: 30
    },
    tags: ['biodesign', 'computational-art', 'urbanism', 'bees'],
    createdAt: '4 hours ago',
    likes: 850,
    shares: 198,
    commentsCount: 42,
    aiProvenance: {
      type: 'ai_assisted',
      label: 'AI-Assisted 3D Mesh Optimization',
      badgeColor: 'amber',
      modelUsed: 'Rhino Grasshopper + Bespoke ML Voronoi Solver',
      disclosure: 'Geometric mesh stress-distribution calculations were optimized using open algorithmic solver; physical installation and concept fully human authored.',
      c2paStatus: 'Signed (Assisted Design Spec)'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Public Art Project',
      badgeColor: 'emerald',
      disclosure: 'Commissioned by Copenhagen Green Urban Initiative; open-source hardware license.'
    },
    credibilityNote: {
      hasNote: false,
      status: 'none'
    },
    popularityAudit: {
      organicReachPct: 95,
      botActivityFiltered: '5% synthetic clicks suppressed',
      organicInteractions: 808
    },
    ageRating: 'all',
    readingTimeMinutes: 2,
    distractionLevel: 'low'
  },
  {
    id: 'post-3',
    title: 'How Our Neighborhood Reclaimed 4 Vacant Lots Into a Solar Community Kitchen',
    content: 'Two years ago, this corner was a dumping ground. Today, forty families cook communal dinners and cultivate 600kg of heirloom vegetables every season. Here is the open municipal legal playbook we used to secure the land trust lease without corporate developers intervening.',
    author: {
      name: 'Marcus & Maria Chen',
      handle: '@commons_kitchen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      reputation: 'Community Organizer',
      humanVerification: 'verified_human',
      trustScore: 99
    },
    category: 'social_causes',
    secondaryCategory: 'personal',
    interests: {
      learning: 25,
      technology: 0,
      art: 10,
      sports: 0,
      entertainment: 0,
      personal: 45,
      social_causes: 60
    },
    tags: ['community-trust', 'mutual-aid', 'urban-garden', 'civic'],
    createdAt: '6 hours ago',
    likes: 2150,
    shares: 740,
    commentsCount: 132,
    aiProvenance: {
      type: 'human',
      label: '100% Human Lived Experience',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'First-person personal documentary narrative, no generative synthesis.',
      c2paStatus: 'Verified Author Identity via Civic WebAuthn'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Non-Commercial Grassroots',
      badgeColor: 'emerald',
      disclosure: 'Zero monetization, zero trackers, open downloadable PDF toolkit.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'Public municipal registry confirms land trust status granted under City Ordinance #418-B.',
      citations: ['Municipal Registry Parcel ID #9102-K', 'Civic Commons Charter'],
      consensusRatio: '99% Community Trust Score'
    },
    popularityAudit: {
      organicReachPct: 98,
      botActivityFiltered: '2% automated spam excluded',
      organicInteractions: 2107
    },
    ageRating: 'all',
    readingTimeMinutes: 4,
    distractionLevel: 'low'
  },
  {
    id: 'post-4',
    title: 'Ultra-Distance Trail Philosophy: What 160km in the Pyrenees Teaches About Mental Fatigue',
    content: 'At kilometer 110 at 2:00 AM in the rain, your brain stops processing ego or speed. All that remains is rhythm: breath, cadence, the circle of headlamp illumination. Here is what neurological heart-rate variability logging revealed about self-doubt vs physical exhaustion.',
    author: {
      name: 'Tariq Al-Mansoor',
      handle: '@tariq_trails',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      reputation: 'Endurance Athlete & Biomechanics Coach',
      humanVerification: 'verified_human',
      trustScore: 92
    },
    category: 'sports',
    secondaryCategory: 'personal',
    interests: {
      learning: 30,
      technology: 10,
      art: 0,
      sports: 65,
      entertainment: 10,
      personal: 40,
      social_causes: 0
    },
    tags: ['ultrarunning', 'endurance', 'mindset', 'biomechanics'],
    createdAt: '8 hours ago',
    likes: 920,
    shares: 110,
    commentsCount: 38,
    aiProvenance: {
      type: 'human',
      label: 'Verified Human Athlete',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Raw biometric telemetry data paired with personal reflective journal.',
      c2paStatus: 'Signed Garmin Health Telemetry log'
    },
    commercialTransparency: {
      type: 'affiliate',
      label: 'Contains Affiliate Links',
      badgeColor: 'amber',
      disclosure: 'Post references specific trail shoes with affiliate commission links. Marked transparently under Ethos Commercial Shield.'
    },
    credibilityNote: {
      hasNote: false,
      status: 'none'
    },
    popularityAudit: {
      organicReachPct: 91,
      botActivityFiltered: '9% bot scraping and follower inflation quarantined',
      organicInteractions: 837
    },
    ageRating: 'all',
    readingTimeMinutes: 3,
    distractionLevel: 'low'
  },
  {
    id: 'post-5',
    title: 'Synthetic Deep-Scan: "Leaked" Video of New Fusion Reactor Is 100% Generative Video',
    content: 'A viral 45-second clip claiming to show "spontaneous ignition at Tokamak Lab Beta" has been circulating on other platforms. Our community forensics team isolated temporal jitter artifacts, inconsistent electromagnetic reflection vectors, and zero acoustic Doppler shift matching real reactor housings. Here is the forensic breakdown.',
    author: {
      name: 'Open Truth Forensics',
      handle: '@truth_forensics',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      reputation: 'Verified Investigative Consortium',
      humanVerification: 'organization',
      trustScore: 99
    },
    category: 'technology',
    secondaryCategory: 'learning',
    interests: {
      learning: 50,
      technology: 50,
      art: 0,
      sports: 0,
      entertainment: 0,
      personal: 0,
      social_causes: 30
    },
    tags: ['deepfake-debunk', 'synthetic-media', 'ai-forensics', 'c2pa'],
    createdAt: '10 hours ago',
    likes: 3410,
    shares: 1220,
    commentsCount: 215,
    aiProvenance: {
      type: 'synthetic_genai',
      label: 'Analyzes Synthetic / Deepfake Artifacts',
      badgeColor: 'rose',
      modelUsed: 'Debunking Sora/Runway Gen-3 synthetic clip',
      disclosure: 'Exposes altered footage using open frame-by-frame latent frequency analysis.',
      c2paStatus: 'Forensic Proof Attached'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Public Interest Investigation',
      badgeColor: 'emerald',
      disclosure: 'Independent non-profit watchdog report.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'Confirmed synthetic by both ITER public communications and French National Energy Directorate.',
      citations: ['ITER Lab Statement (Ref #2026-FUS)', 'Spectrogram analysis Zenodo #9012'],
      consensusRatio: '100% Forensic Consensus'
    },
    popularityAudit: {
      organicReachPct: 96,
      botActivityFiltered: '4% disinformation astroturf bots intercepted',
      organicInteractions: 3274
    },
    ageRating: 'all',
    readingTimeMinutes: 4,
    distractionLevel: 'low'
  },
  {
    id: 'post-6',
    title: 'Interactive Audio Theatre: The Mystery of the Lighthouse at Finisterre',
    content: 'Listen to an experimental 3D binaural narrative where listeners vote on character moral dilemmas in real-time. Sound effects recorded using hydrophones submerged in Brittany coastal swells, combined with dynamic string quartet improvisation.',
    author: {
      name: 'Acoustic Loom Collective',
      handle: '@acousticloom',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      reputation: 'Indie Audio Drama Guild',
      humanVerification: 'verified_human',
      trustScore: 91
    },
    category: 'entertainment',
    secondaryCategory: 'art',
    interests: {
      learning: 10,
      technology: 20,
      art: 40,
      sports: 0,
      entertainment: 60,
      personal: 10,
      social_causes: 0
    },
    tags: ['binaural', 'interactive-fiction', 'audio-art', 'storytelling'],
    createdAt: '12 hours ago',
    likes: 710,
    shares: 88,
    commentsCount: 31,
    aiProvenance: {
      type: 'human',
      label: 'Human Voice Actors & Spatial Foley',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Performed by Equity-registered voice actors; zero AI synthetic voice cloning used.',
      c2paStatus: 'Signed Audio Waveform'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Community Supported Fiction',
      badgeColor: 'emerald',
      disclosure: 'Supported entirely by voluntary tip jars. No programmatic ad insertions.'
    },
    credibilityNote: {
      hasNote: false,
      status: 'none'
    },
    popularityAudit: {
      organicReachPct: 98,
      botActivityFiltered: '2% bot traffic',
      organicInteractions: 696
    },
    ageRating: 'teen_plus',
    readingTimeMinutes: 2,
    distractionLevel: 'medium'
  },
  {
    id: 'post-7',
    title: 'BREAKING: Revolutionary Miraculous Metabolism Tea Melts 15kg in 3 Days!',
    content: 'Secret ancient alpine herbal formula that doctors DO NOT want you to see! Clinically proven by top European doctors to reprogram fat cells overnight without diet or exercise. Order now for exclusive 80% discount before supplies run out!',
    author: {
      name: 'SlimAlpha Global',
      handle: '@alpha_bot_network_88',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      reputation: 'High Risk Account · Suspicious Cluster',
      humanVerification: 'bot_flagged',
      trustScore: 12
    },
    category: 'entertainment',
    secondaryCategory: 'personal',
    interests: {
      learning: 0,
      technology: 0,
      art: 0,
      sports: 10,
      entertainment: 30,
      personal: 10,
      social_causes: 0
    },
    tags: ['miracle-cure', 'diet', 'secret', 'health-scam'],
    createdAt: '1 hour ago',
    likes: 8900,
    shares: 4200,
    commentsCount: 610,
    aiProvenance: {
      type: 'synthetic_genai',
      label: 'Undisclosed AI Synthetic Copy & Stock Fabrication',
      badgeColor: 'rose',
      modelUsed: 'Automated Bot Spammer / LLM Pitch Generator',
      disclosure: 'High probability automated generative copywriting; avatar is an AI-generated face (GAN StyleGAN3 detected).',
      c2paStatus: 'Unsigned / Spoofed Metadata'
    },
    commercialTransparency: {
      type: 'undisclosed_pitch_detected',
      label: 'Undeclared Hidden Affiliate Scheme',
      badgeColor: 'rose',
      disclosure: 'Ethos Trust Guard flagged undisclosed commercial funnel, misleading health claims, and hidden tracking redirects.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'disputed',
      summary: 'Medical consensus warning: There is zero clinical evidence. Health regulatory agencies (FDA/EMA) have banned similar unverified adulterated compounds for cardiovascular risks.',
      citations: ['Medical Board Advisory #991', 'Consensus Nutrition Fact-Check'],
      consensusRatio: '99% Community Dispute Rate'
    },
    popularityAudit: {
      organicReachPct: 8,
      botActivityFiltered: '92% Coordinated Bot Farm Engagement Detected and Suppressed',
      organicInteractions: 712
    },
    ageRating: 'adult_only',
    readingTimeMinutes: 1,
    distractionLevel: 'high',
    flaggedHarmful: true
  },
  {
    id: 'post-8',
    title: 'The Lost Art of Japanese Wooden Joinery (Kigumi): Zero Nails, 300 Years of Earthquake Resilience',
    content: 'Kigumi interlocking timber joints rely solely on friction and micro-seasonal expansion of cypress and cedar. Because traditional pagoda joints flex under seismic stress rather than snapping, 8th-century structures like Hōryū-ji remain standing today. Here is an exploded structural diagram of the Kawai Tsugite joint.',
    mediaUrl: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=800&auto=format&fit=crop&q=80',
    mediaType: 'image',
    author: {
      name: 'Kenji Takahashi',
      handle: '@kenji_woodcraft',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
      reputation: 'Master Artisan & Heritage Educator',
      humanVerification: 'verified_human',
      trustScore: 97
    },
    category: 'learning',
    secondaryCategory: 'art',
    interests: {
      learning: 55,
      technology: 20,
      art: 45,
      sports: 0,
      entertainment: 0,
      personal: 10,
      social_causes: 0
    },
    tags: ['woodworking', 'craftsmanship', 'japanese-heritage', 'engineering'],
    createdAt: '14 hours ago',
    likes: 1840,
    shares: 460,
    commentsCount: 67,
    aiProvenance: {
      type: 'human',
      label: 'Authentic Traditional Craftsmanship',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Hand-carved woodwork photographed in Kyoto workshop. Original hand drawings.',
      c2paStatus: 'Signed Camera Exif + C2PA Provenance'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Cultural Educational Resource',
      badgeColor: 'emerald',
      disclosure: 'Non-monetized open heritage preservation.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'Architectural seismic properties confirmed in Journal of Asian Architecture and Building Engineering.',
      citations: ['JAABE Vol. 19, No. 2', 'Nara Cultural Heritage Research Institute'],
      consensusRatio: '99% Verified Historical Accuracy'
    },
    popularityAudit: {
      organicReachPct: 97,
      botActivityFiltered: '3% bot interactions',
      organicInteractions: 1784
    },
    ageRating: 'all',
    readingTimeMinutes: 3,
    distractionLevel: 'low'
  },
  {
    id: 'post-10',
    title: 'India Achieves Strong Economic Growth Driven by Infrastructure & Domestic Demand',
    content: 'Recent macroeconomic indicators show India maintaining robust GDP expansion, supported by sustained public capital expenditure on highways, railways, and logistics corridors alongside resilient domestic consumption. Economists note that formalization of digital payments and manufacturing incentives are strengthening long-term productivity.',
    author: {
      name: 'Arvind Krishnan',
      handle: '@arvind_macro',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
      reputation: 'Economic Policy Analyst · New Delhi',
      humanVerification: 'verified_human',
      trustScore: 95
    },
    category: 'learning',
    secondaryCategory: 'social_causes',
    interests: {
      learning: 55,
      technology: 20,
      art: 0,
      sports: 0,
      entertainment: 0,
      personal: 5,
      social_causes: 40
    },
    tags: ['india-economy', 'gdp-growth', 'infrastructure', 'macroeconomics'],
    createdAt: '1 hour ago',
    likes: 1120,
    shares: 284,
    commentsCount: 67,
    aiProvenance: {
      type: 'human',
      label: 'Verified Human Authored',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Authored by economic researcher using official quarterly statistical releases.',
      c2paStatus: 'Signed (C2PA v2.1 Manifest: SHA256 verified)'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Independent Analysis',
      badgeColor: 'emerald',
      disclosure: 'No commercial sponsorships or brokerage affiliations.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'Figures align with Ministry of Statistics and Programme Implementation (MoSPI) and RBI quarterly bulletins.',
      citations: ['MoSPI Quarterly GDP Release', 'RBI Monthly Bulletin'],
      consensusRatio: '96% Verified by 184 reviewers'
    },
    popularityAudit: {
      organicReachPct: 96,
      botActivityFiltered: '4% automated pings quarantined',
      organicInteractions: 1075
    },
    ageRating: 'all',
    readingTimeMinutes: 4,
    distractionLevel: 'low',
    coCreationTarget: null
  },
  {
    id: 'post-11',
    title: 'Record Solar Power Generation: Inside India’s Utility-Scale Clean Energy Surge',
    content: 'Utility-scale solar parks across Rajasthan, Gujarat, and Tamil Nadu have pushed India’s renewable generation to record highs this season. Pairing ultra-mega solar arrays with grid-scale battery storage is helping flatten evening peak demand while cutting coal dependency.',
    mediaUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&auto=format&fit=crop&q=80',
    mediaType: 'image',
    author: {
      name: 'Meera Deshmukh',
      handle: '@meera_renewables',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      reputation: 'Grid Engineer & Photojournalist',
      humanVerification: 'verified_human',
      trustScore: 97
    },
    category: 'technology',
    secondaryCategory: 'social_causes',
    interests: {
      learning: 35,
      technology: 55,
      art: 10,
      sports: 0,
      entertainment: 0,
      personal: 0,
      social_causes: 45
    },
    tags: ['solar-energy', 'india-renewables', 'clean-tech', 'grid-storage'],
    createdAt: '3 hours ago',
    likes: 1580,
    shares: 410,
    commentsCount: 92,
    aiProvenance: {
      type: 'human',
      label: 'Verified Human & Camera Exif',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Field photography and grid telemetry report authored without generative AI.',
      c2paStatus: 'Signed Camera Exif + C2PA Provenance'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Organic Field Report',
      badgeColor: 'emerald',
      disclosure: 'Independent energy journalism; no utility or hardware vendor sponsorship.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'Generation milestones corroborated by Central Electricity Authority (CEA) daily renewable reports.',
      citations: ['CEA Renewable Generation Report', 'MNRE Annual Capacity Data'],
      consensusRatio: '98% Verified by 210 reviewers'
    },
    popularityAudit: {
      organicReachPct: 98,
      botActivityFiltered: '2% automated pings quarantined',
      organicInteractions: 1548
    },
    ageRating: 'all',
    readingTimeMinutes: 3,
    distractionLevel: 'low',
    coCreationTarget: null
  },
  {
    id: 'post-12',
    title: 'India’s Export Milestones: Electronics, Pharmaceuticals & Engineering Goods Lead Growth',
    content: 'Merchandise and services exports have reached new benchmarks, led by a sharp rise in smartphone assembly, specialty pharmaceuticals, precision engineering components, and IT/GCC services. Port turnaround times and customs digitization have measurably reduced friction for MSME exporters.',
    author: {
      name: 'Rohan Kulkarni',
      handle: '@rohan_trade',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
      reputation: 'Global Trade & Supply Chain Researcher',
      humanVerification: 'verified_human',
      trustScore: 93
    },
    category: 'learning',
    secondaryCategory: 'technology',
    interests: {
      learning: 50,
      technology: 40,
      art: 0,
      sports: 0,
      entertainment: 0,
      personal: 0,
      social_causes: 20
    },
    tags: ['exports', 'manufacturing', 'india-trade', 'supply-chain'],
    createdAt: '5 hours ago',
    likes: 790,
    shares: 175,
    commentsCount: 38,
    aiProvenance: {
      type: 'human',
      label: 'Verified Human Authored',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Compiled from Directorate General of Commercial Intelligence and Statistics (DGCI&S) data.',
      c2paStatus: 'Signed (C2PA v2.1 Manifest: SHA256 verified)'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Organic Research',
      badgeColor: 'emerald',
      disclosure: 'No trade lobby or corporate sponsorship.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'Export category breakdowns match Ministry of Commerce & Industry monthly trade releases.',
      citations: ['Ministry of Commerce Trade Bulletin', 'DGCI&S Merchandise Data'],
      consensusRatio: '95% Verified by 132 reviewers'
    },
    popularityAudit: {
      organicReachPct: 95,
      botActivityFiltered: '5% automated pings quarantined',
      organicInteractions: 750
    },
    ageRating: 'all',
    readingTimeMinutes: 4,
    distractionLevel: 'low',
    coCreationTarget: null
  },
  {
    id: 'post-13',
    title: 'Global Recognition for the Bihar Museum: Contemporary Architecture Meets Ancient Heritage',
    content: 'The Bihar Museum in Patna continues to earn international acclaim for its minimalist corten-steel and terracotta-inspired architecture, housing priceless Mauryan, Gupta, and Pala-era artifacts alongside interactive contemporary galleries.',
    mediaUrl: 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=800&auto=format&fit=crop&q=80',
    mediaType: 'image',
    author: {
      name: 'Ananya Verma',
      handle: '@ananya_heritage',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80',
      reputation: 'Cultural Historian & Museum Curator',
      humanVerification: 'verified_human',
      trustScore: 98
    },
    category: 'art',
    secondaryCategory: 'learning',
    interests: {
      learning: 45,
      technology: 10,
      art: 65,
      sports: 0,
      entertainment: 15,
      personal: 10,
      social_causes: 20
    },
    tags: ['bihar-museum', 'indian-heritage', 'architecture', 'culture'],
    createdAt: '7 hours ago',
    likes: 1940,
    shares: 520,
    commentsCount: 114,
    aiProvenance: {
      type: 'human',
      label: 'Verified Human & Camera Exif',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Original architectural photography and curatorial essay.',
      c2paStatus: 'Signed Camera Exif + C2PA Provenance'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Cultural Educational Resource',
      badgeColor: 'emerald',
      disclosure: 'Non-monetized heritage documentation.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'Design credits (Maki and Associates + OPOLIS) and collection provenance verified.',
      citations: ['Bihar Museum Curatorial Archive', 'International Architecture Review'],
      consensusRatio: '99% Verified by 290 reviewers'
    },
    popularityAudit: {
      organicReachPct: 99,
      botActivityFiltered: '1% automated pings quarantined',
      organicInteractions: 1920
    },
    ageRating: 'all',
    readingTimeMinutes: 3,
    distractionLevel: 'low',
    coCreationTarget: null
  },
  {
    id: 'post-14',
    title: 'Understanding the Delimitation Bill: Constitutional Mandate, Federal Balance & Representation',
    content: 'As India approaches the post-2026 constitutional window for redrawing parliamentary and assembly constituencies, the Delimitation debate centers on balancing population-based representation with federal equity for states that achieved early demographic stabilization.',
    author: {
      name: 'Prof. Siddharth Nair',
      handle: '@siddharth_civics',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      reputation: 'Constitutional Law & Federalism Scholar',
      humanVerification: 'verified_human',
      trustScore: 96
    },
    category: 'social_causes',
    secondaryCategory: 'learning',
    interests: {
      learning: 50,
      technology: 0,
      art: 0,
      sports: 0,
      entertainment: 0,
      personal: 5,
      social_causes: 65
    },
    tags: ['delimitation-bill', 'indian-parliament', 'federalism', 'civics'],
    createdAt: '9 hours ago',
    likes: 1340,
    shares: 390,
    commentsCount: 156,
    aiProvenance: {
      type: 'human',
      label: 'Verified Human Authored',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Written by constitutional law faculty; neutral, non-partisan explainer.',
      c2paStatus: 'Signed (C2PA v2.1 Manifest: SHA256 verified)'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Civic Education',
      badgeColor: 'emerald',
      disclosure: 'No political party or PAC funding.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'Constitutional references (Articles 82 & 170, 84th Amendment) verified against official text.',
      citations: ['Constitution of India (Art. 82)', 'Delimitation Commission Act'],
      consensusRatio: '97% Verified by 265 reviewers'
    },
    popularityAudit: {
      organicReachPct: 94,
      botActivityFiltered: '6% coordinated partisan bots quarantined',
      organicInteractions: 1260
    },
    ageRating: 'all',
    readingTimeMinutes: 5,
    distractionLevel: 'low',
    coCreationTarget: null
  },
  {
    id: 'post-15',
    title: 'India’s Recent Happenings: Digital Public Infrastructure, Space Milestones & Rural Broadband',
    content: 'From record-breaking UPI transaction volumes and ONDC open-commerce adoption to ISRO’s upcoming Gaganyaan uncrewed test milestones and BharatNet fiber expansion, India’s technology and civic landscape is evolving at unprecedented scale.',
    mediaUrl: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop&q=80',
    mediaType: 'image',
    author: {
      name: 'Kavita Rao',
      handle: '@kavita_dispatch',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
      reputation: 'Science & Public Policy Correspondent',
      humanVerification: 'verified_human',
      trustScore: 95
    },
    category: 'technology',
    secondaryCategory: 'learning',
    interests: {
      learning: 45,
      technology: 55,
      art: 10,
      sports: 0,
      entertainment: 10,
      personal: 10,
      social_causes: 35
    },
    tags: ['india-updates', 'digital-public-infrastructure', 'isro', 'upi'],
    createdAt: '11 hours ago',
    likes: 1670,
    shares: 445,
    commentsCount: 88,
    aiProvenance: {
      type: 'human',
      label: 'Verified Human Authored',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Curated weekly digest with verified institutional sources.',
      c2paStatus: 'Signed (C2PA v2.1 Manifest: SHA256 verified)'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Independent Dispatch',
      badgeColor: 'emerald',
      disclosure: 'Reader-supported journalism; zero sponsored placements.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'UPI metrics and ISRO mission timelines corroborated by NPCI and Department of Space.',
      citations: ['NPCI Monthly Statistics', 'ISRO Mission Updates'],
      consensusRatio: '97% Verified by 198 reviewers'
    },
    popularityAudit: {
      organicReachPct: 97,
      botActivityFiltered: '3% automated pings quarantined',
      organicInteractions: 1620
    },
    ageRating: 'all',
    readingTimeMinutes: 4,
    distractionLevel: 'low',
    coCreationTarget: null
  },
  {
    id: 'post-16',
    title: 'Jensen Huang on Physical AI: Why Accelerated Computing Is Moving Into Robotics & Digital Twins',
    content: 'In his latest keynote, NVIDIA CEO Jensen Huang outlined how sovereign AI factories and Omniverse-powered digital twins are bridging generative models with physical robotics. From autonomous warehouse fleets to real-time climate simulation, the shift from retrieval to physical reasoning is redefining industrial compute.',
    mediaUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    mediaType: 'image',
    author: {
      name: 'Marcus Chen',
      handle: '@marcus_silicon',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      reputation: 'Semiconductor & AI Systems Analyst',
      humanVerification: 'verified_human',
      trustScore: 96
    },
    category: 'technology',
    secondaryCategory: 'learning',
    interests: {
      learning: 40,
      technology: 70,
      art: 0,
      sports: 0,
      entertainment: 10,
      personal: 0,
      social_causes: 10
    },
    tags: ['jensen-huang', 'nvidia', 'physical-ai', 'accelerated-computing'],
    createdAt: '2 hours ago',
    likes: 2150,
    shares: 530,
    commentsCount: 142,
    aiProvenance: {
      type: 'human',
      label: 'Verified Human Authored',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Keynote analysis written by hardware systems researcher.',
      c2paStatus: 'Signed (C2PA v2.1 Manifest: SHA256 verified)'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Independent Tech Analysis',
      badgeColor: 'emerald',
      disclosure: 'No hardware vendor sponsorship or equity disclosure conflicts.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'Architecture specs and keynote quotes verified against official NVIDIA GTC transcripts.',
      citations: ['NVIDIA GTC Keynote Transcript', 'IEEE Micro Systems Review'],
      consensusRatio: '97% Verified by 215 reviewers'
    },
    popularityAudit: {
      organicReachPct: 96,
      botActivityFiltered: '4% automated pings quarantined',
      organicInteractions: 2064
    },
    ageRating: 'all',
    readingTimeMinutes: 4,
    distractionLevel: 'low',
    coCreationTarget: null
  },
  {
    id: 'post-17',
    title: 'GTA 6 & Next-Gen Open Worlds: How Real-Time Ray Tracing & Crowd AI Are Raising the Bar',
    content: 'Rockstar’s upcoming return to Vice City in Grand Theft Auto VI is sparking deep technical discussion across graphics and game-AI communities. Engineers point to dense NPC behavioral routines, dynamic global illumination, and seamless interior-exterior streaming as a generational leap for interactive entertainment.',
    mediaUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
    mediaType: 'image',
    author: {
      name: 'Elena Vance',
      handle: '@elena_gamedev',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      reputation: 'Graphics & Game Engine Engineer',
      humanVerification: 'verified_human',
      trustScore: 94
    },
    category: 'entertainment',
    secondaryCategory: 'technology',
    interests: {
      learning: 20,
      technology: 55,
      art: 30,
      sports: 0,
      entertainment: 65,
      personal: 10,
      social_causes: 0
    },
    tags: ['gta-6', 'game-dev', 'ray-tracing', 'open-world'],
    createdAt: '6 hours ago',
    likes: 2890,
    shares: 740,
    commentsCount: 230,
    aiProvenance: {
      type: 'human',
      label: 'Verified Human Authored',
      badgeColor: 'emerald',
      modelUsed: 'None',
      disclosure: 'Technical breakdown authored by rendering engineer.',
      c2paStatus: 'Signed (C2PA v2.1 Manifest: SHA256 verified)'
    },
    commercialTransparency: {
      type: 'organic',
      label: 'Organic Commentary',
      badgeColor: 'emerald',
      disclosure: 'No publisher sponsorship or affiliate links.'
    },
    credibilityNote: {
      hasNote: true,
      status: 'verified_consensus',
      summary: 'Technical observations grounded in Rockstar’s official trailer frame-by-frame analysis.',
      citations: ['Digital Foundry Technical Breakdown', 'SIGGRAPH Real-Time Rendering Notes'],
      consensusRatio: '95% Verified by 310 reviewers'
    },
    popularityAudit: {
      organicReachPct: 95,
      botActivityFiltered: '5% hype-bot pings quarantined',
      organicInteractions: 2745
    },
    ageRating: 'teen',
    readingTimeMinutes: 3,
    distractionLevel: 'low',
    coCreationTarget: null
  }
];

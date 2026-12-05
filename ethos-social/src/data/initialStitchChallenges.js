export const INITIAL_STITCH_CHALLENGES = [
  {
    id: 'stitch-challenge-1',
    title: 'Clean Energy & Microgrid Solutions Relay 2026',
    topic: 'Decarbonization, DIY Battery Packs & Community Solar',
    moderator: {
      name: 'Dr. Elena Rostova',
      handle: '@elena_materials',
      role: 'Elected Lead Moderator',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    },
    governance: {
      license: 'CC_BY_SA_4.0',
      licenseLabel: 'Creative Commons Attribution-ShareAlike 4.0',
      consentPolicy: 'Explicit Contributor Consent: Video segments may be stitched, trimmed, and published into the official showcase reel with mandatory on-screen watermark attribution.',
      maxDurationSeconds: 60,
      targetClipSeconds: 4
    },
    status: 'in_assembly', // 'in_assembly' | 'published'
    currentMasterReelUrl: '/samples/stitched_master.mp4',
    clips: [
      {
        id: 'clip-101',
        title: 'Solid-State Sodium Cathode Open Test',
        videoFile: 'clip1.mp4',
        durationSeconds: 4,
        sequenceOrder: 1,
        status: 'approved', // 'approved' | 'pending_review' | 'rejected'
        author: {
          name: 'Dr. Elena Rostova',
          handle: '@elena_materials',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          credentials: 'Materials Scientist · Verified Human'
        },
        consentVerified: true,
        license: 'CC BY-SA 4.0',
        aiProvenance: {
          type: 'human',
          label: 'Verified Human Capture'
        },
        trimStart: 0,
        trimEnd: 4,
        notes: 'Clean laboratory demonstration of non-toxic electrolyte cycling.'
      },
      {
        id: 'clip-102',
        title: 'Microgrid Inverter Firmware Oscilloscope',
        videoFile: 'clip2.mp4',
        durationSeconds: 4,
        sequenceOrder: 2,
        status: 'approved',
        author: {
          name: 'Kavita Patel',
          handle: '@kavita_hw',
          avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80',
          credentials: 'Electrical Engineer · IEEE Member'
        },
        consentVerified: true,
        license: 'CC BY-SA 4.0',
        aiProvenance: {
          type: 'human',
          label: 'Verified Hardware Telemetry'
        },
        trimStart: 0,
        trimEnd: 4,
        notes: 'Demonstrating 99.4% conversion efficiency on open inverter board.'
      },
      {
        id: 'clip-103',
        title: 'Garage Battery Thermal Safety Standard',
        videoFile: 'clip3.mp4',
        durationSeconds: 4,
        sequenceOrder: 3,
        status: 'approved',
        author: {
          name: 'Marcus Vance',
          handle: '@safety_marcus',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
          credentials: 'Safety Inspector · Certified'
        },
        consentVerified: true,
        license: 'CC BY-SA 4.0',
        aiProvenance: {
          type: 'human',
          label: 'Verified Human Capture'
        },
        trimStart: 0,
        trimEnd: 4,
        notes: 'UL9540A thermal test validation protocol.'
      },
      {
        id: 'clip-104',
        title: 'Community Micro-Grid Dashboard UI',
        videoFile: 'clip4.mp4',
        durationSeconds: 4,
        sequenceOrder: 4,
        status: 'pending_review',
        author: {
          name: 'Maya Lin',
          handle: '@maya_indie',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          credentials: 'UX & Open Science Contributor'
        },
        consentVerified: true,
        license: 'CC BY-SA 4.0',
        aiProvenance: {
          type: 'ai_assisted',
          label: 'UI Motion Render (Disclosed)'
        },
        trimStart: 0,
        trimEnd: 4,
        notes: 'Open source Grafana dashboard monitoring community solar cluster.'
      }
    ]
  },
  {
    id: 'stitch-challenge-2',
    title: 'Generative Art & Soundscapes Collaborative Reel',
    topic: 'Algorithmic Aesthetics & Human Acoustic Instrumentation',
    moderator: {
      name: 'Maya Lin & Studio Kroma',
      handle: '@maya_indie',
      role: 'Creative Steward',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    },
    governance: {
      license: 'CC_BY_NC_4.0',
      licenseLabel: 'CC BY-NC 4.0 (Non-Commercial Remix)',
      consentPolicy: 'Consent granted for non-commercial collaborative remixing with audio stem attribution.',
      maxDurationSeconds: 45,
      targetClipSeconds: 4
    },
    status: 'in_assembly',
    currentMasterReelUrl: '/samples/stitched_master.mp4',
    clips: [
      {
        id: 'clip-201',
        title: 'Pixel Shader Ocean Simulation',
        videoFile: 'clip4.mp4',
        durationSeconds: 4,
        sequenceOrder: 1,
        status: 'approved',
        author: {
          name: 'Maya Lin',
          handle: '@maya_indie',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          credentials: 'Pixel Artist & Shader Dev'
        },
        consentVerified: true,
        license: 'CC BY-NC 4.0',
        aiProvenance: {
          type: 'human',
          label: 'Original GLSL Shader Code'
        },
        trimStart: 0,
        trimEnd: 4,
        notes: 'Real-time WebGL water reflection.'
      },
      {
        id: 'clip-202',
        title: 'Analog Modular Synth Arpeggio Stem',
        videoFile: 'clip1.mp4',
        durationSeconds: 4,
        sequenceOrder: 2,
        status: 'approved',
        author: {
          name: 'Julian Thorne',
          handle: '@julian_audio',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
          credentials: 'Sound Architect'
        },
        consentVerified: true,
        license: 'CC BY-NC 4.0',
        aiProvenance: {
          type: 'human',
          label: 'Eurorack Hardware Capture'
        },
        trimStart: 0,
        trimEnd: 4,
        notes: 'Clock-synced 120BPM polyphonic lead.'
      }
    ]
  }
];

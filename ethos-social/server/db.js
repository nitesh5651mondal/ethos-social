import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'data');
const dbFile = path.join(dataDir, 'ethos-db.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const DEFAULT_DB = {
  users: [
    {
      id: 'usr_elena',
      handle: '@elena_vance',
      name: 'Elena Vance',
      passkeyRegistered: true,
      credentialId: 'cred_elena_yubikey_01',
      verifiedHuman: true,
      ageMode: 'adult',
      juryReputation: 96,
      juryVotesCount: 42,
      juryAccuracy: 95.2
    }
  ],
  posts: [],
  settings: {
    ageMode: 'adult',
    activeFocusMode: null,
    serendipity: 35,
    hideVanityMetrics: false,
    useChapterPagination: true,
    aiFilter: 'all',
    interestWeights: {
      learning: 30,
      technology: 25,
      art: 15,
      sports: 10,
      entertainment: 5,
      personal: 5,
      social_causes: 10
    }
  },
  guilds: [
    {
      id: 'guild_clean_energy',
      name: 'Clean Energy & Microgrids',
      description: 'Engineers, hobbyists, and researchers building local solar & microgrid projects.',
      category: 'technology',
      membersCount: 412,
      joined: true,
      rules: ['Cite sources for technical claims', 'CC BY-SA 4.0 for shared schematics', 'Zero promotional spam'],
      activeChallenge: 'Microgrid Relay 2026'
    },
    {
      id: 'guild_deep_study',
      name: 'Deep Study & Paper Reading',
      description: 'Quiet, citation-first space for reading peer-reviewed papers and sharing study notes.',
      category: 'learning',
      membersCount: 890,
      joined: false,
      rules: ['Include DOI or arXiv link', 'No clickbait headlines', 'Flow State friendly'],
      activeChallenge: 'Explain a Paper in 60s'
    },
    {
      id: 'guild_generative_art',
      name: 'Open Creative Jam',
      description: 'Co-creative visual artists and sound designers sharing CC0 and CC BY-NC assets.',
      category: 'art',
      membersCount: 635,
      joined: false,
      rules: ['Always disclose AI tools used', 'Credit original stem creators'],
      activeChallenge: 'Generative Soundscapes Reel'
    }
  ],
  messages: [
    {
      id: 'msg_1',
      from: '@marcus_chen',
      fromName: 'Marcus Chen',
      to: '@elena_vance',
      text: 'Hey Elena! Loved your microgrid clip in the Stitch Studio. Want to remix it with our battery storage test?',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      mutualVerified: true,
      encrypted: true
    }
  ],
  voiceRooms: [
    {
      id: 'room_study_1',
      title: 'Deep Study: Distributed Systems & Ethics',
      host: 'Dr. Aris Thorne',
      topic: 'learning',
      participants: 14,
      isLive: true,
      joined: false,
      focusMode: 'deep_learning',
      description: 'Quiet Pomodoro study room (50m focus / 10m discussion). No screen required.'
    },
    {
      id: 'room_zen_2',
      title: 'Flow State Ambient & Writing Session',
      host: 'Maya Lin',
      topic: 'art',
      participants: 9,
      isLive: true,
      joined: false,
      focusMode: 'flow_state',
      description: 'Audio-only creative writing and sketching check-in.'
    }
  ],
  feedPresets: [
    {
      id: 'preset_ethos_01',
      code: 'ETHOS-FEED-STUDY',
      name: 'Deep Research & Zero Noise',
      author: '@elena_vance',
      serendipity: 20,
      hideVanityMetrics: true,
      aiFilter: 'human_only',
      interestWeights: { learning: 50, technology: 30, art: 10, sports: 0, entertainment: 0, personal: 5, social_causes: 5 }
    },
    {
      id: 'preset_ethos_02',
      code: 'ETHOS-FEED-BRIDGE',
      name: 'Cross-Topic Discovery',
      author: '@marcus_chen',
      serendipity: 85,
      hideVanityMetrics: false,
      aiFilter: 'all',
      interestWeights: { learning: 20, technology: 20, art: 20, sports: 10, entertainment: 10, personal: 10, social_causes: 10 }
    }
  ],
  juryMembers: [
    { id: 'j_1', handle: '@elena_vance', name: 'Elena Vance', reputation: 96, accuracy: '95.2%', votesCast: 42, badge: 'Senior Sovereign Juror' },
    { id: 'j_2', handle: '@marcus_chen', name: 'Marcus Chen', reputation: 92, accuracy: '91.8%', votesCast: 31, badge: 'Verified Juror' },
    { id: 'j_3', handle: '@priya_nair', name: 'Priya Nair', reputation: 89, accuracy: '89.5%', votesCast: 27, badge: 'Verified Juror' }
  ],
  fediverseAccounts: [
    { id: 'fed_1', handle: '@foss_daily@mastodon.social', name: 'FOSS Daily', instance: 'mastodon.social', following: true, c2paVerified: true },
    { id: 'fed_2', handle: '@climate_lab@fosstodon.org', name: 'Open Climate Lab', instance: 'fosstodon.org', following: false, c2paVerified: true }
  ],
  fediversePosts: [
    {
      id: 'fp_1',
      author: '@foss_daily@mastodon.social',
      content: 'Open hardware solar controllers are now shipping with C2PA-signed telemetry logs.',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      trustStatus: 'Passed Ethos C2PA & Anti-Bot Filter'
    }
  ],
  remixes: [],
  alerts: []
};

export function loadDb() {
  try {
    if (fs.existsSync(dbFile)) {
      const raw = fs.readFileSync(dbFile, 'utf-8');
      return { ...DEFAULT_DB, ...JSON.parse(raw) };
    }
  } catch (err) {
    console.error('Failed to load DB, using defaults:', err.message);
  }
  saveDb(DEFAULT_DB);
  return JSON.parse(JSON.stringify(DEFAULT_DB));
}

export function saveDb(db) {
  try {
    fs.writeFileSync(dbFile, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save DB:', err.message);
  }
}

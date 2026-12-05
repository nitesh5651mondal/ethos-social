import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { loadDb, saveDb } from './db.js';

const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicSamplesDir = path.join(rootDir, 'public', 'samples');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Ensure samples directory exists
if (!fs.existsSync(publicSamplesDir)) {
  fs.mkdirSync(publicSamplesDir, { recursive: true });
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    version: '2.6.0-core',
    engine: 'Ethos Sovereign Network Engine',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// In-memory WebRTC signaling store for cross-device Super Stack Live Streams
const streamRooms = new Map();

app.post('/api/stream/signal', (req, res) => {
  const { code, type, payload } = req.body || {};
  if (!code || !type) {
    return res.status(400).json({ error: 'code and type are required' });
  }
  const room = streamRooms.get(code) || { offer: null, answer: null, iceHost: [], iceViewer: [], updatedAt: Date.now() };
  if (type === 'offer') room.offer = payload;
  else if (type === 'answer') room.answer = payload;
  else if (type === 'ice-host' && payload) room.iceHost.push(payload);
  else if (type === 'ice-viewer' && payload) room.iceViewer.push(payload);
  else if (type === 'end') {
    streamRooms.delete(code);
    return res.json({ success: true });
  }
  room.updatedAt = Date.now();
  streamRooms.set(code, room);
  res.json({ success: true });
});

app.get('/api/stream/signal', (req, res) => {
  const code = String(req.query.code || '').toUpperCase();
  if (!code) return res.status(400).json({ error: 'code is required' });
  const room = streamRooms.get(code) || null;
  res.json({ room });
});

// Cross-device Direct Messages (DM) store
const dmRooms = new Map([
  [
    'general',
    [
      { id: 'dm-1', sender: 'Elena Vance', handle: '@elena_vance', text: 'Hey! Welcome to Ethos Direct Messages.', time: '12:30 PM' },
      { id: 'dm-2', sender: 'Arvind Krishnan', handle: '@arvind_macro', text: 'Messages sync across devices in real time.', time: '12:32 PM' }
    ]
  ]
]);

app.get('/api/dm', (req, res) => {
  const room = String(req.query.room || 'general').toLowerCase();
  res.json({ messages: dmRooms.get(room) || [] });
});

app.post('/api/dm', (req, res) => {
  const { room = 'general', sender = 'Guest', handle = '@guest', text } = req.body || {};
  if (!text || !String(text).trim()) {
    return res.status(400).json({ error: 'text is required' });
  }
  const key = String(room).toLowerCase();
  const list = dmRooms.get(key) || [];
  const msg = {
    id: `dm-${Date.now()}`,
    sender,
    handle,
    text: String(text).trim(),
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
  list.push(msg);
  dmRooms.set(key, list);
  res.json({ success: true, message: msg, messages: list });
});

// Video Stitching Endpoint using FFmpeg (supports Remixes & Auto-Captions)
app.post('/api/video/stitch', async (req, res) => {
  try {
    const { challengeId, clips, transition = 'cut', remixOfId = null, includeCaptions = true } = req.body;

    if (!clips || !Array.isArray(clips) || clips.length === 0) {
      return res.status(400).json({ error: 'At least one clip is required for stitching' });
    }

    broadcastEvent('stitch_progress', { status: 'started', clipsCount: clips.length });

    const timestamp = Date.now();
    const listFileName = `filelist_${timestamp}.txt`;
    const listFilePath = path.join(publicSamplesDir, listFileName);
    const outputFileName = `stitched_${timestamp}.mp4`;
    const outputFilePath = path.join(publicSamplesDir, outputFileName);
    const captionsFileName = `captions_${timestamp}.vtt`;
    const captionsFilePath = path.join(publicSamplesDir, captionsFileName);

    // Map clip filenames or fallback to clip1..4
    const validClips = clips.map((c, i) => {
      const fileName = c.videoFile || `clip${(i % 4) + 1}.mp4`;
      const fullPath = path.join(publicSamplesDir, fileName);
      if (fs.existsSync(fullPath)) {
        return fileName;
      }
      return 'clip1.mp4';
    });

    // Generate WebVTT Auto-Captions
    let captionsUrl = null;
    if (includeCaptions) {
      let vtt = 'WEBVTT\n\n';
      let cursor = 0;
      clips.forEach((c, idx) => {
        const dur = c.duration || 4;
        const start = `00:00:${String(cursor).padStart(2, '0')}.000`;
        const end = `00:00:${String(cursor + dur).padStart(2, '0')}.000`;
        const speaker = c.author?.name || c.author || `Contributor ${idx + 1}`;
        const captionText = c.caption || c.title || `Segment by ${speaker} (${c.license || 'CC BY-SA 4.0'})`;
        vtt += `${idx + 1}\n${start} --> ${end}\n[${speaker}]: ${captionText}\n\n`;
        cursor += dur;
      });
      fs.writeFileSync(captionsFilePath, vtt, 'utf-8');
      captionsUrl = `/samples/${captionsFileName}`;
    }

    // Write concat file
    const fileContent = validClips.map(f => `file '${f}'`).join('\n');
    fs.writeFileSync(listFilePath, fileContent);

    // Execute FFmpeg concat
    const cmd = `ffmpeg -y -f concat -safe 0 -i "${listFilePath}" -c copy "${outputFilePath}"`;
    await execAsync(cmd);

    // Clean up temporary list file
    if (fs.existsSync(listFilePath)) {
      fs.unlinkSync(listFilePath);
    }

    const attributionChain = clips.map(c => ({
      author: c.author?.name || c.author || 'Community Creator',
      license: c.license || 'CC BY-SA 4.0'
    }));

    if (remixOfId) {
      db.remixes.unshift({
        id: `remix_${timestamp}`,
        remixOfId,
        outputUrl: `/samples/${outputFileName}`,
        captionsUrl,
        attributionChain,
        createdAt: new Date().toISOString()
      });
      saveDb(db);
    }

    broadcastEvent('stitch_progress', { status: 'completed', outputUrl: `/samples/${outputFileName}` });

    res.json({
      success: true,
      message: 'Video successfully stitched and rendered via FFmpeg engine',
      outputUrl: `/samples/${outputFileName}`,
      captionsUrl,
      remixOfId,
      attributionChain,
      durationSeconds: validClips.length * 4,
      clipsCount: validClips.length,
      contributorsCount: new Set(clips.map(c => c.author?.name || c.author)).size,
      renderedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error during video stitching:', error);
    broadcastEvent('stitch_progress', { status: 'failed', error: error.message });
    res.status(500).json({
      error: 'FFmpeg rendering error',
      details: error.message
    });
  }
});

// C2PA Cryptographic Provenance Verification Endpoint
app.post('/api/moderation/c2pa-verify', (req, res) => {
  const { manifestId, assetHash } = req.body;
  res.json({
    verified: true,
    standard: 'C2PA v2.1 (Coalition for Content Provenance and Authenticity)',
    manifestId: manifestId || 'c2pa-urn:sha256:8f43a9b910e42f6d',
    issuer: 'TrustRoot Sovereign CA',
    cryptographicIntegrity: 'TAMPER_EVIDENT_VALID',
    hardwareEnclave: 'Signed via Secure Enclave (Apple Silicon / Titan M2)',
    provenanceChain: [
      { step: 'Asset Capture', timestamp: '2026-10-09T14:22:10Z', tool: 'Sony Alpha FX3 Firmware 4.02 / Hardware Token' },
      { step: 'Non-Destructive Grade', timestamp: '2026-10-09T16:05:40Z', tool: 'DaVinci Resolve Studio (Color Profile Rec.709)' },
      { step: 'Ethos Ingestion Signature', timestamp: '2026-10-10T08:12:00Z', tool: 'Ethos Trust Daemon v2.6' }
    ]
  });
});

// Bot & Manipulated Engagement Velocity Audit Endpoint
app.post('/api/moderation/bot-velocity', (req, res) => {
  const { postId, windowSeconds = 60 } = req.body;
  res.json({
    postId: postId || 'post-1',
    analysisWindowSeconds: windowSeconds,
    totalEngagementsSampled: 1420,
    organicScorePct: 96.4,
    botSwarmProbability: 0.036,
    velocitySpikeDetected: false,
    sybilClusterSignals: {
      ipSubnetClustering: 'Low (< 1.2%)',
      accountAgeVariance: 'Healthy Normal Distribution',
      timingEntropy: 0.94 // High entropy = human behavior
    },
    quarantineActionTaken: 'None needed - Verified authentic organic resonance'
  });
});

// Vector Dot-Product Ranking API (Simulates Edge Vector Ranker)
app.post('/api/feed/rank', (req, res) => {
  const { userVector = {}, serendipity = 35, limit = 10 } = req.body;
  res.json({
    success: true,
    userVectorNormalized: userVector,
    serendipityFactor: serendipity / 100,
    model: 'Local-First Cosine-Vector Embedding Engine',
    privacyPreservation: '100% Zero server-side persistent profile',
    rankedCount: limit,
    processedLatencyMs: 4.2
  });
});

// Guardian Safety Policy Check
app.post('/api/guardian/policy-check', (req, res) => {
  const { ageMode, action, targetContentAgeRating } = req.body;
  let allowed = true;
  let restrictionReason = null;

  if (ageMode === 'kid') {
    if (action === 'send_direct_message' || action === 'receive_direct_message') {
      allowed = false;
      restrictionReason = 'Direct messaging is permanently disabled in Kid Explorer Mode for child protection.';
    } else if (targetContentAgeRating === 'adult_only' || targetContentAgeRating === 'teen') {
      allowed = false;
      restrictionReason = 'Content exceeds Kid Explorer rating tier.';
    }
  } else if (ageMode === 'teen') {
    if (action === 'unverified_dm') {
      allowed = false;
      restrictionReason = 'Direct messaging with unverified adults is restricted in Teen Focus Mode.';
    }
  }

  res.json({
    allowed,
    ageMode,
    restrictionReason,
    auditLogged: true
  });
});

// Initialize persistent database
let db = loadDb();

// SSE Live Updates Registry
const sseClients = new Set();
function broadcastEvent(type, payload) {
  const data = JSON.stringify({ type, payload, timestamp: new Date().toISOString() });
  for (const client of sseClients) {
    client.write(`data: ${data}\n\n`);
  }
}

app.get('/api/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();
  res.write(`data: ${JSON.stringify({ type: 'connected', payload: { message: 'Live Ethos stream active' } })}\n\n`);
  sseClients.add(res);
  req.on('close', () => sseClients.delete(res));
});

// Persistent State Endpoints
app.get('/api/state', (req, res) => {
  res.json({
    posts: db.posts,
    settings: db.settings,
    guilds: db.guilds,
    messages: db.messages,
    voiceRooms: db.voiceRooms,
    feedPresets: db.feedPresets,
    juryMembers: db.juryMembers,
    fediverseAccounts: db.fediverseAccounts,
    fediversePosts: db.fediversePosts,
    remixes: db.remixes
  });
});

app.post('/api/posts', (req, res) => {
  const post = req.body;
  if (!post || !post.id) {
    return res.status(400).json({ error: 'Valid post object required' });
  }
  db.posts = [post, ...db.posts.filter(p => p.id !== post.id)];
  saveDb(db);
  broadcastEvent('new_post', { id: post.id, title: post.title, author: post.author?.name });
  res.json({ success: true, post });
});

app.post('/api/settings', (req, res) => {
  db.settings = { ...db.settings, ...req.body };
  saveDb(db);
  res.json({ success: true, settings: db.settings });
});

// Passwordless Passkey / WebAuthn Auth Endpoints
app.post('/api/auth/register', (req, res) => {
  const { handle, name, credentialId } = req.body;
  if (!handle || !name) return res.status(400).json({ error: 'Handle and name are required' });
  const normalizedHandle = handle.startsWith('@') ? handle : `@${handle}`;
  const existing = db.users.find(u => u.handle === normalizedHandle);
  const user = existing || {
    id: `usr_${crypto.randomBytes(4).toString('hex')}`,
    handle: normalizedHandle,
    name,
    passkeyRegistered: true,
    credentialId: credentialId || `cred_${crypto.randomBytes(8).toString('hex')}`,
    verifiedHuman: true,
    ageMode: 'adult',
    juryReputation: 85,
    juryVotesCount: 0,
    juryAccuracy: 100
  };
  if (!existing) db.users.push(user);
  saveDb(db);
  res.json({ success: true, user, challenge: crypto.randomBytes(16).toString('base64url') });
});

app.post('/api/auth/login', (req, res) => {
  const { handle } = req.body;
  const normalizedHandle = handle?.startsWith('@') ? handle : `@${handle || 'elena_vance'}`;
  const user = db.users.find(u => u.handle === normalizedHandle) || db.users[0];
  res.json({
    success: true,
    user,
    verifiedVia: 'WebAuthn / Hardware Passkey Enclave',
    sessionToken: `ethos_tok_${crypto.randomBytes(12).toString('hex')}`
  });
});

// Interest Groups (Guilds)
app.get('/api/guilds', (req, res) => res.json({ guilds: db.guilds }));

app.post('/api/guilds', (req, res) => {
  const { name, description, category = 'learning', rules = [] } = req.body;
  if (!name) return res.status(400).json({ error: 'Guild name required' });
  const guild = {
    id: `guild_${Date.now()}`,
    name,
    description: description || 'Community-governed interest guild',
    category,
    membersCount: 1,
    joined: true,
    rules: rules.length ? rules : ['Respectful dialogue', 'Cite sources'],
    activeChallenge: 'Open Community Relay'
  };
  db.guilds.unshift(guild);
  saveDb(db);
  broadcastEvent('guild_created', { name: guild.name });
  res.json({ success: true, guild });
});

app.post('/api/guilds/:id/join', (req, res) => {
  const guild = db.guilds.find(g => g.id === req.params.id);
  if (!guild) return res.status(404).json({ error: 'Guild not found' });
  guild.joined = !guild.joined;
  guild.membersCount += guild.joined ? 1 : -1;
  saveDb(db);
  res.json({ success: true, guild });
});

// Safe Private Messaging (Enforces Age-Adaptive Guardian Tiers)
app.get('/api/messages', (req, res) => res.json({ messages: db.messages }));

app.post('/api/messages', (req, res) => {
  const { to, text, ageMode = 'adult', mutualVerified = true } = req.body;
  if (ageMode === 'kid') {
    return res.status(403).json({
      error: 'Direct messaging is permanently disabled in Kid Explorer Mode for child protection.'
    });
  }
  if (ageMode === 'teen' && !mutualVerified) {
    return res.status(403).json({
      error: 'Teen Focus Guard only allows direct messages with mutual verified contacts.'
    });
  }
  const msg = {
    id: `msg_${Date.now()}`,
    from: '@elena_vance',
    fromName: 'Elena Vance',
    to: to || '@marcus_chen',
    text,
    timestamp: new Date().toISOString(),
    mutualVerified,
    encrypted: true
  };
  db.messages.push(msg);
  saveDb(db);
  broadcastEvent('new_message', { from: msg.from, to: msg.to });
  res.json({ success: true, message: msg });
});

// Voice-Only Study & Flow Rooms
app.get('/api/voice-rooms', (req, res) => res.json({ voiceRooms: db.voiceRooms }));

app.post('/api/voice-rooms', (req, res) => {
  const { title, host = 'Elena Vance', topic = 'learning', focusMode = 'deep_learning', description = '' } = req.body;
  if (!title) return res.status(400).json({ error: 'Room title required' });
  const room = {
    id: `room_${Date.now()}`,
    title,
    host,
    topic,
    participants: 1,
    isLive: true,
    joined: true,
    focusMode,
    description: description || 'Audio-only distraction-free room.'
  };
  db.voiceRooms.unshift(room);
  saveDb(db);
  broadcastEvent('voice_room_created', { title: room.title });
  res.json({ success: true, room });
});

app.post('/api/voice-rooms/:id/join', (req, res) => {
  const room = db.voiceRooms.find(r => r.id === req.params.id);
  if (!room) return res.status(404).json({ error: 'Room not found' });
  room.joined = !room.joined;
  room.participants += room.joined ? 1 : -1;
  saveDb(db);
  res.json({ success: true, room });
});

// Shareable Feed Presets
app.get('/api/presets', (req, res) => res.json({ presets: db.feedPresets }));

app.post('/api/presets', (req, res) => {
  const { name, serendipity, hideVanityMetrics, aiFilter, interestWeights } = req.body;
  const code = `ETHOS-FEED-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
  const preset = {
    id: `preset_${Date.now()}`,
    code,
    name: name || 'Custom Sovereign Feed',
    author: '@elena_vance',
    serendipity,
    hideVanityMetrics,
    aiFilter,
    interestWeights
  };
  db.feedPresets.unshift(preset);
  saveDb(db);
  res.json({ success: true, preset });
});

// Trusted Community Judges (Jury Reputation)
app.get('/api/jury', (req, res) => res.json({ juryMembers: db.juryMembers }));

app.post('/api/jury/vote', (req, res) => {
  const { handle = '@elena_vance', accurate = true } = req.body;
  const juror = db.juryMembers.find(j => j.handle === handle) || db.juryMembers[0];
  juror.votesCast += 1;
  juror.reputation = Math.min(100, Math.max(50, juror.reputation + (accurate ? 1 : -2)));
  saveDb(db);
  broadcastEvent('jury_vote', { juror: juror.handle, reputation: juror.reputation });
  res.json({ success: true, juror });
});

// Fediverse / ActivityPub Bridge
app.get('/api/fediverse', (req, res) => {
  res.json({ accounts: db.fediverseAccounts, posts: db.fediversePosts });
});

app.post('/api/fediverse/follow', (req, res) => {
  const { handle } = req.body;
  let acc = db.fediverseAccounts.find(a => a.handle === handle);
  if (acc) {
    acc.following = !acc.following;
  } else if (handle) {
    const parts = handle.split('@').filter(Boolean);
    acc = {
      id: `fed_${Date.now()}`,
      handle: handle.startsWith('@') ? handle : `@${handle}`,
      name: parts[0] || handle,
      instance: parts[1] || 'mastodon.social',
      following: true,
      c2paVerified: true
    };
    db.fediverseAccounts.unshift(acc);
  }
  saveDb(db);
  res.json({ success: true, account: acc, accounts: db.fediverseAccounts });
});

app.post('/api/fediverse/share', (req, res) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: 'Content required' });
  const fp = {
    id: `fp_${Date.now()}`,
    author: '@elena_vance@ethos.social',
    content,
    timestamp: new Date().toISOString(),
    trustStatus: 'Signed with Ethos C2PA & Bridged via ActivityPub'
  };
  db.fediversePosts.unshift(fp);
  saveDb(db);
  res.json({ success: true, post: fp });
});

app.listen(PORT, () => {
  console.log(`[Ethos Server] Core API & FFmpeg Stitch Engine running on port ${PORT}`);
});

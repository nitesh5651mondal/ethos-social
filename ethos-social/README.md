# Ethos: The Sovereign, Intentional & Co-Creative Social Network

> **A 100% unique, human-centered social media platform engineered for algorithmic sovereignty, moderator-governed video stitching, C2PA content credentials, anti-bot velocity defense, and zero behavioral surveillance.**

---

## 🌟 Executive Summary & Problem Space

Current commercial social platforms optimize relentlessly for engagement-at-all-costs, creating systemic failures:
- **Algorithmic Opacity & Enforced Doomscrolling**: Feeds push polarizing, sensationalist material to inflate watch times rather than supporting intentional user goals.
- **Echo Chambers vs. Outrage Bait**: Rigid algorithmic profiling either traps users in filter bubbles or injects rage-inducing conflict.
- **Unlabeled AI & Synthetic Media**: Generative deepfakes and automated personas circulate without provenance or clear origin attribution.
- **Manipulated Engagement & Sybil Bot Farms**: Coordinated bot rings generate artificial popularity, distorting public consensus.
- **Child & Teen Vulnerability**: Young users face predatory direct messages, commercial manipulation, and anxiety loops fueled by vanity metric counters.

**Ethos reverses this paradigm** through user agency, cryptographic trust, transparent governance, and collaborative media creation.

---

## 🚀 Key Innovations & Core Deliverables

### 1. Dual Control: Interest Modes & Cognitive Focus Modes
- **7 Dynamic Interest Vectors**: Direct slider control across *Learning*, *Technology*, *Art & Design*, *Sports & Movement*, *Entertainment*, *Personal Stories*, and *Social Causes*.
- **5 Cognitive Focus Modes**:
  1. 🎓 **Deep Study & Science**: Suppresses memes and viral clickbait; enforces chapter pacing and citation inspection.
  2. 🧘 **Flow State & Zen**: Suppresses all vanity metrics (zero numbers/like tallies); calming visual interface.
  3. 🌌 **Serendipity Horizon**: Actively introduces cross-disciplinary bridges (85%+ serendipity dial) with labeled counter-perspectives to break echo chambers safely.
  4. 🎨 **Creative Jam**: Filters for collaborative hubs, CC-licensed assets, and video stitching challenges.
  5. 🛡️ **Family & Guardian Guard**: Activates child/teen safety constraints, locks unvetted DMs, and bounds screen time.
- **Serendipity / Discovery Dial (0%–100%)**: Lets users adjust the degree of cross-disciplinary exploration on demand without subjecting them to rage algorithms.

### 2. Moderator-Controlled Video Stitch Studio (`StitchStudio.jsx`)
- **Shared Challenges & Relays**: e.g. *Clean Energy & Microgrid Relay 2026*, *Generative Art & Soundscapes Reel*.
- **Explicit Contributor Rights & Licensing Matrix**:
  - Creative Commons options (CC BY-SA 4.0, CC0 1.0, CC BY-NC 4.0).
  - Explicit affirmative consent requirement for compilation remixing.
- **Interactive Moderator Workbench**:
  - Drag-and-drop / sequence ordering of community clips.
  - Duration trimming (3s, 4s, 6s) and moderator approval/rejection queue.
  - Solo segment preview.
- **Real-Time Video Player with Synchronized Contributor Watermark HUD**:
  - As the video plays, an on-screen card dynamically updates to show the active speaker's avatar, handle, credentials, and open license.
- **Real Backend FFmpeg Compilation Engine**:
  - Integrates with local FFmpeg (`POST /api/video/stitch`) to concatenate MP4 video streams into a downloadable master cut in milliseconds.
  - "Publish Reel to Feed" button creates a community post with full multi-author attribution.

### 3. Trust, Provenance & Anti-Sybil Defense Engine
- **Cryptographic C2PA v2.1 Content Credentials**:
  - 3-tier visual badges: `[Verified Human Authored]`, `[AI-Assisted Hybrid]`, `[Synthetic GenAI Media]`.
  - Full C2PA Manifest Inspector showing SHA-256 integrity, camera hardware enclave signatures, and generation prompt disclosures.
- **Bot Velocity & Manipulated Engagement Detector**:
  - Real-time Gaussian timing entropy analysis.
  - Engagement velocity curve comparing organic human adoption vs. unnatural bot bursts.
  - Interactive "Quarantine Bot Swarm" and "Suppress Artificial Popularity" controls.
- **Credibility Notes & Fact Checking**:
  - Community citations with DOI verification and peer consensus ratios.
- **Zero Hidden Ads**: Strict automated commercial disclosure (Organic vs. Sponsored vs. Affiliate vs. Warning).

### 4. Age-Adaptive Guardian & Child Safety Architecture
- **3 Dynamic Profile Tiers**:
  - **Adult Sovereign**: Full customization and unrestricted controls.
  - **Teen Focus Guard**: Anti-bullying shields, vanity count suppression, and restricted direct messages (mutual verified contacts only).
  - **Kid Explorer (Ages 7–12)**: 100% disabled direct messaging, zero commercial or sponsored content, hard-shielded sensitive topics, and strictly curated educational material.
- **Non-Surveillance Guardian Pairing Console**:
  - Guardian PIN protection (PIN `4821`).
  - Cross-device pairing token (`ETHOS-GUARD-9482`) allowing parents to sync screen-time boundaries and bedtime curfews without invading personal privacy.

### 5. Algorithmic Transparency & Recourse ("Why am I seeing this?")
- **Deterministic Math HUD**: Displays exact dot-product score calculation:
  $$\text{Final Score} = (\text{Vector Dot Product} + \text{Serendipity Bonus} + \text{Stitch Bonus}) \times \text{Trust Multiplier} \times \text{Bot Penalty}$$
- **Direct Feed Reweighting**: Allows users to reduce topic weights or mute keywords directly from the explanation card.
- **Democratic Appeals Tribunal & Citizen Jury**: Disputed posts are submitted to a public queue with community voting and transparent audit resolution logs.

### 6. Administrator Command Center (`AdminDashboard.jsx`)
- **System Telemetry**: 1,842 Verified Humans, 99.1% Bot Interception, 96.8% Resolution Rate.
- **Live Harm Moderation Queue**: Review disinformation, deepfake deception, and undisclosed ads with 1-click Quarantine, Warning, or Dismiss actions.
- **Live Sybil Attack Radar**: Real-time visualization of bot velocity spikes and Sybil cluster quarantine controls.
- **Algorithmic Fairness & Diversity Monitor**: Tracks Perspective Gini Coefficient (0.24) and ideological balance.

### 7. Modular Microservices Architecture & Secure APIs
- **Tier 1: Local-First Sovereign Client** (React 19 + Tailwind CSS + WebAssembly + Browser RAM scoring)
- **Tier 2: Secure Edge API Gateway** (Rate limiting, WebAuthn hardware token verification, IP anonymization)
- **Tier 3: Decoupled Service Microservices** (FFmpeg Stitch Daemon, C2PA Signature Auditor, Anti-Sybil Neutralizer)
- **Tier 4: Distributed Storage & Ledger** (S3/Cloudflare R2 Media, Milvus Vector Indexing, Transparent Appeals Ledger)

---

## 🛠️ Secure APIs Specification & Interactive Playground

The platform exposes production-ready REST endpoints:

| Endpoint | Method | Purpose |
| :--- | :--- | :--- |
| `/api/health` | `GET` | Core engine status, version, and uptime telemetry |
| `/api/video/stitch` | `POST` | Asynchronous FFmpeg concatenation of approved community clips |
| `/api/moderation/c2pa-verify` | `POST` | Cryptographic SHA-256 signature verification under C2PA v2.1 |
| `/api/moderation/bot-velocity` | `POST` | Gaussian timing entropy audit & bot swarm detection |
| `/api/feed/rank` | `POST` | Cosine vector ranking with serendipity cross-topic boosting |
| `/api/guardian/policy-check` | `POST` | Zero-knowledge age-adaptive security policy enforcement |

Test these endpoints live via the **Architecture & APIs** tab in the web interface!

---

## 🏃 Quickstart Guide

### Prerequisites
- Node.js >= 18
- FFmpeg (installed and available on PATH)

### Running the Full System

1. **Navigate to the Project**:
   ```bash
   cd /home/piyush-nx/.gemini/antigravity/scratch/ethos-social
   ```

2. **Start the Express API & FFmpeg Stitch Engine** (Port 3001):
   ```bash
   node server/index.js
   ```

3. **Start the Vite Frontend Server** (Port 5173):
   ```bash
   npm run dev
   ```

4. **Access the Prototype**:
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🧭 Demonstration of Key Journeys (Guided Evaluator Tour)

Use the floating **Guided Tour Bar** at the top of the app to walk through all 5 key user journeys:

1. **Journey 1: Algorithmic Sovereignty & Focus Modes**
   - Click "Flow State & Zen" or "Serendipity Horizon". Notice how vanity metrics disappear and diverse non-toxic bridge perspectives are surfaced.
   - Adjust the 7 interest sliders to watch the feed reorder in real-time.
2. **Journey 2: Moderator Video Stitch Studio**
   - Click the "Stitch Studio" tab.
   - Reorder timeline clips with the arrow buttons, trim clip durations, and click "Preview Solo".
   - Click "Compile Reel (FFmpeg)" to trigger real FFmpeg rendering.
   - Click "Publish Reel to Feed" to post the multi-author compilation to the community feed.
3. **Journey 3: Trust Defense & AI Provenance**
   - In the feed, click "Inspect C2PA" on any post to inspect the cryptographic manifest and model disclosures.
   - Click "Audit" on the "Human Reach" badge to analyze the bot velocity curve and timing entropy.
4. **Journey 4: Child & Teen Safety Guard**
   - Click the profile button in the top right to open the Guardian Console.
   - Select "Kid Explorer" or "Teen Guard". Notice how direct messaging is locked and sensitive topics are protected.
5. **Journey 5: Admin Command Center & Architecture Explorer**
   - Navigate to "Admin Center" to review flagged content and activate the Sybil Shield.
   - Navigate to "Architecture & APIs" to inspect the 4-tier diagram and test live API endpoints in the interactive playground.

---

## 🔒 Privacy Guarantee
Ethos operates on a **Local-First Privacy Architecture**:
- Personalization vectors and focus mode settings reside strictly in your local browser session.
- Zero server-side tracking profiles, zero third-party advertising cookies, and zero behavioral telemetry.

---

## ✨ Latest Additions & Updates
- **Unpluger Publishing Suite (`SuperStack.jsx`)**:
  - **Editorial Feed**: Pictorials, thoughts, and book-line quotes with category filters.
  - **Distraction-Free Web Editor**: Interactive Image/Gallery and Poll blocks, scheduling, co-authors, private draft preview links, and comment access policies.
  - **Podcasts & Audio**: Inline HTML5 audio player (featuring *Figuring Out with Raj Shamani* free episode) and RSS feed copy.
  - **Video & Live**: Live webcam streaming (`getUserMedia`) with shareable Stream Codes (`ETHOS-XXXX`) and cross-device WebRTC signaling (`/api/stream/signal`).
  - **Notes Feed, Subscriber Chat & Recommendations**: Short-form restackable Notes, Free/Paid subscriber chat rooms, and writer recommendation prompts.
- **Cross-Device Direct Messages (`DirectMessagesModal.jsx`)**:
  - Header **DM** trigger with preset conversations and custom Room Codes synced in real time via `/api/dm`.
- **Google Sign-In & Passkey Modal (`PasskeyAuthModal.jsx`)**:
  - Direct Google Account Chooser & Registration popup alongside WebAuthn passkeys and browser-only C2PA/SHA-256 media inspection.
- **Unified Architecture & Admin (`App.jsx`)**:
  - The **Admin Operations Center** (`AdminDashboard.jsx`) is integrated directly inside the **Architecture & APIs** tab.
- **Expanded Intent-Ranked Feed (`initialPosts.js`)**:
  - Added curated blog and pictorial posts covering India's economic growth, record solar power generation, export milestones, Bihar Museum, Delimitation Bill, Jensen Huang, and GTA 6.

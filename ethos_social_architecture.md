# Ethos: The User-Governed & Intentional Social Experience
### Architecture Blueprint & Interactive Demonstration

> **Platform Status**: Live & Running locally on [http://localhost:5173/](http://localhost:5173/)  
> **Source Directory**: [/home/piyush-nx/.gemini/antigravity/scratch/ethos-social](file:///home/piyush-nx/.gemini/antigravity/scratch/ethos-social)

---

## 1. System Vision & Core Pillars

Modern social media platforms treat human attention as an extractable commodity, utilizing black-box recommendation models that incentivize outrage, engagement bait, and polarization while compromising privacy and child safety.

**Ethos** is engineered from first principles around **human sovereignty, radical transparency, co-creation, and safety**:

```mermaid
flowchart TD
    subgraph Client ["Client-Side Deterministic Engine (Browser RAM)"]
        IV["7-Pillar Interest Vector Mixer"]
        SD["Serendipity & Discovery Dial"]
        DS["Distraction Shield (Pacing + Vanity Suppress)"]
        AS["Age-Adaptive Guardrails (Adult / Teen / Kid)"]
        LP["Local-First Privacy Store (0 Trackers)"]
    end

    subgraph CoreFeed ["Transparent Feed Pipeline"]
        Filter["Deterministic Vector Scoring & Diversity Boost"]
        Feed["Personalized Intent Feed"]
    end

    subgraph TrustEngine ["Content Integrity & Provenance Engine"]
        C2PA["AI Provenance (Human / Assisted / Synthetic)"]
        Comm["Commercial Shield (Organic / Sponsored / Hidden)"]
        Cred["Community Credibility Notes & Citations"]
        BotDef["Sybil & Bot Velocity Defense"]
    end

    subgraph CollaborativeSpaces ["Governed Co-Creation Safe Spaces"]
        Gov["4 Governance Decisions (Invite, Review, Arrange, Reuse)"]
        Queue["Peer Review Consensus Queue"]
        Pub["Published Collaborative Works"]
    end

    IV --> Filter
    SD --> Filter
    DS --> Feed
    AS --> Filter
    Filter --> Feed
    TrustEngine --> Feed
    CollaborativeSpaces --> Feed
```

---

## 2. Pillar-by-Pillar Capability Matrix

| Challenge in Traditional Social Networks | Ethos Architectural Solution | Implementation in Ethos |
| :--- | :--- | :--- |
| **Black-box algorithmic echo chambers & rage-bait** | **User-Steered Interest Vectors & Serendipity Dial** | 7 sliders (*Learning, Technology, Art, Sports, Entertainment, Stories, Causes*), live mix visualizer, and 0–100% serendipity cross-pollination dial. |
| **Doom-scrolling & vanity dopamine addiction** | **Distraction Shield & Chapter Pacing** | Vanity metrics toggle (hides likes and virality tallies), Chapter Pacing (4 posts per chapter with reflection pause), and session intention countdown. |
| **Siloed, uncoordinated or toxic group dynamics** | **Governed Co-Creation Hubs** | Communities vote on **how contributions are invited, reviewed (peer consensus), arranged, and reused** under open Creative Commons licenses. |
| **Unlabeled synthetic AI media & deepfakes** | **C2PA Provenance & Synthetic Watermarking** | Every post features verifiable AI labels (*Verified Human, AI-Assisted, Synthetic GenAI*) with model details and prompt disclosure drawers. |
| **Disinformation & viral medical/scientific falsehoods** | **Community Credibility Notes** | Corroborating scientific citations, peer consensus ratios, and disputed-claim alert banners. |
| **Astroturfing & automated bot manipulation** | **Bot Defense & Organic Reach Audits** | Real-time audit on each post showing percentage of verified human engagement vs quarantined automated clusters. |
| **Covert sponsorships & undisclosed affiliate pitches** | **Commercial Intent Transparency** | Mandatory badges for *Organic*, *Sponsored*, *Affiliate*, and automated warnings for *Undisclosed Funnels*. |
| **Child exploitation & unsafe youth environments** | **Age-Adaptive Mode Switcher** | Dynamic profiles for **Adult (Sovereign)**, **Teen (Safe Guardrails)**, and **Kid (Supervised Explorer: zero ads, strict educational whitelist, no stranger DMs)**. |
| **Unaccountable corporate censorship & shadowbanning** | **Algorithmic Explainability & Democratic Appeals** | *"Why Am I Seeing This?"* attribution breakdown with in-place tuning, paired with a public citizen moderation tribunal and audit trail. |
| **Intrusive surveillance capitalism & data broker leaks** | **Local-First Privacy Architecture** | 100% of interest weighting is performed on-device. Zero third-party ad beacons, cross-site trackers, or behavioral profiling. |

---

## 3. Co-Creation Governance Mechanics

The platform empowers participants to co-produce knowledge and creative works for shared topics, events, or social causes:

```mermaid
sequenceDiagram
    autonumber
    actor Contributor as Participant / Contributor
    participant Queue as Hub Review Queue
    actor PeerJury as Peer Community Reviewers
    participant Registry as Live Published Digest

    Contributor->>Queue: Submit draft with declared AI provenance (Human / Assisted)
    Note over Queue: Draft held in review based on Hub governance policy
    PeerJury->>Queue: Inspect citations & technical validity
    PeerJury->>Queue: Cast Peer Approvals (e.g., 2/3 or 3/5 threshold)
    Queue->>Registry: Threshold reached! Automatically merge & publish
    Note over Registry: Published under chosen license (e.g., CC BY-SA 4.0) with multi-author attribution
```

---

## 4. Key Code Components Guide

- [App.jsx](file:///home/piyush-nx/.gemini/antigravity/scratch/ethos-social/src/App.jsx): Core state machine orchestrating deterministic vector ranking, active chapters, and modal dialogs.
- [FeedControls.jsx](file:///home/piyush-nx/.gemini/antigravity/scratch/ethos-social/src/components/FeedControls.jsx): 7-pillar interest sliders, visualizer strip, instant focus presets, and Serendipity Dial.
- [DistractionShieldBar.jsx](file:///home/piyush-nx/.gemini/antigravity/scratch/ethos-social/src/components/DistractionShieldBar.jsx): Session intention timer, vanity metrics toggle, chapter pacing, and AI content filters.
- [PostCard.jsx](file:///home/piyush-nx/.gemini/antigravity/scratch/ethos-social/src/components/PostCard.jsx): Feed item presentation with C2PA inspection, Credibility Notes, and explainability triggers.
- [WhySeeingModal.jsx](file:///home/piyush-nx/.gemini/antigravity/scratch/ethos-social/src/components/WhySeeingModal.jsx): Local mathematical attribution inspector with in-place category and hashtag tuning.
- [ReportModal.jsx](file:///home/piyush-nx/.gemini/antigravity/scratch/ethos-social/src/components/ReportModal.jsx): Granular dispute form connecting directly to the public appeals tribunal.
- [CoCreationHubs.jsx](file:///home/piyush-nx/.gemini/antigravity/scratch/ethos-social/src/components/CoCreationHubs.jsx): Collaborative spaces, governance manifesto, and peer review consensus voting.
- [TransparencyHub.jsx](file:///home/piyush-nx/.gemini/antigravity/scratch/ethos-social/src/components/TransparencyHub.jsx): Public moderation audit, system integrity telemetry, and privacy export tool.
- [ChildSafetyBanner.jsx](file:///home/piyush-nx/.gemini/antigravity/scratch/ethos-social/src/components/ChildSafetyBanner.jsx): Real-time guardian alerts when Teen or Kid safety modes are active.

---

## 5. Verification & Testing Instructions

1. **Access the application**: Open [http://localhost:5173/](http://localhost:5173/) in your web browser.
2. **Test Interest Vector Controls**:
   - Slide **Learning** to 90% and observe scientific & educational content immediately rise to the top.
   - Click the **"Deep Learning & Tech"** or **"Civic Impact & Action"** presets to observe instant feed adaptation.
3. **Test the Serendipity Dial**:
   - Turn the dial from 10% (strict filtered bubble) to 85% (cross-pollination) and notice high-quality divergent perspectives introduced into your stream.
4. **Test the Distraction Shield**:
   - Click **"Vanity Metrics: Visible"** to toggle it to **"Hidden"** — witness like tallies and virality counters vanish in favor of calm resonance indicators.
   - Notice the **Chapter Pacing** bar (Chapter 1 of 2, 4 items) and the mindful reflection pause at the bottom of the chapter.
5. **Inspect Algorithmic Decisions**:
   - Click **"Why this?"** on any card to review the exact on-device score attribution and click **"Reduce topic weight"** to watch the feed adjust in real time.
6. **Test Co-Creation & Peer Review**:
   - Switch to the **"Co-Creation Hubs"** tab.
   - Select the *Global Clean Energy Transition Playbook*.
   - In the **Community Review Queue**, click **"Cast Peer Approval"** on a pending draft — watch it reach the threshold and merge into the live published collection!
   - Click **"Contribute Draft"** or **"Create New Hub"** to test custom participant governance definitions.
7. **Test Content Integrity & Moderation**:
   - Find the health scam post (`post-7`) with the bot warning and disputed credibility note.
   - Click **"Question/Report"** to submit a dispute.
   - Navigate to the **"Trust & Transparency Center"** to track the report, inspect the forensic event log, and cast a citizen vote in the tribunal.
8. **Test Age Safety Modes**:
   - In the top header, click **"Kids"** or **"Teen"** — notice the safety banner appear and high-risk/commercial content automatically filter out.

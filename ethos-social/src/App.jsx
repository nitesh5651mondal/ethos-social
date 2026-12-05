import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import ChildSafetyBanner from './components/ChildSafetyBanner';
import DistractionShieldBar from './components/DistractionShieldBar';
import FeedControls from './components/FeedControls';
import PostCard from './components/PostCard';
import WhySeeingModal from './components/WhySeeingModal';
import ReportModal from './components/ReportModal';
import C2paInspectorModal from './components/C2paInspectorModal';
import BotVelocityModal from './components/BotVelocityModal';
import GuardianModal from './components/GuardianModal';
import CreatePostModal from './components/CreatePostModal';
import CoCreationHubs from './components/CoCreationHubs';
import CreateHubModal from './components/CreateHubModal';
import TransparencyHub from './components/TransparencyHub';
import StitchStudio from './components/StitchStudio';
import AdminDashboard from './components/AdminDashboard';
import SuperStack from './components/SuperStack';
import DirectMessagesModal from './components/DirectMessagesModal';
import ArchitectureExplorer from './components/ArchitectureExplorer';
import KeyJourneysTour from './components/KeyJourneysTour';
import FeedIntentSwissPoster from './components/FeedIntentSwissPoster';
import CommunitySpace from './components/CommunitySpace';
import PasskeyAuthModal from './components/PasskeyAuthModal';
import FeedPresetsModal from './components/FeedPresetsModal';
import MyPostsSection from './components/MyPostsSection';

import { INITIAL_POSTS } from './data/initialPosts';
import { INITIAL_HUBS } from './data/initialHubs';
import { INITIAL_APPEALS } from './data/initialAppeals';
import { INITIAL_STITCH_CHALLENGES } from './data/initialStitchChallenges';
import { CATEGORIES, PRESET_MODES } from './constants/categories';
import { FOCUS_MODES } from './constants/focusModes';

import { 
  Compass, 
  Sparkles, 
  Sliders, 
  BookOpen, 
  Layers, 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck,
  RotateCcw,
  Film,
  Server,
  Cpu
} from 'lucide-react';

export default function App() {
  // Navigation & Age Profile
  const [activeTab, setActiveTab] = useState('feed'); // 'feed' | 'stitch' | 'hubs' | 'admin' | 'transparency' | 'architecture'
  const [navigationWipe, setNavigationWipe] = useState(null);
  const [ageMode, setAgeMode] = useState('adult'); // 'adult' | 'teen' | 'kid'

  const handleFeatureNavigation = (nextTab, origin) => {
    if (nextTab === activeTab) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveTab(nextTab);
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const x = origin?.x ?? width / 2;
    const y = origin?.y ?? height / 2;
    const radius = Math.ceil(Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 24);

    setNavigationWipe({ tab: nextTab, x, y, radius, phase: 'seed' });
    requestAnimationFrame(() => {
      setNavigationWipe((wipe) => wipe ? { ...wipe, phase: 'cover' } : wipe);
    });
  };

  const advanceNavigationWipe = (event) => {
    if (event.propertyName !== 'transform' || !navigationWipe) return;
    if (navigationWipe.phase === 'cover') {
      setActiveTab(navigationWipe.tab);
      setNavigationWipe({ ...navigationWipe, phase: 'reveal' });
    } else if (navigationWipe.phase === 'reveal') {
      setNavigationWipe(null);
    }
  };

  // Focus Mode & Feed Intentions
  const [activeFocusMode, setActiveFocusMode] = useState(null); // 'deep_learning' | 'flow_state' | 'serendipity_horizon' | 'creative_jam' | 'guardian_safe'
  const [interestWeights, setInterestWeights] = useState({
    learning: 30,
    technology: 25,
    art: 15,
    sports: 10,
    entertainment: 5,
    personal: 5,
    social_causes: 10
  });
  const [serendipity, setSerendipity] = useState(35);
  const [activePreset, setActivePreset] = useState('custom');

  // Distraction Shield Settings
  const [hideVanityMetrics, setHideVanityMetrics] = useState(false);
  const [useChapterPagination, setUseChapterPagination] = useState(true);
  const [currentChapter, setCurrentChapter] = useState(1);
  const itemsPerChapter = 4;
  const [aiFilter, setAiFilter] = useState('all'); // 'all' | 'human_only' | 'ai_only'
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSessionMinutes, setActiveSessionMinutes] = useState(20);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');

  // Core Data
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [challenges, setChallenges] = useState(INITIAL_STITCH_CHALLENGES);
  const [hubs, setHubs] = useState(INITIAL_HUBS);
  const [appeals, setAppeals] = useState(INITIAL_APPEALS);

  // Active Modals
  const [activeWhySeeingPost, setActiveWhySeeingPost] = useState(null);
  const [activeReportPost, setActiveReportPost] = useState(null);
  const [activeC2paPost, setActiveC2paPost] = useState(null);
  const [activeBotVelocityPost, setActiveBotVelocityPost] = useState(null);
  const [isGuardianModalOpen, setIsGuardianModalOpen] = useState(false);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [isCreateHubOpen, setIsCreateHubOpen] = useState(false);

  // Muted tags or topics
  const [mutedTags, setMutedTags] = useState([]);

  // New Feature States (Persistence, Passkey, Live SSE, Community, Presets)
  const [currentUser, setCurrentUser] = useState(null);
  const [isPasskeyModalOpen, setIsPasskeyModalOpen] = useState(false);
  const [isDmModalOpen, setIsDmModalOpen] = useState(false);
  const [isPresetsModalOpen, setIsPresetsModalOpen] = useState(false);
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [liveConnected, setLiveConnected] = useState(false);
  const [liveToast, setLiveToast] = useState(null);
  const [guilds, setGuilds] = useState([]);
  const [messages, setMessages] = useState([]);
  const [voiceRooms, setVoiceRooms] = useState([]);
  const [feedPresets, setFeedPresets] = useState([]);
  const [fediverseAccounts, setFediverseAccounts] = useState([]);
  const [fediversePosts, setFediversePosts] = useState([]);

  // Hydrate persistent state & connect SSE live updates
  useEffect(() => {
    fetch('http://localhost:3001/api/state')
      .then(r => r.json())
      .then(data => {
        if (data.posts?.length) {
          setPosts(prev => {
            const ids = new Set(data.posts.map(p => p.id));
            return [...data.posts, ...prev.filter(p => !ids.has(p.id))];
          });
        }
        if (data.guilds) setGuilds(data.guilds);
        if (data.messages) setMessages(data.messages);
        if (data.voiceRooms) setVoiceRooms(data.voiceRooms);
        if (data.feedPresets) setFeedPresets(data.feedPresets);
        if (data.fediverseAccounts) setFediverseAccounts(data.fediverseAccounts);
        if (data.fediversePosts) setFediversePosts(data.fediversePosts);
      })
      .catch(() => {});

    const es = new EventSource('http://localhost:3001/api/events');
    es.onopen = () => setLiveConnected(true);
    es.onmessage = (evt) => {
      try {
        const parsed = JSON.parse(evt.data);
        if (parsed.type && parsed.type !== 'connected') {
          setLiveToast(`Live: ${parsed.type.replace(/_/g, ' ')}`);
          setTimeout(() => setLiveToast(null), 4000);
        }
      } catch {}
    };
    es.onerror = () => setLiveConnected(false);
    return () => es.close();
  }, []);

  // Handle Focus Mode Switcher
  const handleApplyFocusMode = (mode) => {
    setActiveFocusMode(mode.id);
    setInterestWeights({ ...mode.defaultWeights });
    setSerendipity(mode.serendipity);
    setHideVanityMetrics(mode.hideVanityMetrics);
    setUseChapterPagination(mode.useChapterPagination);
    setAiFilter(mode.aiFilter);
    setCurrentChapter(1);
  };

  // Dynamic Algorithmic Feed Ranking based on user vector weights
  const rankedPosts = useMemo(() => {
    return posts
      .filter((post) => {
        // Age mode filtering
        if (ageMode === 'kid') {
          if (post.ageRating === 'adult_only' || post.flaggedHarmful) return false;
          if (post.commercialTransparency?.type !== 'organic') return false; // Zero commercials for kids
        } else if (ageMode === 'teen') {
          if (post.ageRating === 'adult_only' || post.flaggedHarmful) return false;
        }

        // AI Provenance filter
        if (aiFilter === 'human_only' && post.aiProvenance?.type !== 'human') return false;
        if (aiFilter === 'ai_only' && post.aiProvenance?.type === 'human') return false;

        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = post.title.toLowerCase().includes(q);
          const matchesContent = post.content.toLowerCase().includes(q);
          const matchesTag = post.tags?.some(t => t.toLowerCase().includes(q));
          const matchesAuthor = post.author.name.toLowerCase().includes(q) || post.author.handle.toLowerCase().includes(q);
          if (!matchesTitle && !matchesContent && !matchesTag && !matchesAuthor) return false;
        }

        // Category filter if active
        if (selectedCategoryFilter !== 'all') {
          if (post.category !== selectedCategoryFilter && post.secondaryCategory !== selectedCategoryFilter) return false;
        }

        // Muted tags filter
        if (mutedTags.length > 0 && post.tags?.some(t => mutedTags.includes(t))) {
          return false;
        }

        return true;
      })
      .map((post) => {
        // Stitched reel boost: surface community collaborations prominently
        const stitchBonus = post.isStitchedReel ? 30 : 0;

        // Calculate deterministic vector dot-product
        let vectorScore = 0;
        Object.entries(interestWeights).forEach(([catId, weight]) => {
          const postCatAffinity = post.interests?.[catId] || 0;
          vectorScore += (weight * postCatAffinity) / 100;
        });

        // Add Serendipity boost for cross-disciplinary discovery
        const serendipityFactor = (serendipity / 100);
        let diversityBonus = 0;
        Object.entries(interestWeights).forEach(([catId, weight]) => {
          if (weight <= 10 && (post.interests?.[catId] || 0) > 30) {
            diversityBonus += ((post.interests[catId] * serendipityFactor) * 0.45);
          }
        });

        // Trust score weighting & bot penalty
        const trustMultiplier = post.author?.trustScore ? (post.author.trustScore / 100) : 0.9;
        const botPenalty = post.author?.humanVerification === 'bot_flagged' ? 0.3 : 1.0;

        const finalScore = (vectorScore + diversityBonus + stitchBonus) * trustMultiplier * botPenalty;

        return {
          ...post,
          _computedScore: Math.round(finalScore)
        };
      })
      .sort((a, b) => b._computedScore - a._computedScore);
  }, [posts, interestWeights, serendipity, ageMode, aiFilter, searchQuery, selectedCategoryFilter, mutedTags]);

  // Paginated chapters vs continuous
  const totalChapters = Math.max(1, Math.ceil(rankedPosts.length / itemsPerChapter));
  const displayedPosts = useMemo(() => {
    if (!useChapterPagination) {
      return rankedPosts;
    }
    const startIndex = (currentChapter - 1) * itemsPerChapter;
    return rankedPosts.slice(startIndex, startIndex + itemsPerChapter);
  }, [rankedPosts, useChapterPagination, currentChapter]);

  // Handle post creation
  const handleCreatePost = (newPost) => {
    const taggedPost = { ...newPost, isUserCreated: true };
    setPosts([taggedPost, ...posts]);
    fetch('http://localhost:3001/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taggedPost)
    }).catch(() => {});
  };

  // Handle publish stitched video reel to feed
  const handlePublishStitchToFeed = (stitchedPost) => {
    setPosts([stitchedPost, ...posts]);
    setActiveTab('feed');
    setCurrentChapter(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle report submission
  const handleSubmitReport = (newReport) => {
    setAppeals([newReport, ...appeals]);
    setPosts(prev => prev.map(p => {
      if (p.id === newReport.targetPostId) {
        return {
          ...p,
          flaggedHarmful: true
        };
      }
      return p;
    }));
  };

  // Handle appeal vote
  const handleVoteAppeal = (appealId, voteType) => {
    setAppeals(prev => prev.map(a => {
      if (a.id === appealId) {
        return {
          ...a,
          communityVotes: {
            agreeViolation: voteType === 'agree' ? a.communityVotes.agreeViolation + 1 : a.communityVotes.agreeViolation,
            disagreeViolation: voteType === 'disagree' ? a.communityVotes.disagreeViolation + 1 : a.communityVotes.disagreeViolation
          }
        };
      }
      return a;
    }));
  };

  // In-place algorithmic tuning from WhySeeingModal
  const handleTuneTopicDown = (catId) => {
    setInterestWeights(prev => ({
      ...prev,
      [catId]: Math.max(0, (prev[catId] || 0) - 10)
    }));
    setActivePreset('custom');
    setActiveFocusMode(null);
  };

  const handleMuteTag = (tag) => {
    setMutedTags(prev => [...prev, tag]);
  };

  // Quarantine post from bot modal or admin
  const handleQuarantinePost = (postId) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          author: { ...p.author, humanVerification: 'bot_flagged', trustScore: 25 },
          popularityAudit: { ...p.popularityAudit, organicReachPct: 35 }
        };
      }
      return p;
    }));
  };

  // Co-creation Hubs actions
  const handleCreateHub = (newHub) => {
    setHubs([newHub, ...hubs]);
  };

  const handleApproveDraft = (hubId, draftId) => {
    setHubs(prevHubs => prevHubs.map(hub => {
      if (hub.id !== hubId) return hub;

      const draftIndex = hub.reviewQueue.findIndex(d => d.id === draftId);
      if (draftIndex === -1) return hub;

      const draft = hub.reviewQueue[draftIndex];
      const updatedApprovals = draft.approvalsCount + 1;
      const threshold = draft.requiredApprovals || 2;

      if (updatedApprovals >= threshold) {
        const newPublished = {
          id: `pub-${Date.now()}`,
          title: draft.title,
          content: draft.content,
          author: draft.author,
          section: draft.section,
          publishedAt: 'Just now (Peer Consensus Approved)',
          endorsements: updatedApprovals
        };

        const remainingDrafts = hub.reviewQueue.filter(d => d.id !== draftId);

        return {
          ...hub,
          reviewQueue: remainingDrafts,
          publishedContributions: [newPublished, ...hub.publishedContributions]
        };
      } else {
        const updatedQueue = [...hub.reviewQueue];
        updatedQueue[draftIndex] = {
          ...draft,
          approvalsCount: updatedApprovals
        };
        return {
          ...hub,
          reviewQueue: updatedQueue
        };
      }
    }));
  };

  const handleSubmitHubDraft = (hubId, newDraft) => {
    setHubs(prevHubs => prevHubs.map(hub => {
      if (hub.id === hubId) {
        return {
          ...hub,
          reviewQueue: [newDraft, ...(hub.reviewQueue || [])]
        };
      }
      return hub;
    }));
  };

  // Handle Evaluator Guided Journey Selection
  const handleSelectJourney = (journey) => {
    setActiveTab(journey.tab);
    if (journey.targetFocusMode) {
      const mode = FOCUS_MODES.find(m => m.id === journey.targetFocusMode);
      if (mode) handleApplyFocusMode(mode);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // New Feature Handlers
  const handleToggleJoinGuild = async (id) => {
    const res = await fetch(`http://localhost:3001/api/guilds/${id}/join`, { method: 'POST' });
    const data = await res.json();
    if (data.success) setGuilds(prev => prev.map(g => g.id === id ? data.guild : g));
  };

  const handleCreateGuild = async (payload) => {
    const res = await fetch('http://localhost:3001/api/guilds', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) setGuilds(prev => [data.guild, ...prev]);
  };

  const handleSendMessage = async ({ to, text }) => {
    const res = await fetch('http://localhost:3001/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, text, ageMode })
    });
    const data = await res.json();
    if (!res.ok) return data.error || 'Message blocked by Guardian Policy';
    if (data.success) setMessages(prev => [...prev, data.message]);
    return null;
  };

  const handleToggleJoinVoiceRoom = async (id) => {
    const res = await fetch(`http://localhost:3001/api/voice-rooms/${id}/join`, { method: 'POST' });
    const data = await res.json();
    if (data.success) setVoiceRooms(prev => prev.map(r => r.id === id ? data.room : r));
  };

  const handleCreateVoiceRoom = async (payload) => {
    const res = await fetch('http://localhost:3001/api/voice-rooms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) setVoiceRooms(prev => [data.room, ...prev]);
  };

  const handleFollowFediverse = async (handle) => {
    const res = await fetch('http://localhost:3001/api/fediverse/follow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ handle })
    });
    const data = await res.json();
    if (data.success && data.accounts) setFediverseAccounts(data.accounts);
  };

  const handleShareFediverse = async (content) => {
    const res = await fetch('http://localhost:3001/api/fediverse/share', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content })
    });
    const data = await res.json();
    if (data.success) setFediversePosts(prev => [data.post, ...prev]);
  };

  const handleSavePreset = async (name) => {
    const res = await fetch('http://localhost:3001/api/presets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, serendipity, hideVanityMetrics, aiFilter, interestWeights })
    });
    const data = await res.json();
    if (data.success) setFeedPresets(prev => [data.preset, ...prev]);
  };

  const handleApplyPreset = (preset) => {
    if (preset.interestWeights) setInterestWeights(preset.interestWeights);
    if (typeof preset.serendipity === 'number') setSerendipity(preset.serendipity);
    if (typeof preset.hideVanityMetrics === 'boolean') setHideVanityMetrics(preset.hideVanityMetrics);
    if (preset.aiFilter) setAiFilter(preset.aiFilter);
    setActiveTab('feed');
  };

  return (
    <div
      className="min-h-screen text-[#FFF0DC] flex flex-col font-sans selection:bg-[#FFF0DC] selection:text-[#790B13] relative overflow-x-hidden"
      style={{ background: 'radial-gradient(circle at 70% 20%, #96101b 0%, #790B13 45%, #3d0408 100%)' }}
    >
      {/* Global Spider-Verse Webs & Hanging Spider Layer */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-10 sm:opacity-20"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        {/* Top-left web */}
        <g stroke="#FFF0DC" strokeWidth="1" fill="none">
          <path d="M0,0 L220,75 M0,0 L170,150 M0,0 L95,210 M0,0 L30,240" />
          <path d="M60,0 Q52,42 0,60 M120,0 Q105,84 0,120 M180,0 Q158,126 0,180" />
        </g>
        {/* Hanging spider on silk thread (top-right) */}
        <line x1="1340" y1="0" x2="1340" y2="145" stroke="#FFF0DC" strokeWidth="1.2" opacity="0.8" />
        <g transform="translate(1340, 155)" fill="#FFF0DC" stroke="#FFF0DC" strokeWidth="1.5">
          <ellipse cx="0" cy="0" rx="6" ry="8" />
          <circle cx="0" cy="10" r="4" />
          <path d="M-5,-2 L-16,-10 M-6,1 L-18,2 M-5,4 L-16,12 M5,-2 L16,-10 M6,1 L18,2 M5,4 L16,12" fill="none" />
        </g>
        {/* Bottom-right web */}
        <g stroke="#FFF0DC" strokeWidth="1" fill="none">
          <path d="M1440,900 L1220,825 M1440,900 L1270,750 M1440,900 L1345,690" />
          <path d="M1380,900 Q1388,858 1440,840 M1320,900 Q1335,816 1440,780" />
        </g>
      </svg>
      
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleFeatureNavigation}
        ageMode={ageMode}
        setAgeMode={setAgeMode}
        setIsCreatePostOpen={setIsCreatePostOpen}
        onOpenGuardianModal={() => setIsGuardianModalOpen(true)}
        onOpenPasskeyModal={() => setIsPasskeyModalOpen(true)}
        onOpenDmModal={() => setIsDmModalOpen(true)}
        onOpenPresetsModal={() => setIsPresetsModalOpen(true)}
        onOpenGuidedTour={() => setIsTourOpen(true)}
        liveConnected={liveConnected}
        currentUser={currentUser}
        unreadAppealsCount={appeals.filter(a => a.status === 'under_community_review').length}
      />

      {navigationWipe && (
        <svg
          aria-hidden="true"
          className="pointer-events-auto fixed z-[100] overflow-visible"
          onTransitionEnd={advanceNavigationWipe}
          width={navigationWipe.radius * 2}
          height={navigationWipe.radius * 2}
          viewBox={`0 0 ${navigationWipe.radius * 2} ${navigationWipe.radius * 2}`}
          style={{
            left: navigationWipe.x - navigationWipe.radius,
            top: navigationWipe.y - navigationWipe.radius,
            transform: navigationWipe.phase === 'cover' ? 'scale(1)' : 'scale(0.001)',
            transformOrigin: 'center',
            transition: navigationWipe.phase === 'seed'
              ? 'none'
              : 'transform 520ms cubic-bezier(0.72, 0, 0.24, 1)'
          }}
        >
          <defs>
            <radialGradient id="webShotGradient" cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#EF233C" />
              <stop offset="48%" stopColor="#A41120" />
              <stop offset="100%" stopColor="#3D0408" />
            </radialGradient>
          </defs>
          <circle
            cx={navigationWipe.radius}
            cy={navigationWipe.radius}
            r={navigationWipe.radius}
            fill="url(#webShotGradient)"
          />
          <g
            fill="none"
            stroke="#FFF0DC"
            strokeWidth="1.5"
            strokeOpacity="0.72"
            vectorEffect="non-scaling-stroke"
          >
            {Array.from({ length: 18 }, (_, index) => {
              const angle = (Math.PI * 2 * index) / 18;
              const cx = navigationWipe.radius;
              const cy = navigationWipe.radius;
              return (
                <line
                  key={`web-ray-${index}`}
                  x1={cx}
                  y1={cy}
                  x2={cx + Math.cos(angle) * navigationWipe.radius}
                  y2={cy + Math.sin(angle) * navigationWipe.radius}
                />
              );
            })}
            {Array.from({ length: 8 }, (_, ringIndex) => {
              const ringRadius = navigationWipe.radius * ((ringIndex + 1) / 8);
              const points = Array.from({ length: 18 }, (_, index) => {
                const angle = (Math.PI * 2 * index) / 18;
                const cx = navigationWipe.radius + Math.cos(angle) * ringRadius;
                const cy = navigationWipe.radius + Math.sin(angle) * ringRadius;
                return `${cx},${cy}`;
              }).join(' ');
              return <polygon key={`web-ring-${ringIndex}`} points={points} />;
            })}
          </g>
          <circle
            cx={navigationWipe.radius}
            cy={navigationWipe.radius}
            r="4"
            fill="#FFF0DC"
          />
        </svg>
      )}

      {liveToast && (
        <div className="fixed bottom-4 right-4 z-50 px-4 py-2.5 rounded-xl bg-emerald-950/90 border border-emerald-400/40 text-emerald-200 text-xs font-bold shadow-xl">
          ⚡ {liveToast}
        </div>
      )}

      {/* Child & Family Safety Banner */}
      <ChildSafetyBanner
        ageMode={ageMode}
        setAgeMode={setAgeMode}
      />

      {/* Main Container */}
      <main className={`min-w-0 flex-1 max-w-7xl w-full mx-auto px-2.5 py-3 sm:px-6 sm:py-5 lg:px-8 lg:py-6 ${activeTab === 'feed' ? '' : 'feature-screen'}`}>
        
        {/* Guided Tour drawer (opened from the header brand block) */}
        <KeyJourneysTour
          isOpen={isTourOpen}
          onClose={() => setIsTourOpen(false)}
          onSelectJourney={handleSelectJourney}
        />

        {/* Tab 1: Main Feed & Intentions (Swiss Bubble Poster Theme) */}
        {activeTab === 'feed' && (
          <FeedIntentSwissPoster
            rankedPosts={rankedPosts}
            displayedPosts={displayedPosts}
            useChapterPagination={useChapterPagination}
            setUseChapterPagination={setUseChapterPagination}
            currentChapter={currentChapter}
            setCurrentChapter={setCurrentChapter}
            totalChapters={totalChapters}
            hideVanityMetrics={hideVanityMetrics}
            setHideVanityMetrics={setHideVanityMetrics}
            aiFilter={aiFilter}
            setAiFilter={setAiFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeSessionMinutes={activeSessionMinutes}
            setActiveSessionMinutes={setActiveSessionMinutes}
            selectedCategoryFilter={selectedCategoryFilter}
            setSelectedCategoryFilter={setSelectedCategoryFilter}
            interestWeights={interestWeights}
            setInterestWeights={setInterestWeights}
            serendipity={serendipity}
            setSerendipity={setSerendipity}
            activePreset={activePreset}
            setActivePreset={setActivePreset}
            activeFocusMode={activeFocusMode}
            setActiveFocusMode={setActiveFocusMode}
            onApplyFocusMode={handleApplyFocusMode}
            mutedTags={mutedTags}
            setMutedTags={setMutedTags}
            onOpenWhySeeing={setActiveWhySeeingPost}
            onOpenReport={setActiveReportPost}
            onOpenC2pa={setActiveC2paPost}
            onOpenBotVelocity={setActiveBotVelocityPost}
          />
        )}

        {/* Tab 2: Moderator Video Stitch Studio */}
        {activeTab === 'stitch' && (
          <StitchStudio
            challenges={challenges}
            onPublishStitchToFeed={handlePublishStitchToFeed}
          />
        )}

        {/* Tab 3: Co-Creation Hubs */}
        {activeTab === 'hubs' && (
          <CoCreationHubs
            hubs={hubs}
            onApproveDraft={handleApproveDraft}
            onSubmitHubDraft={handleSubmitHubDraft}
            setIsCreateHubOpen={setIsCreateHubOpen}
          />
        )}

        {/* Tab 4: Administrator Operations Center */}
        {activeTab === 'super_stack' && (
          <SuperStack />
        )}

        {/* Tab 5: Trust & Transparency Center */}
        {activeTab === 'transparency' && (
          <TransparencyHub
            appeals={appeals}
            onVoteAppeal={handleVoteAppeal}
            interestWeights={interestWeights}
            ageMode={ageMode}
          />
        )}

        {/* Tab 6: Architecture, Secure APIs & Scalability Explorer + Admin Operations Center */}
        {activeTab === 'architecture' && (
          <div className="space-y-8">
            <ArchitectureExplorer />
            <AdminDashboard
              posts={posts}
              appeals={appeals}
              hubs={hubs}
              challenges={challenges}
              onQuarantinePost={handleQuarantinePost}
              onResolveAppeal={(appealId, resolution) => {
                setAppeals(prev => prev.map(a => {
                  if (a.id !== appealId) return a;
                  return {
                    ...a,
                    status: resolution === 'safe' ? 'resolved_safe' : 'resolved_quarantined',
                    statusLabel: resolution === 'safe' ? 'Upheld as Safe (Admin)' : 'Quarantined (Admin)',
                    statusColor: resolution === 'safe' ? 'emerald' : 'rose'
                  };
                }));
              }}
            />
          </div>
        )}

      </main>

      {/* Modals */}
      {activeTab === 'my_posts' && (
        <div className="feature-screen min-w-0 max-w-7xl w-full mx-auto px-2.5 pb-6 sm:px-6 sm:pb-8 lg:px-8">
          <MyPostsSection
            posts={posts}
            currentUser={currentUser}
            ageMode={ageMode}
            hideVanityMetrics={hideVanityMetrics}
            onOpenWhySeeing={setActiveWhySeeingPost}
            onOpenReport={setActiveReportPost}
            onOpenC2pa={setActiveC2paPost}
            onOpenBotVelocity={setActiveBotVelocityPost}
            onOpenCreatePost={() => setIsCreatePostOpen(true)}
          />
        </div>
      )}

      {activeWhySeeingPost && (
        <WhySeeingModal
          post={activeWhySeeingPost}
          onClose={() => setActiveWhySeeingPost(null)}
          interestWeights={interestWeights}
          serendipity={serendipity}
          onTuneTopicDown={handleTuneTopicDown}
          onMuteTag={handleMuteTag}
        />
      )}

      {activeReportPost && (
        <ReportModal
          post={activeReportPost}
          onClose={() => setActiveReportPost(null)}
          onSubmitReport={handleSubmitReport}
        />
      )}

      {activeC2paPost && (
        <C2paInspectorModal
          post={activeC2paPost}
          onClose={() => setActiveC2paPost(null)}
        />
      )}

      {activeBotVelocityPost && (
        <BotVelocityModal
          post={activeBotVelocityPost}
          onClose={() => setActiveBotVelocityPost(null)}
          onQuarantinePost={handleQuarantinePost}
        />
      )}

      <GuardianModal
        isOpen={isGuardianModalOpen}
        onClose={() => setIsGuardianModalOpen(false)}
        ageMode={ageMode}
        setAgeMode={setAgeMode}
        activeSessionMinutes={activeSessionMinutes}
        setActiveSessionMinutes={setActiveSessionMinutes}
      />

      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
        onSubmitPost={handleCreatePost}
        hubs={hubs}
      />

      <CreateHubModal
        isOpen={isCreateHubOpen}
        onClose={() => setIsCreateHubOpen(false)}
        onSubmitHub={handleCreateHub}
      />

      <PasskeyAuthModal
        isOpen={isPasskeyModalOpen}
        onClose={() => setIsPasskeyModalOpen(false)}
        currentUser={currentUser}
        onAuthSuccess={(user) => setCurrentUser(user)}
      />

      <DirectMessagesModal
        isOpen={isDmModalOpen}
        onClose={() => setIsDmModalOpen(false)}
        currentUser={currentUser}
      />

      <FeedPresetsModal
        isOpen={isPresetsModalOpen}
        onClose={() => setIsPresetsModalOpen(false)}
        presets={feedPresets}
        onSavePreset={handleSavePreset}
        onApplyPreset={handleApplyPreset}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-5 px-3 mt-8 text-center text-[11px] text-slate-500 sm:mt-12 sm:px-4 sm:py-6 sm:text-xs">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-3 lg:flex-row">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Ethos Open Framework • User Sovereignty & Trust • Zero Surveillance</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-slate-400 sm:gap-4">
            <span>Client-Side Intent Vector Scoring</span>
            <span>•</span>
            <span>C2PA Metadata Standard</span>
            <span>•</span>
            <span>Democratic Video Stitching</span>
            <span>•</span>
            <span>Anti-Sybil Defense</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

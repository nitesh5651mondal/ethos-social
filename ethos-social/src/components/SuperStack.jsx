import React, { useState, useRef, useEffect } from 'react';
import rajShamaniAudio from '../assets/audio/figuring-out-raj-shamani.m4a';
import Peer from 'peerjs';
import {
  Newspaper,
  Mic,
  Video,
  CalendarClock,
  MessageSquare,
  Users,
  Sparkles,
  Send,
  Play,
  Pause,
  Lock,
  Globe,
  Code,
  Image as ImageIcon,
  BarChart2,
  Link2,
  Repeat2,
  Heart,
  Radio,
  CheckCircle2,
  Copy,
  Plus,
  Rss,
  UserPlus,
  Eye,
  BookOpen,
  Sparkle,
  Terminal,
  Trash2
} from 'lucide-react';

const INITIAL_NOTES = [
  {
    id: 'note-1',
    author: 'Elena Vance',
    handle: '@elena_vance',
    time: '18m ago',
    content: 'Just published our deep dive on sovereign AI infrastructure & local-first publishing. Zero ad trackers, 100% reader-funded.',
    restacks: 42,
    likes: 189,
    restacked: false,
    liked: false
  },
  {
    id: 'note-2',
    author: 'Arvind Krishnan',
    handle: '@arvind_macro',
    time: '1h ago',
    content: 'Quote from today’s issue: "When writers own their distribution and RSS feed, algorithmic volatility stops dictating editorial depth."',
    restacks: 29,
    likes: 134,
    restacked: false,
    liked: false
  }
];

const INITIAL_EPISODES = [
  {
    id: 'ep-raj-1',
    title: 'Figuring Out with Raj Shamani: Building Sovereign Creators, Wealth & Mindset',
    duration: '2:30:40',
    access: 'free',
    published: 'Today',
    plays: 3420,
    audioUrl: rajShamaniAudio
  },
  {
    id: 'ep-1',
    title: 'Ep. 42: Inside Decentralized Publishing & Reader-Owned Media',
    duration: '05:45',
    access: 'free',
    published: '2 days ago',
    plays: 1420,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: 'ep-2',
    title: 'Ep. 43 (Subscriber-Only): Monetizing Niche Research Without Paywall Fatigue',
    duration: '51:08',
    access: 'paid',
    published: '5 hours ago',
    plays: 618,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  }
];

function formatAudioTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const totalSeconds = Math.floor(seconds);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
    : `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
}

function PodcastAudioPlayer({ episode, playing, onToggle, onEnded }) {
  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loadFailed, setLoadFailed] = useState(false);
  const fallbackDuration = episode.duration.split(':').reduce((total, part) => total * 60 + Number(part), 0);
  const totalDuration = duration || fallbackDuration;
  const progress = totalDuration ? Math.min((currentTime / totalDuration) * 100, 100) : 0;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.play().catch(() => setLoadFailed(true));
    } else {
      audio.pause();
    }
  }, [playing]);

  const seekTo = (event) => {
    const nextTime = Number(event.target.value);
    if (audioRef.current) audioRef.current.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <div
      role="group"
      aria-label={`${episode.title} audio player`}
      className="flex w-full min-w-0 items-center gap-2.5 rounded-full border border-[#FFF0DC]/15 bg-[#3D0408]/45 px-3 py-2 sm:w-[min(100%,390px)] sm:shrink-0"
    >
      <audio
        ref={audioRef}
        src={episode.audioUrl}
        preload="none"
        className="sr-only"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => {
          setDuration(event.currentTarget.duration);
          setLoadFailed(false);
        }}
        onEnded={onEnded}
        onError={() => setLoadFailed(true)}
      />
      <button
        type="button"
        onClick={onToggle}
        aria-label={playing ? 'Pause episode' : 'Play episode'}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF0DC] text-[#790B13] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7B84B]"
      >
        {playing ? <Pause className="h-3.5 w-3.5" fill="currentColor" /> : <Play className="ml-0.5 h-3.5 w-3.5" fill="currentColor" />}
      </button>
      <span className="w-10 shrink-0 text-right font-mono text-[10px] tabular-nums text-[#FFF0DC]/75">
        {loadFailed ? 'Audio' : formatAudioTime(currentTime)}
      </span>
      <input
        type="range"
        min="0"
        max={totalDuration || 1}
        step="0.1"
        value={Math.min(currentTime, totalDuration || 0)}
        onChange={seekTo}
        aria-label="Seek through episode"
        className="ethos-audio-slider min-w-0 flex-1"
        style={{ '--audio-progress': `${progress}%` }}
        disabled={!duration}
      />
      <span className="w-10 shrink-0 font-mono text-[10px] tabular-nums text-[#FFF0DC]/55">
        {formatAudioTime(totalDuration)}
      </span>
    </div>
  );
}

const INITIAL_RECOMMENDATIONS = [
  {
    id: 'rec-1',
    name: 'Silicon & Sovereignty',
    author: 'Marcus Chen',
    tagline: 'Weekly briefings on semiconductors, robotics, and open compute.',
    subscribers: '28.4K',
    subscribed: false
  },
  {
    id: 'rec-2',
    name: 'Civic Ledger',
    author: 'Prof. Siddharth Nair',
    tagline: 'Constitutional law, federalism, and public policy explainers.',
    subscribers: '19.1K',
    subscribed: false
  },
  {
    id: 'rec-3',
    name: 'Clean Grid Dispatch',
    author: 'Meera Deshmukh',
    tagline: 'Utility-scale solar, battery storage, and grid engineering.',
    subscribers: '14.7K',
    subscribed: false
  }
];

const INITIAL_FEED_POSTS = [
  {
    id: 'sf-1',
    type: 'pictorial',
    badge: 'PICTORIAL',
    author: 'Miles Morales',
    handle: '@brooklyn_frames',
    time: '12m ago',
    title: 'Neon Rain Over Neo-Mumbai & Brooklyn',
    content: 'Captured long-exposure street reflections after midnight. Sometimes the city looks like a living comic panel.',
    image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900&auto=format&fit=crop&q=80',
    likes: 412,
    liked: false
  },
  {
    id: 'sf-2',
    type: 'thought',
    badge: 'THOUGHTS',
    author: 'Gwen Stacy',
    handle: '@ghost_spider_writes',
    time: '45m ago',
    title: 'On Creative Leap of Faiths',
    content: 'You never feel 100% ready before hitting publish. Every great newsletter, song, or codebase starts as a messy draft that someone was brave enough to share.',
    likes: 289,
    liked: false
  },
  {
    id: 'sf-3',
    type: 'book',
    badge: 'BOOK LINES',
    author: 'Peter B. Parker',
    handle: '@vintage_pages',
    time: '2h ago',
    title: 'From "Meditations" — Marcus Aurelius',
    quote: '"You have power over your mind — not outside events. Realize this, and you will find strength."',
    content: 'A timeless reminder for builders and writers navigating noisy timelines.',
    likes: 530,
    liked: false
  },
  {
    id: 'sf-4',
    type: 'pictorial',
    badge: 'PICTORIAL',
    author: 'Hobie Brown',
    handle: '@punk_collage',
    time: '4h ago',
    title: 'Analog Zines & Risograph Print Studio',
    content: 'Cut-and-paste typography still hits harder than any sterile template. Long live independent print & digital zines.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900&auto=format&fit=crop&q=80',
    likes: 347,
    liked: false
  },
  {
    id: 'sf-5',
    type: 'book',
    badge: 'BOOK LINES',
    author: 'Ananya Verma',
    handle: '@ananya_reads',
    time: '6h ago',
    title: 'From "The Creative Act" — Rick Rubin',
    quote: '"The universe is not static. Neither are you. Every frame you make is a snapshot of who you were in that exact second."',
    content: 'Worth keeping pinned above your desk.',
    likes: 418,
    liked: false
  },
  {
    id: 'sf-6',
    type: 'thought',
    badge: 'THOUGHTS',
    author: 'Arvind Krishnan',
    handle: '@arvind_macro',
    time: '7h ago',
    title: 'Why Signal Beats Noise in 2026',
    content: 'Attention is finite. The platforms that respect your time—by letting you tune your own feed and read without dopamine traps—will win long-term trust.',
    likes: 312,
    liked: false
  },
  {
    id: 'sf-7',
    type: 'thought',
    badge: 'THOUGHTS',
    author: 'Meera Deshmukh',
    handle: '@meera_renewables',
    time: '9h ago',
    title: 'Small Teams, High Conviction',
    content: 'Most breakthroughs I have seen in clean energy and software came from 3–5 curious people who refused to wait for permission.',
    likes: 276,
    liked: false
  },
  {
    id: 'sf-8',
    type: 'book',
    badge: 'BOOK LINES',
    author: 'Kabir Sen',
    handle: '@kabir_books',
    time: '11h ago',
    title: 'From "Atomic Habits" — James Clear',
    quote: '"You do not rise to the level of your goals. You fall to the level of your systems."',
    content: 'Applies equally to daily writing, coding, and building a calm digital life.',
    likes: 645,
    liked: false
  },
  {
    id: 'sf-9',
    type: 'book',
    badge: 'BOOK LINES',
    author: 'Kavita Rao',
    handle: '@kavita_dispatch',
    time: '14h ago',
    title: 'From "The Almanack of Naval Ravikant" — Eric Jorgenson',
    quote: '"Escape competition through authenticity. No one can compete with you on being you."',
    content: 'The core thesis behind independent creator-owned newsletters.',
    likes: 589,
    liked: false
  }
];

export default function SuperStack() {
  const [subTab, setSubTab] = useState('feed'); // 'feed' | 'editor' | 'podcasts' | 'video' | 'notes' | 'chat' | 'recommendations'
  const [feedPosts, setFeedPosts] = useState(INITIAL_FEED_POSTS);
  const [feedFilter, setFeedFilter] = useState('all'); // 'all' | 'pictorial' | 'thought' | 'book'

  // 1. Newsletter & Web Editor + Scheduling & Drafts
  const [title, setTitle] = useState('The Sovereign Creator Playbook: Building Reader-Owned Media');
  const [subtitle, setSubtitle] = useState('How independent writers combine newsletters, podcasts, and subscriber chat.');
  const [body, setBody] = useState(
    'Independent publishing thrives when creators own their audience relationship.\n\nUse the toolbar above to insert live visual galleries, syntax-highlighted code blocks, interactive polls, or rich embeds.'
  );
  const [editorBlocks, setEditorBlocks] = useState([
    {
      id: 'blk-img-1',
      type: 'gallery',
      images: [
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&auto=format&fit=crop&q=80'
      ]
    }
  ]);

  const [coAuthors, setCoAuthors] = useState(['@arvind_macro']);
  const [newCoAuthor, setNewCoAuthor] = useState('');
  const [scheduleDate, setScheduleDate] = useState('');
  const [commentPolicy, setCommentPolicy] = useState('subscribers'); // 'everyone' | 'subscribers' | 'paid'
  const [previewLinkCopied, setPreviewLinkCopied] = useState(false);
  const [publishedNotice, setPublishedNotice] = useState('');
  const [pollOptions, setPollOptions] = useState(['Long-form Essays', 'Podcasts & Audio', 'Live Video & Chat']);
  const [pollVotes, setPollVotes] = useState([48, 31, 21]);

  // 2. Podcasts & Audio
  const [playingEpisodeId, setPlayingEpisodeId] = useState(null);
  const [rssCopied, setRssCopied] = useState(false);

  // 3. Video & Live Video
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [streamCode, setStreamCode] = useState('');
  const [watchCodeInput, setWatchCodeInput] = useState('');
  const [watchingCode, setWatchingCode] = useState('');
  const [streamError, setStreamError] = useState('');
  const [codeCopied, setCodeCopied] = useState(false);
  const [remotePlaybackBlocked, setRemotePlaybackBlocked] = useState(false);
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const localStreamRef = useRef(null);
  const peerRef = useRef(null);
  const dataConnectionsRef = useRef([]);
  const mediaCallsRef = useRef([]);
  const [liveMessages, setLiveMessages] = useState([
    { id: 1, user: 'Meera D.', text: 'Great breakdown on RSS distribution!' },
    { id: 2, user: 'Rohan K.', text: 'Can we export subscriber lists anytime?' }
  ]);
  const [liveInput, setLiveInput] = useState('');

  // 4. Substack Notes
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [noteInput, setNoteInput] = useState('');

  // 5. Subscriber Chat
  const [chatRoom, setChatRoom] = useState('free'); // 'free' | 'paid'
  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: 'Elena Vance (Host)', tier: 'Host', text: 'Welcome to this week’s subscriber thread! What are you reading or building?' },
    { id: 2, user: 'Kavita Rao', tier: 'Paid', text: 'Loving the new chapter pacing and C2PA provenance tools.' }
  ]);
  const [chatInput, setChatInput] = useState('');

  // 6. Recommendations
  const [recommendations, setRecommendations] = useState(INITIAL_RECOMMENDATIONS);
  const [showRecModal, setShowRecModal] = useState(false);

  const addEditorBlock = (type) => {
    const id = `blk-${Date.now()}`;
    if (type === 'gallery') {
      setEditorBlocks((prev) => [
        ...prev,
        {
          id,
          type: 'gallery',
          images: [
            'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80'
          ]
        }
      ]);
    } else if (type === 'poll') {
      setEditorBlocks((prev) => [
        ...prev,
        {
          id,
          type: 'poll',
          question: 'Which format do you want next week?',
          options: ['Deep-Dive Essay', 'Podcast Episode', 'Live Video Q&A'],
          votes: [14, 9, 7]
        }
      ]);
    }
  };

  const removeEditorBlock = (id) => {
    setEditorBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  const voteInBlockPoll = (blockId, optIdx) => {
    setEditorBlocks((prev) =>
      prev.map((b) =>
        b.id === blockId
          ? { ...b, votes: b.votes.map((v, i) => (i === optIdx ? v + 1 : v)) }
          : b
      )
    );
  };

  const toggleFeedLike = (id) => {
    setFeedPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handlePublish = () => {
    setPublishedNotice(
      scheduleDate
        ? `Scheduled "${title}" for ${scheduleDate} (Comments: ${commentPolicy}).`
        : `Published "${title}" to Super Stack subscribers!`
    );
    setTimeout(() => setPublishedNotice(''), 4000);
  };

  const handleAddCoAuthor = () => {
    const trimmed = newCoAuthor.trim();
    if (!trimmed) return;
    setCoAuthors((prev) => [...prev, trimmed.startsWith('@') ? trimmed : `@${trimmed}`]);
    setNewCoAuthor('');
  };

  const handlePostNote = () => {
    if (!noteInput.trim()) return;
    setNotes((prev) => [
      {
        id: `note-${Date.now()}`,
        author: 'You',
        handle: '@ethos_writer',
        time: 'Just now',
        content: noteInput.trim(),
        restacks: 0,
        likes: 0,
        restacked: false,
        liked: false
      },
      ...prev
    ]);
    setNoteInput('');
  };

  const toggleNoteAction = (id, field) => {
    setNotes((prev) =>
      prev.map((n) => {
        if (n.id !== id) return n;
        const active = !n[field];
        const countKey = field === 'liked' ? 'likes' : 'restacks';
        return {
          ...n,
          [field]: active,
          [countKey]: active ? n[countKey] + 1 : Math.max(0, n[countKey] - 1)
        };
      })
    );
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      { id: Date.now(), user: 'You', tier: chatRoom === 'paid' ? 'Paid' : 'Free', text: chatInput.trim() }
    ]);
    setChatInput('');
  };

  const handleSendLiveChat = () => {
    if (!liveInput.trim()) return;
    setLiveMessages((prev) => [...prev, { id: Date.now(), user: 'You', text: liveInput.trim() }]);
    setLiveInput('');
  };

  useEffect(() => {
    return () => {
      mediaCallsRef.current.forEach((call) => call.close());
      dataConnectionsRef.current.forEach((connection) => connection.close());
      if (peerRef.current && !peerRef.current.destroyed) peerRef.current.destroy();
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const RTC_CONFIG = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' }
    ]
  };

  const makeStreamCode = () => {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const random = crypto.getRandomValues(new Uint8Array(6));
    return `ETHOS-${Array.from(random, (value) => alphabet[value % alphabet.length]).join('')}`;
  };

  const closePeerSession = () => {
    mediaCallsRef.current.forEach((call) => call.close());
    mediaCallsRef.current = [];
    dataConnectionsRef.current.forEach((connection) => connection.close());
    dataConnectionsRef.current = [];
    if (peerRef.current && !peerRef.current.destroyed) peerRef.current.destroy();
    peerRef.current = null;
  };

  const describePeerError = (error, code) => {
    if (error.type === 'peer-unavailable') return `No active stream found for code ${code}. Ask the host to start streaming first.`;
    if (error.type === 'unavailable-id') return 'That stream code is already in use. End the stream and start again for a new code.';
    if (error.type === 'network' || error.type === 'server-error') return 'Could not reach the live-stream signaling service. Check your internet connection and retry.';
    return error.message || 'The live stream could not be connected.';
  };

  const startCameraStream = async () => {
    setStreamError('');
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Camera and microphone access needs a secure HTTPS page and a supported browser.');
      }
      closePeerSession();
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      localStreamRef.current = stream;
      setIsLiveActive(true);
      setWatchingCode('');
      requestAnimationFrame(() => {
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      });

      const code = makeStreamCode();
      const peer = new Peer(code, { config: RTC_CONFIG, debug: 1 });
      peerRef.current = peer;

      peer.on('open', (openedId) => {
        setStreamCode(openedId);
      });
      peer.on('connection', (connection) => {
        dataConnectionsRef.current.push(connection);
        connection.on('open', () => {
          const hostStream = localStreamRef.current;
          if (!hostStream || peer.destroyed) return;
          const call = peer.call(connection.peer, hostStream);
          if (!call) {
            setStreamError('The viewer connected, but the camera and microphone stream could not start.');
            return;
          }
          mediaCallsRef.current.push(call);
          call.on('error', (error) => setStreamError(`Live media connection failed: ${error.message}`));
          call.on('close', () => {
            mediaCallsRef.current = mediaCallsRef.current.filter((activeCall) => activeCall !== call);
          });
        });
        connection.on('error', (error) => setStreamError(`Viewer signaling failed: ${error.message}`));
      });
      peer.on('error', (error) => {
        setStreamError(describePeerError(error, code));
        if (error.type === 'unavailable-id') {
          stream.getTracks().forEach((track) => track.stop());
          localStreamRef.current = null;
          setIsLiveActive(false);
          setStreamCode('');
        }
      });
    } catch (err) {
      setStreamError(`Camera access denied or unavailable: ${err.message}`);
    }
  };

  const stopCameraStream = () => {
    closePeerSession();
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => {
        t.enabled = false;
        t.stop();
      });
      localStreamRef.current = null;
    }
    if (localVideoRef.current) {
      const mediaStream = localVideoRef.current.srcObject;
      if (mediaStream && typeof mediaStream.getTracks === 'function') {
        mediaStream.getTracks().forEach((t) => {
          t.enabled = false;
          t.stop();
        });
      }
      localVideoRef.current.srcObject = null;
    }
    setIsLiveActive(false);
    setStreamCode('');
  };

  const joinStreamByCode = async () => {
    const code = watchCodeInput.trim().toUpperCase();
    if (!code) return;
    setStreamError('');
    setRemotePlaybackBlocked(false);
    closePeerSession();
    setWatchingCode(code);

    try {
      const peer = new Peer(undefined, { config: RTC_CONFIG, debug: 1 });
      peerRef.current = peer;

      peer.on('call', (call) => {
        mediaCallsRef.current.push(call);
        call.answer();
        call.on('stream', (remoteStream) => {
          const video = remoteVideoRef.current;
          if (!video) return;
          video.srcObject = remoteStream;
          video.muted = false;
          video.volume = 1;
          video.play().then(() => {
            setRemotePlaybackBlocked(false);
            setStreamError('');
          }).catch(() => {
            setRemotePlaybackBlocked(true);
            setStreamError('The stream connected. Tap the video button to start playback with audio.');
          });
        });
        call.on('error', (error) => setStreamError(`Live media connection failed: ${error.message}`));
        call.on('close', () => {
          mediaCallsRef.current = mediaCallsRef.current.filter((activeCall) => activeCall !== call);
          setStreamError('The host ended the live stream.');
        });
      });

      peer.on('open', () => {
        const connection = peer.connect(code, { reliable: true });
        dataConnectionsRef.current.push(connection);
        connection.on('open', () => setStreamError('Found the host. Connecting video and audio…'));
        connection.on('error', (error) => setStreamError(describePeerError(error, code)));
      });
      peer.on('error', (error) => setStreamError(describePeerError(error, code)));
    } catch (err) {
      setStreamError(`Could not connect to stream ${code}: ${err.message}`);
    }
  };

  const toggleSubscribeRec = (id) => {
    setRecommendations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, subscribed: !r.subscribed } : r))
    );
  };

  const navItems = [
    { id: 'feed', label: 'Feed', icon: Sparkle },
    { id: 'editor', label: 'Newsletter & Editor', icon: Newspaper },
    { id: 'podcasts', label: 'Podcasts & Audio', icon: Mic },
    { id: 'video', label: 'Video & Live', icon: Video },
    { id: 'notes', label: 'Notes Feed', icon: Repeat2 },
    { id: 'chat', label: 'Subscriber Chat', icon: MessageSquare },
    { id: 'recommendations', label: 'Recommendations', icon: Users }
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#790B13] border border-[#FFF0DC]/20 rounded-2xl p-6 text-[#FFF0DC] shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Unpluger • Independent Publishing Suite</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              Write, Broadcast &amp; Grow Your Subscriber Community
            </h1>
            <p className="text-sm text-[#FFF0DC]/80 mt-1">
              Distraction-free newsletter editor, RSS podcast hosting, live video, short-form Notes, subscriber chat, and creator recommendations.
            </p>
          </div>
          <button
            onClick={() => setShowRecModal(true)}
            className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-sm hover:opacity-90 transition shadow"
          >
            <UserPlus className="w-4 h-4" />
            <span>Subscribe to Publication</span>
          </button>
        </div>

        {/* Sub-navigation */}
        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-[#FFF0DC]/15">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = subTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSubTab(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  active
                    ? 'bg-[#FFF0DC] text-[#790B13] shadow'
                    : 'bg-[#56070d] text-[#FFF0DC]/80 hover:text-[#FFF0DC] border border-[#FFF0DC]/15'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 0. EDITORIAL FEED */}
      {subTab === 'feed' && (
        <div className="rounded-2xl p-6 bg-[#56070d] border border-[#FFF0DC]/15 text-[#FFF0DC] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFF0DC]/15 pb-4">
            <div>
              <span className="text-xs font-medium text-[#FFF0DC]/65">
                Unpluger · Editorial stream
              </span>
              <h2 className="text-xl font-semibold tracking-tight text-[#FFF0DC] mt-0.5">
                Pictorials, thoughts and book lines
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: 'All' },
                { id: 'pictorial', label: 'Pictorial' },
                { id: 'thought', label: 'Thoughts' },
                { id: 'book', label: 'Book lines' }
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFeedFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                    feedFilter === f.id
                      ? 'bg-[#FFF0DC] text-[#790B13]'
                      : 'bg-[#790B13] text-[#FFF0DC]/80 hover:text-[#FFF0DC] border border-[#FFF0DC]/15'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {feedPosts
              .filter((p) => feedFilter === 'all' || p.type === feedFilter)
              .map((post) => (
                <div
                  key={post.id}
                  className="rounded-xl bg-[#790B13]/80 border border-[#FFF0DC]/15 hover:border-[#FFF0DC]/30 transition-colors p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#56070d] text-[#FFF0DC]/85 border border-[#FFF0DC]/15">
                          {post.type === 'pictorial' ? 'Pictorial' : post.type === 'book' ? 'Book lines' : 'Thoughts'}
                        </span>
                        <span className="text-xs font-medium text-[#FFF0DC]">{post.author}</span>
                        <span className="text-xs text-[#FFF0DC]/60">{post.handle}</span>
                      </div>
                      <span className="text-[11px] text-[#FFF0DC]/55">{post.time}</span>
                    </div>

                    <h3 className="text-base font-semibold text-[#FFF0DC] leading-snug">{post.title}</h3>

                    {post.image && (
                      <div className="rounded-lg overflow-hidden border border-[#FFF0DC]/15">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                    )}

                    {post.quote && (
                      <blockquote className="p-3.5 rounded-lg bg-[#56070d]/80 border-l-2 border-[#FFF0DC]/50 text-sm text-[#FFF0DC]/95">
                        <BookOpen className="w-4 h-4 text-[#FFF0DC]/70 inline mr-1.5 -mt-0.5" />
                        {post.quote}
                      </blockquote>
                    )}

                    <p className="text-xs text-[#FFF0DC]/80 leading-relaxed">{post.content}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#FFF0DC]/10 text-xs">
                    <button
                      onClick={() => toggleFeedLike(post.id)}
                      className={`flex items-center gap-1.5 font-medium tabular-nums transition ${
                        post.liked ? 'text-[#FFF0DC]' : 'text-[#FFF0DC]/70 hover:text-[#FFF0DC]'
                      }`}
                    >
                      <Heart className="w-4 h-4" />
                      <span>{post.likes}</span>
                    </button>
                    <span className="text-[11px] text-[#FFF0DC]/55">Verified</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 1. NEWSLETTER & WEB EDITOR + SCHEDULING & DRAFTS */}
      {subTab === 'editor' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#56070d] border border-[#FFF0DC]/20 rounded-2xl p-6 text-[#FFF0DC] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#FFF0DC]/15">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Distraction-Free Web Editor
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => addEditorBlock('gallery')}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#790B13] border border-[#FFF0DC]/20 text-xs hover:bg-[#FFF0DC]/10"
                >
                  <ImageIcon className="w-3.5 h-3.5" /> Image/Gallery
                </button>
                <button
                  onClick={() => addEditorBlock('poll')}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#790B13] border border-[#FFF0DC]/20 text-xs hover:bg-[#FFF0DC]/10"
                >
                  <BarChart2 className="w-3.5 h-3.5" /> Poll
                </button>
              </div>
            </div>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-lg font-bold text-[#FFF0DC] placeholder-[#FFF0DC]/50"
            />
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Subtitle..."
              className="w-full px-4 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20 text-sm text-[#FFF0DC]/90 placeholder-[#FFF0DC]/50"
            />
            <textarea
              rows={6}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20 text-sm leading-relaxed text-[#FFF0DC] placeholder-[#FFF0DC]/50"
            />

            {/* Rendered Interactive Editor Blocks */}
            {editorBlocks.length > 0 && (
              <div className="space-y-3">
                {editorBlocks.map((blk) => (
                  <div key={blk.id} className="p-4 rounded-xl bg-[#790B13]/85 border border-[#FFF0DC]/20 relative">
                    <button
                      onClick={() => removeEditorBlock(blk.id)}
                      title="Remove block"
                      className="absolute top-3 right-3 p-1 rounded-lg bg-[#56070d] hover:bg-rose-900/60 text-[#FFF0DC]/75"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    {blk.type === 'gallery' && (
                      <div className="space-y-2">
                        <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5" /> Image Gallery Block
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {blk.images.map((imgUrl, i) => (
                            <img
                              key={i}
                              src={imgUrl}
                              alt={`Gallery ${i + 1}`}
                              className="w-full h-36 object-cover rounded-lg border border-[#FFF0DC]/20"
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {blk.type === 'poll' && (
                      <div className="space-y-2">
                        <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                          <BarChart2 className="w-3.5 h-3.5" /> {blk.question}
                        </div>
                        {blk.options.map((opt, idx) => (
                          <button
                            key={opt}
                            onClick={() => voteInBlockPoll(blk.id, idx)}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#56070d] hover:bg-[#FFF0DC]/10 border border-[#FFF0DC]/15 text-xs"
                          >
                            <span>{opt}</span>
                            <span className="font-mono text-emerald-300">{blk.votes[idx]} votes</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Interactive Embedded Poll Preview */}
            <div className="p-4 rounded-xl bg-[#790B13]/80 border border-[#FFF0DC]/20 space-y-2">
              <div className="text-xs font-bold text-amber-300">Embedded Reader Poll</div>
              {pollOptions.map((opt, idx) => (
                <button
                  key={opt}
                  onClick={() =>
                    setPollVotes((prev) => prev.map((v, i) => (i === idx ? v + 1 : v)))
                  }
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#56070d] hover:bg-[#FFF0DC]/10 border border-[#FFF0DC]/15 text-xs"
                >
                  <span>{opt}</span>
                  <span className="font-mono text-emerald-300">{pollVotes[idx]} votes</span>
                </button>
              ))}
            </div>
          </div>

          {/* Scheduling, Co-Authors, Preview & Comment Policy */}
          <div className="bg-[#56070d] border border-[#FFF0DC]/20 rounded-2xl p-5 text-[#FFF0DC] space-y-4">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-amber-300" />
              <span>Scheduling, Drafts &amp; Access</span>
            </h3>

            <div className="space-y-1.5">
              <label className="text-xs text-[#FFF0DC]/75">Schedule Publish Date</label>
              <input
                type="datetime-local"
                value={scheduleDate}
                onChange={(e) => setScheduleDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-xs text-[#FFF0DC]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-[#FFF0DC]/75">Co-Authors</label>
              <div className="flex flex-wrap gap-1.5 mb-1">
                {coAuthors.map((ca) => (
                  <span key={ca} className="text-[11px] px-2 py-0.5 rounded-full bg-[#790B13] border border-[#FFF0DC]/25">
                    {ca}
                  </span>
                ))}
              </div>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={newCoAuthor}
                  onChange={(e) => setNewCoAuthor(e.target.value)}
                  placeholder="@coauthor"
                  className="flex-1 px-3 py-1.5 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-xs text-[#FFF0DC]"
                />
                <button
                  onClick={handleAddCoAuthor}
                  className="px-3 py-1.5 rounded-xl bg-[#FFF0DC]/15 hover:bg-[#FFF0DC]/25 text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-[#FFF0DC]/75">Comments &amp; Discussion Policy</label>
              <select
                value={commentPolicy}
                onChange={(e) => setCommentPolicy(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-xs text-[#FFF0DC]"
              >
                <option value="everyone">Everyone</option>
                <option value="subscribers">Subscribers Only</option>
                <option value="paid">Paid Subscribers Only</option>
              </select>
            </div>

            <button
              onClick={() => {
                setPreviewLinkCopied(true);
                setTimeout(() => setPreviewLinkCopied(false), 2500);
              }}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-xs font-semibold hover:bg-[#FFF0DC]/10"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{previewLinkCopied ? 'Private Preview Link Copied!' : 'Copy Private Draft Preview Link'}</span>
            </button>

            <button
              onClick={handlePublish}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-sm hover:opacity-90 transition"
            >
              <Send className="w-4 h-4" />
              <span>{scheduleDate ? 'Schedule Post' : 'Publish Issue'}</span>
            </button>

            {publishedNotice && (
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-400/30 text-xs text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{publishedNotice}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. PODCASTS & AUDIO */}
      {subTab === 'podcasts' && (
        <div className="bg-[#56070d] border border-[#FFF0DC]/20 rounded-2xl p-6 text-[#FFF0DC] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Mic className="w-5 h-5 text-amber-300" />
                <span>Podcasts &amp; Audio Hosting</span>
              </h2>
              <p className="text-xs text-[#FFF0DC]/75">
                Automatic RSS feed generation for Apple Podcasts, Spotify, and Pocket Casts with paywalled subscriber episodes.
              </p>
            </div>
            <button
              onClick={() => {
                setRssCopied(true);
                setTimeout(() => setRssCopied(false), 2500);
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-xs"
            >
              <Rss className="w-3.5 h-3.5" />
              <span>{rssCopied ? 'RSS Feed URL Copied!' : 'Copy Podcast RSS Feed'}</span>
            </button>
          </div>

          <div className="space-y-3">
            {INITIAL_EPISODES.map((ep) => {
              const isPlaying = playingEpisodeId === ep.id;
              return (
                <div
                  key={ep.id}
                  className="p-4 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          ep.access === 'paid'
                            ? 'bg-amber-400/20 text-amber-200 border border-amber-300/30'
                            : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                        }`}
                      >
                        {ep.access === 'paid' ? 'Paid Subscribers' : 'Free Episode'}
                      </span>
                      <span className="text-xs text-[#FFF0DC]/60">{ep.published} • {ep.duration}</span>
                    </div>
                    <h3 className="text-sm font-bold">{ep.title}</h3>
                  </div>
                  <PodcastAudioPlayer
                    episode={ep}
                    playing={isPlaying}
                    onToggle={() => setPlayingEpisodeId(isPlaying ? null : ep.id)}
                    onEnded={() => setPlayingEpisodeId(null)}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. VIDEO & LIVE VIDEO */}
      {subTab === 'video' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#56070d] border border-[#FFF0DC]/20 rounded-2xl p-6 text-[#FFF0DC] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Radio className={`w-4 h-4 ${isLiveActive ? 'text-rose-400' : 'text-[#FFF0DC]/50'}`} />
                <h2 className="text-lg font-bold">Unpluger Live Camera &amp; Stream</h2>
              </div>
              <button
                onClick={isLiveActive ? stopCameraStream : startCameraStream}
                className="px-3.5 py-1.5 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-xs"
              >
                {isLiveActive ? 'End Live Stream' : 'Start Camera & Go Live'}
              </button>
            </div>

            {streamError && (
              <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-400/30 text-xs text-rose-200">
                {streamError}
              </div>
            )}

            {/* Shareable Stream Code Banner */}
            {isLiveActive && streamCode && (
              <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-400/30 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs">
                  <span className="text-emerald-300 font-bold">LIVE STREAM CODE: </span>
                  <span className="font-mono text-sm font-extrabold text-white tracking-wider">{streamCode}</span>
                  <span className="text-[#FFF0DC]/70 ml-2">(Share this code so someone can watch with video and audio)</span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(streamCode);
                    setCodeCopied(true);
                    setTimeout(() => setCodeCopied(false), 2000);
                  }}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF0DC] text-[#790B13] font-bold text-xs"
                >
                  <Copy className="w-3 h-3" />
                  <span>{codeCopied ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>
            )}

            {/* Video Player (Local Camera or Remote Viewer) */}
            <div className="aspect-video rounded-xl bg-[#181618] border border-[#FFF0DC]/20 overflow-hidden relative flex flex-col items-center justify-center text-center">
              {isLiveActive ? (
                <video
                  ref={localVideoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : watchingCode ? (
                <video
                  ref={remoteVideoRef}
                  autoPlay
                  playsInline
                  controls
                  muted={false}
                  onPlay={() => {
                    setRemotePlaybackBlocked(false);
                    setStreamError('');
                  }}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-6">
                  <Video className="w-10 h-10 text-amber-300 mx-auto mb-2" />
                  <p className="text-sm font-bold">Camera Offline — Click &ldquo;Start Camera &amp; Go Live&rdquo;</p>
                  <p className="text-xs text-[#FFF0DC]/65 mt-1">
                    Opens your webcam &amp; mic and generates a shareable Stream Code.
                  </p>
                </div>
              )}
              {!isLiveActive && watchingCode && remotePlaybackBlocked && (
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      if (remoteVideoRef.current) {
                        remoteVideoRef.current.muted = false;
                        remoteVideoRef.current.volume = 1;
                        await remoteVideoRef.current.play();
                      }
                      setRemotePlaybackBlocked(false);
                      setStreamError('');
                    } catch {
                      setStreamError('Playback is still blocked. Tap the video controls to start the stream with audio.');
                    }
                  }}
                  className="absolute z-10 rounded-full bg-[#FFF0DC] px-4 py-2 text-xs font-bold text-[#790B13] shadow-lg"
                >
                  Play stream with audio
                </button>
              )}
            </div>

            {/* Watch Stream by Code */}
            <div className="p-3.5 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-amber-300">Watch a Stream:</span>
              <input
                type="text"
                value={watchCodeInput}
                onChange={(e) => setWatchCodeInput(e.target.value)}
                placeholder="Enter Stream Code (e.g. ETHOS-A1B2C3)"
                className="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg bg-[#56070d] border border-[#FFF0DC]/25 text-xs text-[#FFF0DC] font-mono uppercase"
              />
              <button
                onClick={joinStreamByCode}
                className="px-3.5 py-1.5 rounded-lg bg-[#FFF0DC] text-[#790B13] font-bold text-xs"
              >
                Watch Stream
              </button>
            </div>
          </div>

          <div className="bg-[#56070d] border border-[#FFF0DC]/20 rounded-2xl p-5 text-[#FFF0DC] flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold mb-3">Live Stream Chat</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {liveMessages.map((m) => (
                  <div key={m.id} className="p-2.5 rounded-xl bg-[#790B13] text-xs">
                    <span className="font-bold text-amber-300">{m.user}: </span>
                    <span>{m.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <input
                type="text"
                value={liveInput}
                onChange={(e) => setLiveInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendLiveChat()}
                placeholder="Say something in live chat..."
                className="flex-1 px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-xs text-[#FFF0DC]"
              />
              <button
                onClick={handleSendLiveChat}
                className="px-3 py-2 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-xs"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. SUBSTACK NOTES */}
      {subTab === 'notes' && (
        <div className="bg-[#56070d] border border-[#FFF0DC]/20 rounded-2xl p-6 text-[#FFF0DC] space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Repeat2 className="w-5 h-5 text-emerald-300" />
            <span>Unpluger Notes</span>
          </h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handlePostNote()}
              placeholder="Share a quick thought, quote, or link with readers..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-sm text-[#FFF0DC]"
            />
            <button
              onClick={handlePostNote}
              className="px-4 py-2.5 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-sm"
            >
              Post Note
            </button>
          </div>

          <div className="space-y-3">
            {notes.map((n) => (
              <div key={n.id} className="p-4 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">{n.author} <span className="text-[#FFF0DC]/60 font-normal">{n.handle}</span></span>
                  <span className="text-[#FFF0DC]/60">{n.time}</span>
                </div>
                <p className="text-sm">{n.content}</p>
                <div className="flex items-center gap-4 pt-1 text-xs">
                  <button
                    onClick={() => toggleNoteAction(n.id, 'restacked')}
                    className={`flex items-center gap-1 ${n.restacked ? 'text-emerald-300 font-bold' : 'text-[#FFF0DC]/75'}`}
                  >
                    <Repeat2 className="w-3.5 h-3.5" /> {n.restacks} Restacks
                  </button>
                  <button
                    onClick={() => toggleNoteAction(n.id, 'liked')}
                    className={`flex items-center gap-1 ${n.liked ? 'text-rose-300 font-bold' : 'text-[#FFF0DC]/75'}`}
                  >
                    <Heart className="w-3.5 h-3.5" /> {n.likes} Likes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. SUBSCRIBER CHAT */}
      {subTab === 'chat' && (
        <div className="bg-[#56070d] border border-[#FFF0DC]/20 rounded-2xl p-6 text-[#FFF0DC] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-sky-300" />
              <span>Subscriber Chat</span>
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => setChatRoom('free')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold ${
                  chatRoom === 'free' ? 'bg-[#FFF0DC] text-[#790B13]' : 'bg-[#790B13] text-[#FFF0DC]/80'
                }`}
              >
                <Globe className="w-3.5 h-3.5" /> Free Subscribers
              </button>
              <button
                onClick={() => setChatRoom('paid')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold ${
                  chatRoom === 'paid' ? 'bg-[#FFF0DC] text-[#790B13]' : 'bg-[#790B13] text-[#FFF0DC]/80'
                }`}
              >
                <Lock className="w-3.5 h-3.5" /> Paid Subscribers
              </button>
            </div>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto">
            {chatMessages.map((m) => (
              <div key={m.id} className="p-3 rounded-xl bg-[#790B13] border border-[#FFF0DC]/15 text-sm">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-bold text-xs text-amber-300">{m.user}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#56070d] text-[#FFF0DC]/75">{m.tier}</span>
                </div>
                <p className="text-xs text-[#FFF0DC]/90">{m.text}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
              placeholder={`Message ${chatRoom === 'paid' ? 'Paid' : 'Free'} Subscriber Chat...`}
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-sm text-[#FFF0DC]"
            />
            <button
              onClick={handleSendChat}
              className="px-4 py-2.5 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* 6. RECOMMENDATIONS */}
      {subTab === 'recommendations' && (
        <div className="bg-[#56070d] border border-[#FFF0DC]/20 rounded-2xl p-6 text-[#FFF0DC] space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-amber-300" />
            <span>Writer Recommendations</span>
          </h2>
          <p className="text-xs text-[#FFF0DC]/75">
            Publications recommended by this writer. Subscribing prompts readers to discover these trusted voices too.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendations.map((rec) => (
              <div key={rec.id} className="p-4 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-bold text-sm">{rec.name}</h3>
                  <p className="text-xs text-amber-300">{rec.author} • {rec.subscribers} subscribers</p>
                  <p className="text-xs text-[#FFF0DC]/80 mt-2">{rec.tagline}</p>
                </div>
                <button
                  onClick={() => toggleSubscribeRec(rec.id)}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition ${
                    rec.subscribed
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                      : 'bg-[#FFF0DC] text-[#790B13]'
                  }`}
                >
                  {rec.subscribed ? 'Subscribed ✓' : 'Subscribe'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subscribe + Recommendations Prompt Modal */}
      {showRecModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#56070d] border border-[#FFF0DC]/30 rounded-2xl max-w-md w-full p-6 text-[#FFF0DC] space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold">Subscribed! Recommended Publications</h3>
            <p className="text-xs text-[#FFF0DC]/80">
              Since you subscribed, this writer also recommends:
            </p>
            <div className="space-y-2">
              {recommendations.map((rec) => (
                <div key={rec.id} className="flex items-center justify-between p-3 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20">
                  <div>
                    <div className="text-xs font-bold">{rec.name}</div>
                    <div className="text-[11px] text-[#FFF0DC]/70">{rec.author}</div>
                  </div>
                  <button
                    onClick={() => toggleSubscribeRec(rec.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      rec.subscribed ? 'bg-emerald-500/20 text-emerald-200' : 'bg-[#FFF0DC] text-[#790B13]'
                    }`}
                  >
                    {rec.subscribed ? 'Added ✓' : 'Subscribe'}
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowRecModal(false)}
              className="w-full py-2 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-xs"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

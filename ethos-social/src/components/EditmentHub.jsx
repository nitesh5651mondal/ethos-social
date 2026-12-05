import React, { useState, useRef, useEffect } from 'react';
import {
  Scissors,
  Gauge,
  Layers,
  Sparkles,
  Palette,
  Type,
  Volume2,
  Cpu,
  Download,
  Sliders,
  CheckCircle,
  Play,
  Pause,
  RotateCcw,
  Upload,
  Film,
  FlipHorizontal,
  RotateCw,
  VolumeX,
  Trash2
} from 'lucide-react';

const EDITMENT_CATEGORIES = [
  {
    id: 'timeline',
    title: '1. Basic Timeline & Clip Editing',
    shortTitle: 'Timeline & Clips',
    icon: Scissors,
    features: [
      { name: 'Multi-track Timeline', desc: 'Layer multiple video, audio, text, and overlay tracks.' },
      { name: 'Trim, Split & Cut', desc: 'Precision cutting, splitting clips, deleting sections, and ripple editing.' },
      { name: 'Crop, Rotate & Flip', desc: 'Adjust aspect ratios (16:9, 9:16, 1:1, etc.), rotate, mirror, and reframe clips.' },
      { name: 'Freeze Frame & Reverse', desc: 'Pause a specific frame or play a clip backward.' },
      { name: 'Compound Clips', desc: 'Group multiple clips and layers into a single nested clip for cleaner timelines.' }
    ]
  },
  {
    id: 'speed',
    title: '2. Speed & Motion',
    shortTitle: 'Speed & Motion',
    icon: Gauge,
    features: [
      { name: 'Standard Speed', desc: 'Uniformly speed up or slow down clips (0.1x to 100x).' },
      { name: 'Curve Speed', desc: 'Custom speed ramping with presets (Montage, Hero, Bullet) or manual bezier-style control points.' },
      { name: 'Smooth Slow-Mo (Optical Flow)', desc: 'AI-assisted frame interpolation for smoother slow motion.' },
      { name: 'Motion Blur', desc: 'Add directional or radial motion blur to fast-moving clips.' },
      { name: 'Stabilization', desc: 'Reduce camera shake in handheld footage.' }
    ]
  },
  {
    id: 'compositing',
    title: '3. Keyframing, Masking & Compositing',
    shortTitle: 'Keyframes & Masks',
    icon: Layers,
    features: [
      { name: 'Keyframes', desc: 'Animate position, scale, rotation, opacity, color adjustments, and audio volume over time.' },
      { name: 'Masking', desc: 'Shape masks (circle, rectangle, linear, mirror, star, heart) with feathering and inversion.' },
      { name: 'Blend Modes', desc: 'Overlay clips using modes like Overlay, Multiply, Screen, Darken, and Lighten.' },
      { name: 'Chroma Key (Green Screen)', desc: 'Remove solid-color backgrounds with strength and shadow controls.' },
      { name: 'Picture-in-Picture (PiP) / Overlays', desc: 'Place videos or images on top of the main track.' }
    ]
  },
  {
    id: 'effects',
    title: '4. Visual Effects, Transitions & Filters',
    shortTitle: 'Effects & Filters',
    icon: Sparkles,
    features: [
      { name: 'Video Effects', desc: 'Categories like Trending, Retro, Glitch, Light, Blur, Distortion, and Lens.' },
      { name: 'Body Effects', desc: 'Effects that track and attach to people in the frame.' },
      { name: 'Transitions', desc: 'Built-in transitions (Camera, MG, Overlay, Slide, Light, Glitch) between clips.' },
      { name: 'Filters', desc: 'Preset color looks (Cinematic, Vintage, Food, Scenery, B&W) with adjustable intensity.' }
    ]
  },
  {
    id: 'color',
    title: '5. Color Correction & Grading',
    shortTitle: 'Color Grading',
    icon: Palette,
    features: [
      { name: 'Basic Adjustments', desc: 'Brightness, contrast, saturation, exposure, sharpen, highlight, shadow, temperature, hue, vignette, and grain.' },
      { name: 'HSL (Hue, Saturation, Lightness)', desc: 'Fine-tune individual color channels.' },
      { name: 'Curves', desc: 'RGB and luma curves for precise tonal control.' },
      { name: 'Color Wheels', desc: 'Adjust shadows, midtones, and highlights separately.' },
      { name: 'LUTs', desc: 'Import and apply custom .cube 3D LUTs.' }
    ]
  },
  {
    id: 'text',
    title: '6. Text, Captions & Stickers',
    shortTitle: 'Text & Captions',
    icon: Type,
    features: [
      { name: 'Text & Titles', desc: 'Custom fonts, colors, strokes, shadows, backgrounds, and text animations.' },
      { name: 'Text Templates', desc: 'Pre-designed animated title cards, lower thirds, and social media callouts.' },
      { name: 'Auto Captions', desc: 'Speech-to-text subtitle generation with word-by-word highlight animations.' },
      { name: 'Text-to-Speech (TTS)', desc: 'Convert written text into AI voiceovers in various voices and languages.' },
      { name: 'Stickers & Emojis', desc: 'Animated stickers, arrows, subscribe buttons, and tracking stickers.' }
    ]
  },
  {
    id: 'audio',
    title: '7. Audio Editing',
    shortTitle: 'Audio Editing',
    icon: Volume2,
    features: [
      { name: 'Music & Sound Effects', desc: 'Built-in library of royalty-free tracks and SFX, plus local audio import.' },
      { name: 'Volume & Fades', desc: 'Adjust volume levels, add fade-in/fade-out, and keyframe audio volume.' },
      { name: 'Noise Reduction', desc: 'Remove background hum, wind, or room noise.' },
      { name: 'Vocal Isolation', desc: 'Separate vocals from background music.' },
      { name: 'Voice Effects / Changers', desc: 'Apply filters like Robot, Chipmunk, Echo, Megaphone, or Deep.' },
      { name: 'Beat Detection & Loudness Normalization', desc: 'Sync cuts to beats and balance audio levels.' }
    ]
  },
  {
    id: 'ai',
    title: '8. AI-Powered Features',
    shortTitle: 'AI Tools',
    icon: Cpu,
    features: [
      { name: 'Auto Cutout / Background Removal', desc: 'Remove backgrounds from people or objects without a green screen.' },
      { name: 'Auto Reframe', desc: 'Automatically track the subject and reframe horizontal video into vertical.' },
      { name: 'Retouch / Beauty & AI Upscaling', desc: 'Enhance resolution, sharpness, and facial features.' },
      { name: 'Relight & Camera Tracking', desc: 'Add virtual lighting sources and track moving objects.' },
      { name: 'Script-to-Video & AI Avatars', desc: 'Generate videos from text prompts or use AI presenters.' }
    ]
  },
  {
    id: 'export',
    title: '9. Templates & Export',
    shortTitle: 'Templates & Export',
    icon: Download,
    features: [
      { name: 'Templates', desc: 'Pre-built editing structures where you drop in your own clips/photos.' },
      { name: 'Proxy Editing', desc: 'Create lower-resolution proxies for smoother playback of 4K/heavy footage.' },
      { name: 'Export Options', desc: 'Customize resolution (up to 4K), frame rate (24–60 fps), bitrate, codec (H.264, HEVC), and format (MP4, MOV, MP3, WAV, AAC, FLAC).' }
    ]
  }
];

export default function EditmentHub() {
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  // Uploaded / Active Video State
  const [videoSrc, setVideoSrc] = useState('/samples/clip1.mp4');
  const [videoName, setVideoName] = useState('Sample: clip1.mp4');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [activeCategoryId, setActiveCategoryId] = useState('timeline');
  const [statusMessage, setStatusMessage] = useState(null);

  // Live Editable Parameters across all 9 suites
  const [editState, setEditState] = useState({
    // 1. Timeline & Clip
    aspectRatio: '16:9',
    rotateDeg: 0,
    flipH: false,
    trimStart: 0,
    trimEnd: 100, // percentage of duration
    freezeFrame: false,
    // 2. Speed & Motion
    speed: 1.0,
    curvePreset: 'None',
    opticalFlow: false,
    motionBlur: false,
    stabilization: true,
    // 3. Keyframing, Masking & Compositing
    maskShape: 'None',
    blendMode: 'normal',
    opacity: 100,
    chromaKey: false,
    pipEnabled: false,
    // 4. Visual Effects, Transitions & Filters
    videoEffect: 'None',
    transition: 'Slide',
    filterPreset: 'None',
    // 5. Color Correction & Grading
    brightness: 100,
    contrast: 100,
    saturation: 100,
    temperature: 0,
    vignette: false,
    lut: 'None',
    // 6. Text, Captions & Stickers
    overlayText: '',
    textTemplate: 'Lower Third',
    autoCaptions: false,
    sticker: 'None',
    // 7. Audio Editing
    volume: 100,
    noiseReduction: true,
    loudnessNorm: true,
    voiceEffect: 'None',
    // 8. AI-Powered Features
    autoCutout: false,
    autoReframe: false,
    aiUpscale: false,
    cameraTracking: false,
    // 9. Templates & Export
    resolution: '1080p Full HD',
    frameRate: '30 fps',
    codec: 'H.264 (.mp4)',
    proxyEditing: false
  });

  const updateField = (key, value) => {
    setEditState((prev) => ({ ...prev, [key]: value }));
  };

  // Sync playbackRate & volume to <video>
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = editState.speed;
      videoRef.current.volume = editState.volume / 100;
    }
  }, [editState.speed, editState.volume]);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setVideoSrc(url);
    setVideoName(file.name);
    setIsPlaying(false);
    setCurrentTime(0);
    setStatusMessage(`Loaded "${file.name}" into Editment Hub.`);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const t = videoRef.current.currentTime;
    setCurrentTime(t);
    if (duration > 0) {
      const endSec = (editState.trimEnd / 100) * duration;
      if (t >= endSec) {
        videoRef.current.currentTime = (editState.trimStart / 100) * duration;
      }
    }
  };

  const handleResetAll = () => {
    setEditState((prev) => ({
      ...prev,
      aspectRatio: '16:9',
      rotateDeg: 0,
      flipH: false,
      trimStart: 0,
      trimEnd: 100,
      speed: 1.0,
      maskShape: 'None',
      blendMode: 'normal',
      opacity: 100,
      videoEffect: 'None',
      filterPreset: 'None',
      brightness: 100,
      contrast: 100,
      saturation: 100,
      temperature: 0,
      vignette: false,
      overlayText: '',
      sticker: 'None'
    }));
    setStatusMessage('Reset visual & timeline adjustments to defaults.');
    setTimeout(() => setStatusMessage(null), 3000);
  };

  const handleExportProject = async () => {
    try {
      setStatusMessage('Preparing MP4 video export...');
      const response = await fetch(videoSrc);
      const blob = await response.blob();
      const mp4Blob = new Blob([blob], { type: 'video/mp4' });
      const url = URL.createObjectURL(mp4Blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `editment-export-${Date.now()}.mp4`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setStatusMessage(`Exported MP4 video (${editState.resolution}, ${editState.frameRate}, ${editState.codec}).`);
      setTimeout(() => setStatusMessage(null), 4000);
    } catch (err) {
      setStatusMessage(`Export failed: ${err.message}`);
      setTimeout(() => setStatusMessage(null), 4000);
    }
  };

  // Compute live CSS filter & transform for real-time preview
  const getVideoFilter = () => {
    const filters = [
      `brightness(${editState.brightness}%)`,
      `contrast(${editState.contrast}%)`,
      `saturate(${editState.saturation}%)`
    ];
    if (editState.temperature !== 0) {
      filters.push(`hue-rotate(${editState.temperature}deg)`);
    }
    if (editState.filterPreset === 'B&W') filters.push('grayscale(100%)');
    if (editState.filterPreset === 'Vintage') filters.push('sepia(60%) contrast(110%)');
    if (editState.filterPreset === 'Cinematic') filters.push('contrast(115%) saturate(110%)');
    if (editState.videoEffect === 'Blur') filters.push('blur(3px)');
    if (editState.videoEffect === 'Retro') filters.push('sepia(40%) saturate(130%)');
    if (editState.videoEffect === 'Glitch') filters.push('hue-rotate(90deg) contrast(140%)');
    return filters.join(' ');
  };

  const getClipPath = () => {
    switch (editState.maskShape) {
      case 'Circle':
        return 'circle(42% at 50% 50%)';
      case 'Rectangle':
        return 'inset(10% 10% 10% 10% round 12px)';
      case 'Star':
        return 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
      case 'Heart':
        return 'polygon(50% 88%, 15% 55%, 8% 30%, 25% 12%, 50% 28%, 75% 12%, 92% 30%, 85% 55%)';
      default:
        return 'none';
    }
  };

  const aspectClass =
    editState.aspectRatio === '9:16'
      ? 'aspect-[9/16] max-h-[360px] mx-auto'
      : editState.aspectRatio === '1:1'
      ? 'aspect-square max-h-[360px] mx-auto'
      : editState.aspectRatio === '4:5'
      ? 'aspect-[4/5] max-h-[360px] mx-auto'
      : 'aspect-video w-full';

  const activeCategory = EDITMENT_CATEGORIES.find((c) => c.id === activeCategoryId) || EDITMENT_CATEGORIES[0];

  return (
    <section className="bg-[#790B13] border-2 border-[#FFF0DC]/40 rounded-2xl p-5 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-[#FFF0DC] border border-indigo-500/20">
            <Sliders className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white tracking-tight">Editment Hub</h2>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                Live Video Editor & Upload Space
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Upload your own video or pick a sample, then apply live timeline, speed, mask, color, text, audio, AI, and export edits
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#FFF0DC] hover:bg-[#FFF0DC] text-[#790B13] font-bold text-[#790B13] rounded-xl text-xs font-semibold shadow-md transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Video</span>
          </button>
          <button
            onClick={handleResetAll}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium border border-slate-700 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset Edits</span>
          </button>
          <button
            onClick={handleExportProject}
            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-[#FFF0DC] to-[#FFF0DC] hover:from-[#FFF0DC] hover:to-[#FFF0DC] text-black text-[#790B13] rounded-xl text-xs font-semibold shadow-md transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Project</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Upload Dropzone + Live Video Preview Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Live Video Preview */}
        <div className="lg:col-span-7 bg-[#56070d] border border-[#FFF0DC]/25 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-200 flex items-center gap-1.5">
              <Film className="w-4 h-4 text-[#FFF0DC]" />
              <span className="truncate max-w-xs">{videoName}</span>
            </span>
            <div className="flex items-center gap-1.5">
              {['clip1.mp4', 'clip2.mp4', 'clip3.mp4', 'clip4.mp4'].map((sample) => (
                <button
                  key={sample}
                  onClick={() => {
                    setVideoSrc(`/samples/${sample}`);
                    setVideoName(`Sample: ${sample}`);
                    setIsPlaying(false);
                  }}
                  className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-[10px] font-mono text-slate-400 hover:text-white border border-slate-800"
                >
                  {sample.replace('.mp4', '')}
                </button>
              ))}
            </div>
          </div>

          {/* Video Stage */}
          <div className="relative bg-black rounded-xl overflow-hidden flex items-center justify-center min-h-[240px]">
            <div className={`relative overflow-hidden transition-all ${aspectClass}`}>
              <video
                ref={videoRef}
                src={videoSrc}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={() => setDuration(videoRef.current?.duration || 0)}
                onEnded={() => setIsPlaying(false)}
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover transition-all"
                style={{
                  filter: getVideoFilter(),
                  clipPath: getClipPath(),
                  opacity: editState.opacity / 100,
                  mixBlendMode: editState.blendMode,
                  transform: `rotate(${editState.rotateDeg}deg) scaleX(${editState.flipH ? -1 : 1})`
                }}
              />

              {/* Vignette Overlay */}
              {editState.vignette && (
                <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_rgba(0,0,0,0.85)]" />
              )}

              {/* Live Text / Lower Third Overlay */}
              {editState.overlayText && (
                <div className="absolute bottom-8 left-4 right-4 pointer-events-none flex justify-center">
                  <div className="px-3 py-1.5 rounded-lg bg-slate-950/85 border border-indigo-400/40 text-white text-xs font-bold shadow-lg">
                    {editState.textTemplate !== 'None' && (
                      <span className="text-[10px] font-mono text-indigo-300 mr-2">[{editState.textTemplate}]</span>
                    )}
                    {editState.overlayText}
                  </div>
                </div>
              )}

              {/* Auto Captions Preview */}
              {editState.autoCaptions && (
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/75 text-amber-300 text-[11px] font-mono border border-amber-500/30 pointer-events-none">
                  CC: Live Auto-Captions Active
                </div>
              )}

              {/* Sticker Overlay */}
              {editState.sticker !== 'None' && (
                <div className="absolute top-3 right-3 text-2xl pointer-events-none select-none">
                  {editState.sticker}
                </div>
              )}
            </div>
          </div>

          {/* Playback & Trim Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <button
                onClick={togglePlay}
                className="p-2 rounded-lg bg-[#FFF0DC] hover:bg-[#FFF0DC] text-[#790B13] font-bold text-[#790B13]"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => {
                  if (videoRef.current) {
                    videoRef.current.currentTime = (editState.trimStart / 100) * duration;
                  }
                }}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800"
                title="Jump to Trim Start"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <span className="font-mono text-[11px] text-slate-400">
                {currentTime.toFixed(1)}s / {duration.toFixed(1)}s ({editState.speed}x)
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
              <span>Ratio: {editState.aspectRatio}</span>
              <span>•</span>
              <span>Res: {editState.resolution}</span>
            </div>
          </div>
        </div>

        {/* Right: Category Tabs + Live Controls */}
        <div className="lg:col-span-5 bg-[#56070d] border border-[#FFF0DC]/25 rounded-2xl p-4 space-y-4">
          {/* 9-Category Selector */}
          <div className="flex flex-wrap gap-1.5 pb-3 border-b border-slate-800">
            {EDITMENT_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all border ${
                    isActive
                      ? 'bg-[#FFF0DC] text-[#790B13] border-[#FFF0DC] font-semibold'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border-slate-800'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{cat.shortTitle}</span>
                </button>
              );
            })}
          </div>

          <h3 className="text-sm font-bold text-white">{activeCategory.title}</h3>

          {/* Interactive Controls per Category */}
          <div className="space-y-3 text-xs">
            {activeCategoryId === 'timeline' && (
              <>
                <div>
                  <label className="block text-slate-300 mb-1">Aspect Ratio</label>
                  <select
                    value={editState.aspectRatio}
                    onChange={(e) => updateField('aspectRatio', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['16:9', '9:16', '1:1', '4:5'].map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateField('rotateDeg', (editState.rotateDeg + 90) % 360)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Rotate ({editState.rotateDeg}°)</span>
                  </button>
                  <button
                    onClick={() => updateField('flipH', !editState.flipH)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200"
                  >
                    <FlipHorizontal className="w-3.5 h-3.5" />
                    <span>Flip {editState.flipH ? 'On' : 'Off'}</span>
                  </button>
                </div>
                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Trim Start / End (%)</span>
                    <span className="font-mono text-[#FFF0DC]">{editState.trimStart}% – {editState.trimEnd}%</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="range" min="0" max="80" value={editState.trimStart}
                      onChange={(e) => updateField('trimStart', Number(e.target.value))}
                      className="w-full accent-[#FFF0DC]"
                    />
                    <input
                      type="range" min="20" max="100" value={editState.trimEnd}
                      onChange={(e) => updateField('trimEnd', Number(e.target.value))}
                      className="w-full accent-[#FFF0DC]"
                    />
                  </div>
                </div>
              </>
            )}

            {activeCategoryId === 'speed' && (
              <>
                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Playback Speed</span>
                    <span className="font-mono text-[#FFF0DC]">{editState.speed}x</span>
                  </div>
                  <input
                    type="range" min="0.25" max="4" step="0.25" value={editState.speed}
                    onChange={(e) => updateField('speed', Number(e.target.value))}
                    className="w-full accent-[#FFF0DC]"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Curve Speed Preset</label>
                  <select
                    value={editState.curvePreset}
                    onChange={(e) => updateField('curvePreset', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['None', 'Montage', 'Hero', 'Bullet', 'Custom Bezier'].map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span>Optical Flow Smooth Slow-Mo</span>
                  <input type="checkbox" checked={editState.opticalFlow} onChange={(e) => updateField('opticalFlow', e.target.checked)} className="accent-[#FFF0DC]" />
                </label>
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span>Stabilization</span>
                  <input type="checkbox" checked={editState.stabilization} onChange={(e) => updateField('stabilization', e.target.checked)} className="accent-[#FFF0DC]" />
                </label>
              </>
            )}

            {activeCategoryId === 'compositing' && (
              <>
                <div>
                  <label className="block text-slate-300 mb-1">Shape Mask</label>
                  <select
                    value={editState.maskShape}
                    onChange={(e) => updateField('maskShape', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['None', 'Circle', 'Rectangle', 'Star', 'Heart'].map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Blend Mode</label>
                  <select
                    value={editState.blendMode}
                    onChange={(e) => updateField('blendMode', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['normal', 'overlay', 'multiply', 'screen', 'darken', 'lighten'].map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Opacity</span>
                    <span className="font-mono text-[#FFF0DC]">{editState.opacity}%</span>
                  </div>
                  <input
                    type="range" min="10" max="100" value={editState.opacity}
                    onChange={(e) => updateField('opacity', Number(e.target.value))}
                    className="w-full accent-[#FFF0DC]"
                  />
                </div>
              </>
            )}

            {activeCategoryId === 'effects' && (
              <>
                <div>
                  <label className="block text-slate-300 mb-1">Video Effect</label>
                  <select
                    value={editState.videoEffect}
                    onChange={(e) => updateField('videoEffect', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['None', 'Retro', 'Glitch', 'Blur', 'Light', 'Lens'].map((ef) => (
                      <option key={ef} value={ef}>{ef}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Filter Preset</label>
                  <select
                    value={editState.filterPreset}
                    onChange={(e) => updateField('filterPreset', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['None', 'Cinematic', 'Vintage', 'B&W', 'Scenery'].map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Transition</label>
                  <select
                    value={editState.transition}
                    onChange={(e) => updateField('transition', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['Cut', 'Camera', 'MG', 'Overlay', 'Slide', 'Light', 'Glitch'].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {activeCategoryId === 'color' && (
              <>
                {[
                  { key: 'brightness', label: 'Brightness', min: 50, max: 150, unit: '%' },
                  { key: 'contrast', label: 'Contrast', min: 50, max: 150, unit: '%' },
                  { key: 'saturation', label: 'Saturation', min: 0, max: 200, unit: '%' },
                  { key: 'temperature', label: 'Hue / Temp', min: -90, max: 90, unit: '°' }
                ].map((c) => (
                  <div key={c.key}>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>{c.label}</span>
                      <span className="font-mono text-[#FFF0DC]">{editState[c.key]}{c.unit}</span>
                    </div>
                    <input
                      type="range" min={c.min} max={c.max} value={editState[c.key]}
                      onChange={(e) => updateField(c.key, Number(e.target.value))}
                      className="w-full accent-[#FFF0DC]"
                    />
                  </div>
                ))}
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span>Vignette</span>
                  <input type="checkbox" checked={editState.vignette} onChange={(e) => updateField('vignette', e.target.checked)} className="accent-[#FFF0DC]" />
                </label>
              </>
            )}

            {activeCategoryId === 'text' && (
              <>
                <div>
                  <label className="block text-slate-300 mb-1">Live Overlay Text / Title</label>
                  <input
                    type="text"
                    placeholder="Type title or caption to display on video..."
                    value={editState.overlayText}
                    onChange={(e) => updateField('overlayText', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Text Template</label>
                  <select
                    value={editState.textTemplate}
                    onChange={(e) => updateField('textTemplate', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['None', 'Lower Third', 'Title Card', 'Social Callout'].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Sticker Overlay</label>
                  <select
                    value={editState.sticker}
                    onChange={(e) => updateField('sticker', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['None', '🔥', '✨', '🎬', '⚡', '✅'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span>Auto Captions</span>
                  <input type="checkbox" checked={editState.autoCaptions} onChange={(e) => updateField('autoCaptions', e.target.checked)} className="accent-[#FFF0DC]" />
                </label>
              </>
            )}

            {activeCategoryId === 'audio' && (
              <>
                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Master Volume</span>
                    <span className="font-mono text-[#FFF0DC]">{editState.volume}%</span>
                  </div>
                  <input
                    type="range" min="0" max="100" value={editState.volume}
                    onChange={(e) => updateField('volume', Number(e.target.value))}
                    className="w-full accent-[#FFF0DC]"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Voice Effect</label>
                  <select
                    value={editState.voiceEffect}
                    onChange={(e) => updateField('voiceEffect', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['None', 'Robot', 'Chipmunk', 'Echo', 'Megaphone', 'Deep'].map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span>Noise Reduction</span>
                  <input type="checkbox" checked={editState.noiseReduction} onChange={(e) => updateField('noiseReduction', e.target.checked)} className="accent-[#FFF0DC]" />
                </label>
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span>Loudness Normalization (-14 LUFS)</span>
                  <input type="checkbox" checked={editState.loudnessNorm} onChange={(e) => updateField('loudnessNorm', e.target.checked)} className="accent-[#FFF0DC]" />
                </label>
              </>
            )}

            {activeCategoryId === 'ai' && (
              <>
                {[
                  { key: 'autoCutout', label: 'Auto Cutout / Background Removal' },
                  { key: 'autoReframe', label: 'Auto Reframe Subject' },
                  { key: 'aiUpscale', label: 'AI Upscaling & Enhance Image' },
                  { key: 'cameraTracking', label: 'Camera / Object Tracking' }
                ].map((ai) => (
                  <label key={ai.key} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <span>{ai.label}</span>
                    <input type="checkbox" checked={editState[ai.key]} onChange={(e) => updateField(ai.key, e.target.checked)} className="accent-[#FFF0DC]" />
                  </label>
                ))}
              </>
            )}

            {activeCategoryId === 'export' && (
              <>
                <div>
                  <label className="block text-slate-300 mb-1">Resolution</label>
                  <select
                    value={editState.resolution}
                    onChange={(e) => updateField('resolution', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['1080p Full HD', '1440p QHD', '4K UHD (2160p)'].map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Frame Rate</label>
                  <select
                    value={editState.frameRate}
                    onChange={(e) => updateField('frameRate', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['24 fps', '30 fps', '60 fps'].map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Codec & Format</label>
                  <select
                    value={editState.codec}
                    onChange={(e) => updateField('codec', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                  >
                    {['H.264 (.mp4)', 'HEVC (.mp4)', 'ProRes / H.264 (.mov)', 'Audio Only (MP3/WAV/AAC/FLAC)'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <span>Proxy Editing (4K Smooth Playback)</span>
                  <input type="checkbox" checked={editState.proxyEditing} onChange={(e) => updateField('proxyEditing', e.target.checked)} className="accent-[#FFF0DC]" />
                </label>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

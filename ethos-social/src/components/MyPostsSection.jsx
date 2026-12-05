import React, { useState } from 'react';
import { FolderHeart, Film, Image as ImageIcon, FileText, PlusCircle, Sparkles } from 'lucide-react';
import PostCard from './PostCard';

export default function MyPostsSection({
  posts,
  currentUser,
  ageMode,
  hideVanityMetrics,
  onOpenWhySeeing,
  onOpenReport,
  onOpenC2pa,
  onOpenBotVelocity,
  onOpenCreatePost
}) {
  const [filterType, setFilterType] = useState('all'); // 'all' | 'video' | 'photo' | 'blog'

  const myHandle = currentUser?.handle || '@you';
  const myPosts = posts.filter(
    (p) =>
      p.author?.handle === myHandle ||
      p.author?.handle === '@you' ||
      p.author?.handle === '@elena_vance' ||
      p.isUserCreated
  );

  const filtered = myPosts.filter((p) => {
    if (filterType === 'all') return true;
    const hasVideo = Boolean(p.videoUrl || p.isStitchedReel || p.mediaType === 'video');
    const hasPhoto = Boolean(p.imageUrl || p.mediaType === 'image');
    if (filterType === 'video') return hasVideo;
    if (filterType === 'photo') return hasPhoto && !hasVideo;
    if (filterType === 'blog') return !hasVideo && !hasPhoto;
    return true;
  });

  return (
    <div className="space-y-6 text-[#FFF0DC]">
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#FFF0DC]/25 bg-[#56070d] p-3 sm:flex-row sm:items-center sm:gap-4 sm:rounded-2xl sm:p-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#790B13] border border-[#FFF0DC]/30">
            <FolderHeart className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <h2 className="text-lg font-bold">My Saved Posts</h2>
            <p className="text-xs text-[#FFF0DC]/75">
              All videos, photos, and blogs you created or published in one place.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenCreatePost}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#FFF0DC] px-4 py-2 text-xs font-bold text-[#790B13] shadow-md sm:min-h-10"
        >
          <PlusCircle className="w-4 h-4" />
          New Post
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: `All (${myPosts.length})`, icon: Sparkles },
          { id: 'video', label: 'Videos', icon: Film },
          { id: 'photo', label: 'Photos', icon: ImageIcon },
          { id: 'blog', label: 'Blogs & Text', icon: FileText }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`flex min-h-10 items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                filterType === tab.id
                  ? 'bg-[#FFF0DC] text-[#790B13]'
                  : 'bg-[#56070d] text-[#FFF0DC]/80 border border-[#FFF0DC]/20 hover:bg-[#FFF0DC]/10'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Posts Grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#56070d] border border-[#FFF0DC]/20 rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm text-[#FFF0DC]/80">No posts found in this category yet.</p>
          <button
            onClick={onOpenCreatePost}
            className="px-4 py-2 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-xs"
          >
            Create Your First Post
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5">
          {filtered.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              ageMode={ageMode}
              hideVanityMetrics={hideVanityMetrics}
              onOpenWhySeeing={onOpenWhySeeing}
              onOpenReport={onOpenReport}
              onOpenC2pa={onOpenC2pa}
              onOpenBotVelocity={onOpenBotVelocity}
            />
          ))}
        </div>
      )}
    </div>
  );
}

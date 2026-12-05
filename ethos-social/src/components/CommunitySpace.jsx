import React, { useState } from 'react';
import {
  Users,
  MessageSquareLock,
  Mic,
  Globe,
  Plus,
  ShieldAlert,
  CheckCircle2,
  Send,
  Headphones,
  Sparkles
} from 'lucide-react';

export default function CommunitySpace({
  ageMode,
  guilds,
  onToggleJoinGuild,
  onCreateGuild,
  messages,
  onSendMessage,
  voiceRooms,
  onToggleJoinVoiceRoom,
  onCreateVoiceRoom,
  fediverseAccounts,
  fediversePosts,
  onFollowFediverse,
  onShareFediverse
}) {
  const [subTab, setSubTab] = useState('guilds'); // 'guilds' | 'messages' | 'voice' | 'fediverse'
  const [newGuildName, setNewGuildName] = useState('');
  const [newGuildDesc, setNewGuildDesc] = useState('');
  const [dmTo, setDmTo] = useState('@marcus_chen');
  const [dmText, setDmText] = useState('');
  const [dmError, setDmError] = useState('');
  const [newRoomTitle, setNewRoomTitle] = useState('');
  const [fedHandle, setFedHandle] = useState('');
  const [fedShareText, setFedShareText] = useState('');

  const handleCreateGuildSubmit = (e) => {
    e.preventDefault();
    if (!newGuildName.trim()) return;
    onCreateGuild({ name: newGuildName, description: newGuildDesc });
    setNewGuildName('');
    setNewGuildDesc('');
  };

  const handleSendDmSubmit = async (e) => {
    e.preventDefault();
    setDmError('');
    if (!dmText.trim()) return;
    const err = await onSendMessage({ to: dmTo, text: dmText });
    if (err) {
      setDmError(err);
    } else {
      setDmText('');
    }
  };

  const handleCreateRoomSubmit = (e) => {
    e.preventDefault();
    if (!newRoomTitle.trim()) return;
    onCreateVoiceRoom({ title: newRoomTitle });
    setNewRoomTitle('');
  };

  return (
    <div className="space-y-6 text-[#FFF0DC]">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center gap-2 bg-[#56070d] p-2 rounded-2xl border border-[#FFF0DC]/20">
        <button
          onClick={() => setSubTab('guilds')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            subTab === 'guilds' ? 'bg-[#FFF0DC] text-[#790B13]' : 'text-[#FFF0DC]/80 hover:bg-[#FFF0DC]/10'
          }`}
        >
          <Users className="w-4 h-4" />
          Interest Guilds ({guilds.length})
        </button>
        <button
          onClick={() => setSubTab('messages')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            subTab === 'messages' ? 'bg-[#FFF0DC] text-[#790B13]' : 'text-[#FFF0DC]/80 hover:bg-[#FFF0DC]/10'
          }`}
        >
          <MessageSquareLock className="w-4 h-4" />
          Safe Private Chat
        </button>
        <button
          onClick={() => setSubTab('voice')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            subTab === 'voice' ? 'bg-[#FFF0DC] text-[#790B13]' : 'text-[#FFF0DC]/80 hover:bg-[#FFF0DC]/10'
          }`}
        >
          <Mic className="w-4 h-4" />
          Voice-Only Rooms ({voiceRooms.length})
        </button>
        <button
          onClick={() => setSubTab('fediverse')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            subTab === 'fediverse' ? 'bg-[#FFF0DC] text-[#790B13]' : 'text-[#FFF0DC]/80 hover:bg-[#FFF0DC]/10'
          }`}
        >
          <Globe className="w-4 h-4" />
          Fediverse Bridge
        </button>
      </div>

      {/* 1. Interest Groups (Guilds) */}
      {subTab === 'guilds' && (
        <div className="space-y-4">
          <form onSubmit={handleCreateGuildSubmit} className="bg-[#56070d] p-4 rounded-2xl border border-[#FFF0DC]/20 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newGuildName}
              onChange={(e) => setNewGuildName(e.target.value)}
              placeholder="New Guild Name (e.g. Open Hardware)"
              className="flex-1 px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-sm text-[#FFF0DC] placeholder-[#FFF0DC]/50"
            />
            <input
              type="text"
              value={newGuildDesc}
              onChange={(e) => setNewGuildDesc(e.target.value)}
              placeholder="Short description..."
              className="flex-1 px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-sm text-[#FFF0DC] placeholder-[#FFF0DC]/50"
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-sm flex items-center gap-1.5 shrink-0">
              <Plus className="w-4 h-4" /> Create Guild
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {guilds.map(g => (
              <div key={g.id} className="bg-[#56070d] p-5 rounded-2xl border border-[#FFF0DC]/20 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFF0DC]/15 text-[#FFF0DC]">
                      {g.category}
                    </span>
                    <span className="text-xs text-[#FFF0DC]/70">{g.membersCount} members</span>
                  </div>
                  <h3 className="font-bold text-base mb-1">{g.name}</h3>
                  <p className="text-xs text-[#FFF0DC]/80 mb-3">{g.description}</p>
                  <div className="text-[11px] text-[#FFF0DC]/75 space-y-1">
                    <div className="font-semibold text-[#FFF0DC]">Guild Rules:</div>
                    {g.rules?.map((r, i) => <div key={i}>• {r}</div>)}
                  </div>
                </div>
                <button
                  onClick={() => onToggleJoinGuild(g.id)}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition ${
                    g.joined
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                      : 'bg-[#FFF0DC] text-[#790B13]'
                  }`}
                >
                  {g.joined ? 'Joined ✓' : 'Join Guild'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Safe Private Messaging */}
      {subTab === 'messages' && (
        <div className="bg-[#56070d] p-5 rounded-2xl border border-[#FFF0DC]/20 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base flex items-center gap-2">
              <MessageSquareLock className="w-5 h-5 text-emerald-300" />
              End-to-End Encrypted Private Chat
            </h3>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-[#790B13] border border-[#FFF0DC]/25">
              Active Tier: <strong className="uppercase">{ageMode}</strong>
            </span>
          </div>

          {ageMode === 'kid' ? (
            <div className="p-4 rounded-xl bg-amber-950/60 border border-amber-400/40 flex items-center gap-3 text-xs text-amber-200">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <span>Private messaging is <strong>permanently disabled</strong> in Kid Explorer Mode for child safety.</span>
            </div>
          ) : (
            <>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {messages.map(m => (
                  <div key={m.id} className="p-3 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold">{m.fromName} ({m.from}) → {m.to}</span>
                      <span className="text-[#FFF0DC]/60">Encrypted ✓</span>
                    </div>
                    <p className="text-[#FFF0DC]/90">{m.text}</p>
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendDmSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={dmTo}
                  onChange={(e) => setDmTo(e.target.value)}
                  placeholder="@recipient"
                  className="sm:w-40 px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-xs text-[#FFF0DC]"
                />
                <input
                  type="text"
                  value={dmText}
                  onChange={(e) => setDmText(e.target.value)}
                  placeholder="Write an encrypted message..."
                  className="flex-1 px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-xs text-[#FFF0DC]"
                />
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-xs flex items-center gap-1.5">
                  <Send className="w-3.5 h-3.5" /> Send
                </button>
              </form>
              {dmError && <p className="text-xs text-amber-300 font-medium">{dmError}</p>}
            </>
          )}
        </div>
      )}

      {/* 3. Voice-Only Study & Flow Rooms */}
      {subTab === 'voice' && (
        <div className="space-y-4">
          <form onSubmit={handleCreateRoomSubmit} className="bg-[#56070d] p-4 rounded-2xl border border-[#FFF0DC]/20 flex gap-3">
            <input
              type="text"
              value={newRoomTitle}
              onChange={(e) => setNewRoomTitle(e.target.value)}
              placeholder="Start a new audio-only study or focus room..."
              className="flex-1 px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-sm text-[#FFF0DC] placeholder-[#FFF0DC]/50"
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-sm flex items-center gap-1.5">
              <Mic className="w-4 h-4" /> Start Room
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {voiceRooms.map(room => (
              <div key={room.id} className="bg-[#56070d] p-5 rounded-2xl border border-[#FFF0DC]/20 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-300">
                      <Headphones className="w-3.5 h-3.5" /> LIVE AUDIO ONLY
                    </span>
                    <span className="text-xs text-[#FFF0DC]/75">{room.participants} listening</span>
                  </div>
                  <h3 className="font-bold text-base mb-1">{room.title}</h3>
                  <p className="text-xs text-[#FFF0DC]/80 mb-2">{room.description}</p>
                  <p className="text-[11px] text-[#FFF0DC]/65">Host: {room.host}</p>
                </div>
                <button
                  onClick={() => onToggleJoinVoiceRoom(room.id)}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition ${
                    room.joined
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                      : 'bg-[#FFF0DC] text-[#790B13]'
                  }`}
                >
                  {room.joined ? 'In Room (Audio Connected) ✓' : 'Join Audio Room'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Fediverse / ActivityPub Bridge */}
      {subTab === 'fediverse' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#56070d] p-5 rounded-2xl border border-[#FFF0DC]/20 space-y-4">
            <h3 className="font-bold text-base flex items-center gap-2">
              <Globe className="w-5 h-5 text-sky-300" />
              Follow Fediverse Accounts
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={fedHandle}
                onChange={(e) => setFedHandle(e.target.value)}
                placeholder="@user@mastodon.social"
                className="flex-1 px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-xs text-[#FFF0DC]"
              />
              <button
                onClick={() => { if (fedHandle.trim()) { onFollowFediverse(fedHandle); setFedHandle(''); } }}
                className="px-4 py-2 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-xs"
              >
                Follow
              </button>
            </div>
            <div className="space-y-2">
              {fediverseAccounts.map(acc => (
                <div key={acc.id} className="p-3 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold">{acc.name}</div>
                    <div className="text-[#FFF0DC]/70">{acc.handle}</div>
                  </div>
                  <button
                    onClick={() => onFollowFediverse(acc.handle)}
                    className={`px-3 py-1 rounded-lg font-bold ${acc.following ? 'bg-emerald-500/20 text-emerald-200' : 'bg-[#FFF0DC] text-[#790B13]'}`}
                  >
                    {acc.following ? 'Following' : 'Follow'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#56070d] p-5 rounded-2xl border border-[#FFF0DC]/20 space-y-4">
            <h3 className="font-bold text-base flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-300" />
              Bridged Fediverse Stream (C2PA Filtered)
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={fedShareText}
                onChange={(e) => setFedShareText(e.target.value)}
                placeholder="Cross-post to Fediverse..."
                className="flex-1 px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-xs text-[#FFF0DC]"
              />
              <button
                onClick={() => { if (fedShareText.trim()) { onShareFediverse(fedShareText); setFedShareText(''); } }}
                className="px-4 py-2 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-xs"
              >
                Share
              </button>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {fediversePosts.map(fp => (
                <div key={fp.id} className="p-3 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20 text-xs space-y-1">
                  <div className="font-bold text-sky-200">{fp.author}</div>
                  <p>{fp.content}</p>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-300">
                    <CheckCircle2 className="w-3 h-3" /> {fp.trustStatus}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

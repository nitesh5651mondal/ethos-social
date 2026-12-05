import React, { useState, useEffect, useRef } from 'react';
import { X, Send, MessageCircle, Users } from 'lucide-react';

const CONTACTS = [
  { id: 'general', name: 'General Lobby', handle: 'All Devices' },
  { id: 'elena_vance', name: 'Elena Vance', handle: '@elena_vance' },
  { id: 'arvind_macro', name: 'Arvind Krishnan', handle: '@arvind_macro' },
  { id: 'meera_renewables', name: 'Meera Deshmukh', handle: '@meera_renewables' }
];

export default function DirectMessagesModal({ isOpen, onClose, currentUser }) {
  const [activeRoom, setActiveRoom] = useState('general');
  const [customRoom, setCustomRoom] = useState('');
  const [senderName, setSenderName] = useState(currentUser?.name || 'You');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    if (currentUser?.name) setSenderName(currentUser.name);
  }, [currentUser]);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    const fetchMessages = async () => {
      try {
        const res = await fetch(`/api/dm?room=${encodeURIComponent(activeRoom)}`);
        const data = await res.json();
        if (!cancelled && Array.isArray(data.messages)) {
          setMessages(data.messages);
        }
      } catch {
        // ignore transient network errors
      }
    };

    fetchMessages();
    const interval = setInterval(fetchMessages, 1500);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [isOpen, activeRoom]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  if (!isOpen) return null;

  const handleSend = async () => {
    const text = input.trim();
    if (!text) return;
    setInput('');
    try {
      const res = await fetch('/api/dm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          room: activeRoom,
          sender: senderName.trim() || 'You',
          handle: currentUser?.handle || `@${(senderName.trim() || 'you').toLowerCase().replace(/\s+/g, '_')}`,
          text
        })
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.messages)) {
        setMessages(data.messages);
      }
    } catch {
      // ignore
    }
  };

  const handleJoinCustomRoom = () => {
    const trimmed = customRoom.trim().toLowerCase();
    if (!trimmed) return;
    setActiveRoom(trimmed);
    setCustomRoom('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#56070d] border border-[#FFF0DC]/25 rounded-2xl max-w-3xl w-full h-[540px] flex flex-col text-[#FFF0DC] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#FFF0DC]/15 bg-[#790B13]">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-emerald-300" />
            <div>
              <h2 className="text-sm font-bold">Direct Messages</h2>
              <p className="text-[11px] text-[#FFF0DC]/70">
                Cross-device chat · Room: <span className="font-mono text-amber-300">{activeRoom}</span>
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#FFF0DC]/10">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 flex min-h-0">
          {/* Sidebar */}
          <div className="w-56 border-r border-[#FFF0DC]/15 p-3 flex flex-col justify-between bg-[#44060b]/60 shrink-0">
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-[#FFF0DC]/60 px-2 pb-1 flex items-center gap-1">
                <Users className="w-3 h-3" /> Conversations
              </div>
              {CONTACTS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveRoom(c.id)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition ${
                    activeRoom === c.id
                      ? 'bg-[#FFF0DC] text-[#790B13] font-semibold'
                      : 'text-[#FFF0DC]/80 hover:bg-[#FFF0DC]/10'
                  }`}
                >
                  <div className="truncate">{c.name}</div>
                  <div className={`text-[10px] truncate ${activeRoom === c.id ? 'text-[#790B13]/75' : 'text-[#FFF0DC]/55'}`}>
                    {c.handle}
                  </div>
                </button>
              ))}
            </div>

            <div className="space-y-2 pt-3 border-t border-[#FFF0DC]/15">
              <label className="text-[10px] text-[#FFF0DC]/65 block">Your Name</label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name"
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#790B13] border border-[#FFF0DC]/20 text-xs text-[#FFF0DC]"
              />
              <label className="text-[10px] text-[#FFF0DC]/65 block">Join Room Code</label>
              <div className="flex gap-1">
                <input
                  type="text"
                  value={customRoom}
                  onChange={(e) => setCustomRoom(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleJoinCustomRoom()}
                  placeholder="room-123"
                  className="flex-1 min-w-0 px-2 py-1 rounded-lg bg-[#790B13] border border-[#FFF0DC]/20 text-xs text-[#FFF0DC]"
                />
                <button
                  onClick={handleJoinCustomRoom}
                  className="px-2 py-1 rounded-lg bg-[#FFF0DC] text-[#790B13] text-xs font-semibold"
                >
                  Go
                </button>
              </div>
            </div>
          </div>

          {/* Chat Thread */}
          <div className="flex-1 flex flex-col min-w-0">
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {messages.length === 0 ? (
                <div className="text-xs text-[#FFF0DC]/60 text-center py-12">
                  No messages in <span className="font-mono">{activeRoom}</span> yet. Say hello.
                </div>
              ) : (
                messages.map((m) => {
                  const isMe = m.sender === (senderName.trim() || 'You');
                  return (
                    <div
                      key={m.id}
                      className={`p-3 rounded-xl max-w-[85%] text-xs ${
                        isMe
                          ? 'ml-auto bg-[#FFF0DC] text-[#790B13]'
                          : 'bg-[#790B13] border border-[#FFF0DC]/15 text-[#FFF0DC]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <span className="font-semibold">{m.sender}</span>
                        <span className={`text-[10px] ${isMe ? 'text-[#790B13]/70' : 'text-[#FFF0DC]/55'}`}>
                          {m.time}
                        </span>
                      </div>
                      <p className="leading-relaxed">{m.text}</p>
                    </div>
                  );
                })
              )}
              <div ref={bottomRef} />
            </div>

            <div className="p-3 border-t border-[#FFF0DC]/15 flex gap-2 bg-[#44060b]/50">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={`Message ${activeRoom}...`}
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20 text-xs text-[#FFF0DC] placeholder-[#FFF0DC]/50"
              />
              <button
                onClick={handleSend}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFF0DC] text-[#790B13] font-semibold text-xs hover:opacity-90"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

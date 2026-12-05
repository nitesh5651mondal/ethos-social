import React, { useState } from 'react';
import { X, Share2, Download, Copy, Check } from 'lucide-react';

export default function FeedPresetsModal({
  isOpen,
  onClose,
  presets,
  onSavePreset,
  onApplyPreset
}) {
  const [presetName, setPresetName] = useState('');
  const [importCode, setImportCode] = useState('');
  const [importError, setImportError] = useState('');
  const [copiedCode, setCopiedCode] = useState(null);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    if (!presetName.trim()) return;
    onSavePreset(presetName);
    setPresetName('');
  };

  const handleImportCode = (e) => {
    e.preventDefault();
    setImportError('');
    const code = importCode.trim().toUpperCase();
    if (!code) return;
    const match = presets.find(p => p.code.toUpperCase() === code);
    if (match) {
      onApplyPreset(match);
      setImportCode('');
      onClose();
    } else {
      setImportError(`No preset found for code "${code}"`);
    }
  };

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#56070d] border border-[#FFF0DC]/30 rounded-2xl max-w-lg w-full p-6 text-[#FFF0DC] shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-amber-300" />
            <h2 className="text-lg font-bold">Save &amp; Share Feed Settings</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-[#FFF0DC]/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex gap-2">
          <input
            type="text"
            value={presetName}
            onChange={(e) => setPresetName(e.target.value)}
            placeholder="Name your current feed sliders..."
            className="flex-1 px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-sm text-[#FFF0DC] placeholder-[#FFF0DC]/50"
          />
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#FFF0DC] text-[#790B13] font-bold text-sm">
            Save & Share
          </button>
        </form>

        <form onSubmit={handleImportCode} className="space-y-1.5">
          <div className="flex gap-2">
            <input
              type="text"
              value={importCode}
              onChange={(e) => setImportCode(e.target.value)}
              placeholder="Enter friend's code (e.g. ETHOS-FEED-STUDY)"
              className="flex-1 px-3 py-2 rounded-xl bg-[#790B13] border border-[#FFF0DC]/25 text-sm text-[#FFF0DC] placeholder-[#FFF0DC]/50 font-mono"
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-400 text-[#56070d] font-bold text-sm">
              Load Code
            </button>
          </div>
          {importError && <p className="text-xs text-amber-300">{importError}</p>}
        </form>

        <div className="space-y-2 max-h-72 overflow-y-auto">
          {presets.map(p => (
            <div key={p.id} className="p-3 rounded-xl bg-[#790B13] border border-[#FFF0DC]/20 flex items-center justify-between gap-3">
              <div>
                <div className="font-bold text-sm">{p.name}</div>
                <div className="text-[11px] text-[#FFF0DC]/70">
                  By {p.author} • Discovery {p.serendipity}% • Code: <span className="font-mono text-amber-200">{p.code}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => handleCopy(p.code)}
                  className="p-2 rounded-lg bg-[#56070d] hover:bg-[#FFF0DC]/10 border border-[#FFF0DC]/20"
                  title="Copy Preset Code"
                >
                  {copiedCode === p.code ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => { onApplyPreset(p); onClose(); }}
                  className="px-3 py-1.5 rounded-lg bg-[#FFF0DC] text-[#790B13] font-bold text-xs flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useStore } from "../store/useStore";
import { speakGerman } from "../services/voice";
import { showToast, showXP } from "../components/UI";

export default function Vocab() {
  const { vocab, addVocab, deleteVocab, addXP } = useStore();
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [fcMode, setFcMode] = useState(false);
  const [fcIdx, setFcIdx] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [de, setDe] = useState("");
  const [en, setEn] = useState("");
  const [ex, setEx] = useState("");

  const filtered = vocab.filter(
    (v) =>
      v.de.toLowerCase().includes(search.toLowerCase()) ||
      v.en.toLowerCase().includes(search.toLowerCase())
  );

  function saveWord() {
    if (!de.trim() || !en.trim()) { showToast("German word aur meaning daalo!", "error"); return; }
    addVocab({ de: de.trim(), en: en.trim(), example: ex.trim(), addedAt: Date.now() });
    addXP(3); showXP(3);
    setDe(""); setEn(""); setEx("");
    setShowAdd(false);
    showToast(`"${de}" save ho gaya! +3 XP ✓`, "success");
  }

  if (fcMode && vocab.length > 0) {
    const word = vocab[fcIdx];
    return (
      <div className="p-4 pb-24 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-extrabold text-xl">🃏 Flashcards</h2>
          <button onClick={() => setFcMode(false)} className="pill-btn">✕ Close</button>
        </div>
        <p className="text-gray-400 text-xs text-center">{fcIdx + 1} / {vocab.length} — Tap to flip</p>

        <div
          onClick={() => { setFcFlipped((f) => !f); if (!fcFlipped) speakGerman(word.de); }}
          className="card min-h-[200px] flex flex-col items-center justify-center cursor-pointer text-center gap-3 hover:border-blue transition-all active:scale-[0.98]"
          style={{ background: "linear-gradient(135deg, #1a2744, #0f3460)" }}
        >
          {!fcFlipped ? (
            <>
              <div className="font-display font-extrabold text-4xl text-blue">{word.de}</div>
              <div className="text-gray-400 text-sm">Tap to reveal meaning</div>
            </>
          ) : (
            <>
              <div className="font-display font-extrabold text-2xl text-yellow-400">{word.en}</div>
              {word.example && <div className="text-gray-300 text-sm italic">"{word.example}"</div>}
            </>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => { setFcIdx((i) => (i - 1 + vocab.length) % vocab.length); setFcFlipped(false); }}
            className="pill-btn flex-1"
          >← Prev</button>
          <button
            onClick={() => { setFcIdx((i) => (i + 1) % vocab.length); setFcFlipped(false); }}
            className="pill-btn flex-1"
          >Next →</button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 pb-24 space-y-3">
      {/* Search */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="🔍 Search vocabulary..."
        className="input-field rounded-full"
      />

      {/* Actions */}
      <div className="flex gap-2">
        <button onClick={() => setShowAdd(true)} className="pill-btn flex-1">➕ Add Word</button>
        <button
          onClick={() => { if (vocab.length === 0) { showToast("Pehle words add karo!", "error"); return; } setFcIdx(0); setFcFlipped(false); setFcMode(true); }}
          className="pill-btn flex-1"
        >🃏 Flashcards ({vocab.length})</button>
      </div>

      {/* Add Word Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/70 z-[200] flex items-end" onClick={(e) => e.target === e.currentTarget && setShowAdd(false)}>
          <div className="bg-surface border-2 border-border rounded-t-3xl w-full max-w-[480px] mx-auto p-5 space-y-3 animate-slide-up">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-extrabold text-base">➕ New Word Add Karo</h3>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 text-xl">✕</button>
            </div>
            <div>
              <label className="text-xs text-gray-400 font-bold block mb-1">German Word *</label>
              <input value={de} onChange={(e) => setDe(e.target.value)} placeholder="z.B. das Haus" className="input-field" />
            </div>
            <div>
              <label className="text-xs text-gray-400 font-bold block mb-1">Meaning (Hindi/English) *</label>
              <input value={en} onChange={(e) => setEn(e.target.value)} placeholder="z.B. घर / House" className="input-field" />
            </div>
            <div>
              <label className="text-xs text-gray-400 font-bold block mb-1">Example (optional)</label>
              <input value={ex} onChange={(e) => setEx(e.target.value)} placeholder="Das Haus ist groß." className="input-field" />
            </div>
            <button onClick={saveWord} className="btn-primary">💾 Save Karo</button>
          </div>
        </div>
      )}

      {/* Vocab List */}
      {filtered.length === 0 ? (
        <div className="card text-center py-12 text-gray-400">
          <div className="text-5xl mb-3">📖</div>
          <p>{search ? "Koi word nahi mila!" : "Abhi koi word nahi!\nLessons se seekho ya khud add karo."}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((v, i) => (
            <div key={i} className="card flex items-center gap-3">
              <button onClick={() => speakGerman(v.de)} className="text-xl flex-shrink-0">🔊</button>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-blue text-sm truncate">{v.de}</div>
                <div className="text-gray-400 text-xs">{v.en}</div>
                {v.example && <div className="text-gray-500 text-xs italic truncate">"{v.example}"</div>}
              </div>
              <button onClick={() => deleteVocab(vocab.indexOf(v))} className="text-gray-500 hover:text-red-400 transition-colors text-lg flex-shrink-0">🗑️</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

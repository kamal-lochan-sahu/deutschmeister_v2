import { useStore } from "../store/useStore";
import { LEVELS_ORDER } from "../data/lessons";
import { showToast } from "../components/UI";

const LEVEL_NAMES = { A1:"Beginner", A2:"Elementary", B1:"Intermediate", B2:"Upper-Inter", C1:"Advanced", C2:"Mastery" };

export default function Progress() {
  const { xp, streak, completedLessons, vocab, quizBestScore, quizTaken,
          level, setLevel, apiProvider, setProvider, resetAll } = useStore();

  const lvlIdx = LEVELS_ORDER.indexOf(level);

  return (
    <div className="p-4 pb-24 space-y-4">
      {/* Hero */}
      <div className="card text-center py-6">
        <div className="text-5xl mb-2">🏆</div>
        <h2 className="font-display font-extrabold text-xl">Mera Progress</h2>
        <p className="text-gray-400 text-sm mt-1">A1 se C2 tak ka safar 🇩🇪</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { val: xp, label: "Total XP", color: "border-yellow-400 text-yellow-400", bg: "bg-yellow-400/10" },
          { val: streak, label: "Day Streak 🔥", color: "border-orange-400 text-orange-400", bg: "bg-orange-400/10" },
          { val: completedLessons.length, label: "Lessons Done", color: "border-primary text-primary", bg: "bg-primary/10" },
          { val: vocab.length, label: "Words Learned", color: "border-blue text-blue", bg: "bg-blue/10" },
        ].map((s, i) => (
          <div key={i} className={`${s.bg} border-2 ${s.color} rounded-2xl p-4 text-center`}>
            <div className={`font-display font-extrabold text-4xl ${s.color}`}>{s.val}</div>
            <div className="text-gray-400 text-xs mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quiz Stats */}
      <div className="card flex items-center justify-around py-4">
        <div className="text-center">
          <div className="font-display font-extrabold text-3xl text-yellow-400">{quizBestScore}</div>
          <div className="text-xs text-gray-400">Best Quiz Score</div>
        </div>
        <div className="w-px h-10 bg-border" />
        <div className="text-center">
          <div className="font-display font-extrabold text-3xl text-purple">{quizTaken}</div>
          <div className="text-xs text-gray-400">Quizzes Done</div>
        </div>
      </div>

      {/* Level Journey */}
      <p className="section-title">📈 Level Journey</p>
      <div className="space-y-2">
        {LEVELS_ORDER.map((lvl, i) => {
          const done = i < lvlIdx;
          const current = i === lvlIdx;
          return (
            <div
              key={lvl}
              className={`card flex items-center gap-3 transition-all ${
                current ? "border-primary" : done ? "opacity-70" : "opacity-40"
              }`}
            >
              <div className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-extrabold text-sm flex-shrink-0 border-2 ${
                done ? "bg-primary border-primary text-white" :
                current ? "border-primary text-primary" :
                "border-border text-gray-500"
              }`}>{lvl}</div>
              <div className="flex-1">
                <div className="font-extrabold text-sm">{LEVEL_NAMES[lvl]}</div>
                <div className="text-xs text-gray-400">{done ? "Completed ✅" : current ? "Current Level ⭐" : "Locked 🔒"}</div>
              </div>
              <div className="text-xl">{done ? "✅" : current ? "⭐" : "🔒"}</div>
            </div>
          );
        })}
      </div>

      {/* Settings */}
      <p className="section-title">⚙️ Settings</p>
      <div className="card divide-y divide-border">
        {/* Level Change */}
        <div className="flex items-center justify-between py-3">
          <span className="text-sm font-bold">🎯 My Level</span>
          <select
            value={level}
            onChange={(e) => { setLevel(e.target.value); showToast(`Level → ${e.target.value} ✓`, "success"); }}
            className="bg-surface border-2 border-border rounded-xl text-white text-xs px-3 py-2 outline-none"
          >
            {LEVELS_ORDER.map((l) => <option key={l} value={l}>{l} — {LEVEL_NAMES[l]}</option>)}
          </select>
        </div>

        {/* API Provider */}
        <div className="flex items-center justify-between py-3">
          <span className="text-sm font-bold">🤖 AI Provider</span>
          <div className="flex gap-2">
            {["groq","gemini"].map((p) => (
              <button
                key={p}
                onClick={() => { setProvider(p); showToast(`Provider → ${p} ✓`, "success"); }}
                className={`px-3 py-1 rounded-full border-2 text-xs font-bold transition-all ${
                  apiProvider === p ? "border-blue bg-blue/10 text-blue" : "border-border text-gray-400"
                }`}
              >{p === "groq" ? "⚡ Groq" : "✨ Gemini"}</button>
            ))}
          </div>
        </div>

        {/* Reset */}
        <div className="flex items-center justify-between py-3">
          <span className="text-sm font-bold text-red-400">⚠️ Reset Progress</span>
          <button
            onClick={() => {
              if (window.confirm("Sach mein? Saara progress delete ho jayega!")) {
                resetAll();
                showToast("Progress reset ho gaya!", "error");
              }
            }}
            className="px-3 py-1 rounded-full border-2 border-red-500/50 text-red-400 text-xs font-bold hover:bg-red-500/10 transition-all"
          >Reset</button>
        </div>
      </div>

      <div className="card text-center py-4 text-xs text-gray-500">
        DeutschMeister v2.0 • React + Node.js<br />
        A1 se C2 tak — Hinglish mein 🇩🇪
      </div>
    </div>
  );
}

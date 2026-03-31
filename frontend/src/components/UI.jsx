import { useState, useEffect } from "react";
import { speakGerman } from "../services/voice";

// ---- TOAST ----
let toastTimeout;
export function showToast(msg, type = "success") {
  const existing = document.getElementById("dm-toast");
  if (existing) existing.remove();
  const t = document.createElement("div");
  t.id = "dm-toast";
  const color = type === "success" ? "#58cc02" : type === "error" ? "#ff4b4b" : "#ffc800";
  t.style.cssText = `position:fixed;bottom:80px;left:50%;transform:translateX(-50%);
    background:#1a2744;border:2px solid ${color};color:${color};
    border-radius:99px;padding:10px 20px;font-size:0.85rem;font-weight:700;
    z-index:9999;white-space:nowrap;box-shadow:0 4px 20px rgba(0,0,0,0.5)`;
  t.className = "toast-in";
  t.textContent = msg;
  document.body.appendChild(t);
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => t.remove(), 2800);
}

export function showXP(amount) {
  const p = document.createElement("div");
  p.style.cssText = `position:fixed;top:80px;right:20px;background:#ffc800;color:#000;
    border-radius:99px;padding:8px 16px;font-weight:800;font-size:0.9rem;z-index:9999`;
  p.className = "xp-pop";
  p.textContent = `+${amount} XP`;
  document.body.appendChild(p);
  setTimeout(() => p.remove(), 1500);
}

// ---- TOP NAV ----
export function TopNav({ xp, streak, level }) {
  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-card border-b-2 border-border sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <span className="text-2xl">🇩🇪</span>
        <span className="font-display font-extrabold text-primary text-lg">DeutschMeister</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="px-3 py-1 bg-surface border-2 border-yellow-500 text-yellow-400 rounded-full text-xs font-extrabold">
          ⚡ {xp} XP
        </span>
        <span className="px-3 py-1 bg-surface border-2 border-orange-500 text-orange-400 rounded-full text-xs font-extrabold">
          🔥 {streak}
        </span>
        <span className="px-3 py-1 bg-primary text-white rounded-full text-xs font-extrabold">{level}</span>
      </div>
    </nav>
  );
}

// ---- TAB BAR ----
export function TabBar({ active, onChange }) {
  const tabs = [
    { id: "learn", label: "📚 Learn" },
    { id: "chat", label: "💬 Chat" },
    { id: "call", label: "📞 Call" },
    { id: "quiz", label: "🧠 Quiz" },
    { id: "vocab", label: "📖 Vocab" },
    { id: "progress", label: "📊 Me" },
  ];
  return (
    <div className="flex overflow-x-auto bg-card border-b-2 border-border scrollbar-none">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`tab-btn ${active === t.id ? "active" : ""}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ---- XP BAR ----
export function XPBar({ progress, level, current, needed }) {
  return (
    <div className="card mb-4 text-center">
      <div className="inline-flex items-center gap-2 bg-primary text-white rounded-full px-4 py-1 font-extrabold text-sm mb-3">
        <span className="font-display text-base">{level}</span>
        <span>Current Level</span>
      </div>
      <div className="h-4 bg-surface border-2 border-border rounded-full overflow-hidden mb-2">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(90deg, #58cc02, #ffc800)",
          }}
        />
      </div>
      <p className="text-xs text-gray-400">
        {current} / {needed} XP for next level
      </p>
    </div>
  );
}

// ---- LESSON CARD ----
export function LessonCard({ lesson, done, onClick }) {
  const tagColor = { easy: "text-primary", medium: "text-orange-400", hard: "text-red-400" };
  return (
    <div
      onClick={onClick}
      className={`card flex items-center gap-3 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0 ${
        done ? "border-primary/50" : "hover:border-purple-400"
      }`}
    >
      <div className="text-3xl flex-shrink-0">{lesson.icon}</div>
      <div className="flex-1 min-w-0">
        <div className="font-extrabold text-sm">{lesson.title}</div>
        <div className="text-xs text-gray-400 mt-0.5">{lesson.desc}</div>
        <div className="flex gap-2 mt-1">
          <span className={`text-xs font-bold ${tagColor[lesson.tag]}`}>{lesson.tag}</span>
          <span className="text-xs font-bold text-yellow-400">+{lesson.xp} XP</span>
        </div>
      </div>
      <div className="text-xl flex-shrink-0">{done ? "✅" : "📖"}</div>
    </div>
  );
}

// ---- CHAT BUBBLE ----
export function ChatBubble({ role, text }) {
  const isUser = role === "user";
  const formatted = text
    .replace(/❌/g, '<span style="color:#ff4b4b">❌</span>')
    .replace(/✅/g, '<span style="color:#58cc02">✅</span>')
    .replace(/💡/g, '<span style="color:#ffc800">💡</span>')
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br/>");

  return (
    <div className={`flex gap-2 items-end animate-slide-up ${isUser ? "flex-row-reverse" : ""}`}>
      <div className="text-2xl flex-shrink-0 mb-1">{isUser ? "🧑‍🎓" : "👨‍🏫"}</div>
      <div
        className={`max-w-[78%] px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "bg-blue text-white rounded-2xl rounded-br-sm border-2 border-blue-dark"
            : "bg-card border-2 border-border rounded-2xl rounded-bl-sm"
        }`}
      >
        <div dangerouslySetInnerHTML={{ __html: formatted }} />
        {!isUser && (
          <button
            onClick={() => speakGerman(text)}
            className="mt-2 text-xs text-gray-400 border border-border rounded-full px-3 py-0.5 hover:border-blue hover:text-blue transition-all"
          >
            🔊 Suno
          </button>
        )}
      </div>
    </div>
  );
}

// ---- TYPING INDICATOR ----
export function TypingIndicator() {
  return (
    <div className="flex gap-2 items-end">
      <div className="text-2xl">👨‍🏫</div>
      <div className="bg-card border-2 border-border rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex gap-1 items-center h-5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="typing-dot w-2 h-2 bg-gray-400 rounded-full"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ---- LESSON MODAL ----
export function LessonModal({ lesson, onClose, onPractice }) {
  if (!lesson) return null;
  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[200] flex items-end animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-surface border-2 border-border rounded-t-3xl w-full max-w-[480px] mx-auto max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="flex items-center justify-between p-5 border-b-2 border-border sticky top-0 bg-surface">
          <h2 className="font-extrabold text-base">{lesson.icon} {lesson.title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors text-xl">✕</button>
        </div>
        <div className="p-5 space-y-4">
          <p className="text-gray-400 text-sm leading-relaxed">{lesson.sections[0] && lesson.tip ? "" : ""}</p>
          {lesson.sections.map((sec, i) => (
            <div key={i}>
              <h3 className="text-yellow-400 font-extrabold text-sm mb-2">{sec.heading}</h3>
              {sec.vocab.map((v, j) => (
                <div
                  key={j}
                  onClick={() => speakGerman(v.de)}
                  className="flex justify-between items-center bg-card border-l-4 border-blue rounded-lg p-3 mb-2 cursor-pointer hover:border-primary transition-colors"
                >
                  <span className="text-blue font-bold text-sm">🔊 {v.de}</span>
                  <span className="text-gray-400 text-xs">{v.hi}</span>
                </div>
              ))}
            </div>
          ))}
          {lesson.tip && (
            <div className="bg-yellow-400/10 border-2 border-yellow-400/40 rounded-xl p-3 text-sm">{lesson.tip}</div>
          )}
          {lesson.examples?.length > 0 && (
            <div>
              <h3 className="text-yellow-400 font-extrabold text-sm mb-2">📝 Examples</h3>
              {lesson.examples.map((ex, i) => (
                <div
                  key={i}
                  onClick={() => speakGerman(ex)}
                  className="bg-card border border-border rounded-lg p-3 text-sm italic text-gray-300 mb-2 cursor-pointer hover:border-blue transition-colors"
                >
                  🔊 {ex}
                </div>
              ))}
            </div>
          )}
          {lesson.practice && (
            <div className="bg-primary/10 border-2 border-primary/40 rounded-xl p-3">
              <strong className="text-primary text-sm">🎯 Practice: </strong>
              <span className="text-sm">{lesson.practice}</span>
            </div>
          )}
        </div>
        <div className="p-5 border-t-2 border-border">
          <button onClick={onPractice} className="btn-blue">
            💬 Meister se Practice Karo
          </button>
        </div>
      </div>
    </div>
  );
}

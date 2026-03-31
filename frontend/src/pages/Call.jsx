import { useState, useRef, useEffect } from "react";
import { useStore } from "../store/useStore";
import { chatWithMeister } from "../services/ai";
import { speakAndWait, stopSpeaking, startListening } from "../services/voice";

const DURATIONS = [
  { min: 5, label: "5 min", sub: "Quick" },
  { min: 10, label: "10 min", sub: "Recommended" },
  { min: 15, label: "15 min", sub: "Deep" },
  { min: 20, label: "20 min", sub: "Intensive" },
];

const CALL_TOPICS = [
  { emoji: "💬", name: "Free Conversation" },
  { emoji: "👋", name: "Greetings & Intro" },
  { emoji: "⏰", name: "Daily Routine" },
  { emoji: "🍕", name: "Food & Restaurant" },
  { emoji: "✈️", name: "Travel" },
  { emoji: "💼", name: "Work & Career" },
  { emoji: "📝", name: "Grammar Practice" },
];

export default function Call() {
  const { level, apiProvider, addXP } = useStore();
  const [phase, setPhase] = useState("setup"); // setup | active | evaluating | result
  const [duration, setDuration] = useState(10);
  const [topic, setTopic] = useState("Free Conversation");
  const [elapsed, setElapsed] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | thinking | speaking | listening
  const [transcript, setTranscript] = useState([]);
  const [hint, setHint] = useState("");
  const [evalResult, setEvalResult] = useState("");
  const [stats, setStats] = useState({ turns: 0, corrections: 0, duration: 0 });
  const [avatarFace, setAvatarFace] = useState("👨‍🏫");

  const timerRef = useRef(null);
  const historyRef = useRef([]);
  const activeRef = useRef(false);
  const turnsRef = useRef(0);
  const correctionsRef = useRef(0);
  const recRef = useRef(null);

  const limitSecs = duration * 60;

  // ---- START CALL ----
  async function startCall() {
    activeRef.current = true;
    historyRef.current = [];
    turnsRef.current = 0;
    correctionsRef.current = 0;
    setTranscript([]);
    setElapsed(0);
    setPhase("active");

    timerRef.current = setInterval(() => {
      setElapsed((e) => {
        if (e + 1 >= limitSecs) {
          clearInterval(timerRef.current);
          endCall(true);
        }
        if (limitSecs - e === 60) addTranscript("system", "⏱️ 1 minute remaining!");
        return e + 1;
      });
    }, 1000);

    await teacherTurn(null, true);
  }

  // ---- TEACHER TURN ----
  async function teacherTurn(userText, isFirst = false) {
    if (!activeRef.current) return;
    setStatus("thinking");
    setAvatarFace("🤔");
    setHint("");

    const prompt = isFirst
      ? `[VOICE CALL SHURU - Topic: ${topic}, Level: ${level}] Warm greeting do, topic mention karo, pehla German sawaal poochho. MAX 3 sentences — ye spoken call hai.`
      : `[VOICE CALL - Topic: ${topic}, Level: ${level}] Student ne kaha: "${userText}"\nNatural respond karo. Galti ho toh gently correct karo. 2-3 sentences MAX. End mein ek sawaal zaroor.`;

    const newMsg = { role: "user", content: prompt };
    historyRef.current = [...historyRef.current, newMsg];

    try {
      const reply = await chatWithMeister(historyRef.current, apiProvider);
      historyRef.current = [...historyRef.current, { role: "assistant", content: reply }];

      if (reply.includes("❌") || reply.toLowerCase().includes("galat")) correctionsRef.current++;

      addTranscript("teacher", reply);
      setStatus("speaking");
      setAvatarFace("👨‍🏫");

      await speakAndWait(reply);

      if (!activeRef.current) return;
      setStatus("listening");
      setAvatarFace("👂");
      setHint("🎤 Aapki bari — boliye ya neeche button dabao!");

      // Auto start listening after brief pause
      setTimeout(() => {
        if (activeRef.current) startUserListen();
      }, 600);
    } catch (err) {
      addTranscript("system", "⚠️ Network error — dobara try karo");
      setStatus("idle");
      setHint("🔄 Network issue — 'Bolo' button dabao");
    }
  }

  // ---- USER LISTENING ----
  function startUserListen() {
    if (!activeRef.current) return;
    recRef.current = startListening(
      async (transcript) => {
        if (!activeRef.current) return;
        turnsRef.current++;
        addTranscript("user", transcript);
        await teacherTurn(transcript);
      },
      (err) => {
        if (!activeRef.current) return;
        if (err && err !== "no-speech") {
          setHint("❌ Voice error — 'Bolo' button dabao manually");
        } else {
          setHint("🎤 Kuch nahi suna — dobara boliye ya button dabao");
        }
        setStatus("idle");
        setAvatarFace("👨‍🏫");
      },
      "de-DE"
    );
  }

  function manualSpeak() {
    recRef.current?.stop();
    setTimeout(startUserListen, 200);
  }

  // ---- END CALL ----
  async function endCall(timeout = false) {
    if (!activeRef.current) return;
    activeRef.current = false;
    clearInterval(timerRef.current);
    recRef.current?.stop();
    stopSpeaking();

    setStats({ turns: turnsRef.current, corrections: correctionsRef.current, duration: elapsed });
    setPhase("evaluating");

    const transcriptText = historyRef.current
      .filter((m) => m.role !== "system")
      .map((m) => `${m.role === "assistant" ? "Teacher" : "Student"}: ${m.content}`)
      .join("\n");

    const evalPrompt = `[CALL EVALUATION] Topic: ${topic}, Level: ${level}, Duration: ${Math.floor(elapsed/60)}m${elapsed%60}s, Turns: ${turnsRef.current}
TRANSCRIPT:
${transcriptText || "Call bahut short thi."}

Detailed evaluation do (Hinglish mein, bullet points):
1. 🌟 Overall Grade (A+ to F)
2. ✅ Kya achha kiya (3 points)
3. ❌ Kya improve karna hai (3 points)  
4. 📝 Grammar mistakes jo aaye
5. 💪 Next call ke liye 2 tips
Keep it concise.`;

    try {
      const reply = await chatWithMeister(
        [{ role: "user", content: evalPrompt }],
        apiProvider
      );
      setEvalResult(reply);
      const xpEarned = Math.min(50, turnsRef.current * 5 + Math.floor(elapsed / 60) * 2);
      addXP(xpEarned);
    } catch {
      setEvalResult("Evaluation generate nahi ho saki. Lekin aapki practice bahut achhi thi! 🌟");
    }
    setPhase("result");
  }

  function addTranscript(role, text) {
    setTranscript((t) => [...t, { role, text, time: elapsed }]);
  }

  function formatTime(s) {
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  // ---- SETUP SCREEN ----
  if (phase === "setup") return (
    <div className="p-4 pb-24 space-y-4">
      {/* Teacher card */}
      <div className="card text-center py-8">
        <div className="relative w-24 h-24 mx-auto mb-4">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 shadow-[0_0_30px_rgba(99,102,241,0.4)] animate-pulse-slow" />
          <div className="relative z-10 text-6xl leading-[6rem]">👨‍🏫</div>
        </div>
        <h2 className="font-display font-extrabold text-2xl">Meister Klaus</h2>
        <p className="text-gray-400 text-sm mt-1">AI German Teacher</p>
        <div className="inline-block mt-2 bg-primary text-white text-xs font-extrabold px-3 py-1 rounded-full">{level} Level</div>
      </div>

      {/* Duration */}
      <div className="card">
        <h3 className="font-extrabold text-sm mb-3">⏱️ Call Duration</h3>
        <div className="grid grid-cols-4 gap-2">
          {DURATIONS.map((d) => (
            <button
              key={d.min}
              onClick={() => setDuration(d.min)}
              className={`flex flex-col items-center py-3 rounded-xl border-2 transition-all font-bold text-sm ${
                duration === d.min ? "border-blue bg-blue/10 text-blue" : "border-border bg-surface text-gray-300"
              }`}
            >
              {d.label}<span className="text-[10px] font-normal text-gray-400">{d.sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Topic */}
      <div className="card">
        <h3 className="font-extrabold text-sm mb-3">🎯 Topic</h3>
        <div className="flex flex-wrap gap-2">
          {CALL_TOPICS.map((t) => (
            <button
              key={t.name}
              onClick={() => setTopic(t.name)}
              className={`px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-all ${
                topic === t.name ? "border-purple-400 bg-purple-400/15 text-purple-300" : "border-border text-gray-400"
              }`}
            >
              {t.emoji} {t.name}
            </button>
          ))}
        </div>
      </div>

      <button onClick={startCall} className="btn-primary">
        📞 Call Karo Meister Klaus!
      </button>
      <p className="text-center text-gray-400 text-xs">
        💡 Aap bolenge → Meister sunenge → Jawab denge → Galti sudharenge → End mein evaluation milegi
      </p>
    </div>
  );

  // ---- EVALUATING ----
  if (phase === "evaluating") return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-8 text-center gap-5">
      <div className="text-6xl">📊</div>
      <h2 className="font-display font-extrabold text-2xl">Call Khatam!</h2>
      <p className="text-gray-400">Meister Klaus aapka performance evaluate kar raha hai...</p>
      <div className="flex gap-2">
        {[0,1,2].map((i) => (
          <div key={i} className="typing-dot w-3 h-3 bg-purple-400 rounded-full" style={{ animationDelay: `${i*0.2}s` }} />
        ))}
      </div>
    </div>
  );

  // ---- RESULT ----
  if (phase === "result") return (
    <div className="p-4 pb-24 space-y-4">
      <div className="card text-center py-6">
        <div className="text-5xl mb-3">📵</div>
        <h2 className="font-display font-extrabold text-2xl mb-3">Call Summary</h2>
        <div className="flex justify-center gap-2 flex-wrap">
          <span className="px-3 py-1 bg-surface border border-border rounded-full text-xs font-bold">⏱️ {formatTime(stats.duration)}</span>
          <span className="px-3 py-1 bg-surface border border-border rounded-full text-xs font-bold">🗣️ {stats.turns} turns</span>
          <span className="px-3 py-1 bg-surface border border-border rounded-full text-xs font-bold">📝 {stats.corrections} corrections</span>
        </div>
      </div>

      <div className="card">
        <h3 className="text-yellow-400 font-extrabold text-sm mb-3">📊 Meister Klaus ka Feedback</h3>
        <div
          className="text-sm leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: evalResult
              .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
              .replace(/❌/g, '<span class="text-red-400">❌</span>')
              .replace(/✅/g, '<span class="text-green-400">✅</span>')
              .replace(/🌟/g, '<span class="text-yellow-400">🌟</span>')
              .replace(/\n/g, "<br/>"),
          }}
        />
      </div>

      <button onClick={() => setPhase("setup")} className="btn-primary">📞 Dobara Call Karo</button>
    </div>
  );

  // ---- ACTIVE CALL ----
  const statusColors = {
    thinking: "bg-purple-400/15 text-purple-300",
    speaking: "bg-green-400/15 text-green-300",
    listening: "bg-blue/15 text-blue",
    idle: "bg-white/5 text-gray-400",
  };
  const statusText = {
    thinking: "Meister soch raha hai...",
    speaking: "Meister bol raha hai...",
    listening: "🎤 Aapki bari — boliye!",
    idle: "Taiyaar...",
  };
  const ringColor = {
    speaking: "rgba(34,197,94,0.5)",
    listening: "rgba(28,176,246,0.5)",
    thinking: "rgba(206,130,255,0.4)",
    idle: "rgba(99,102,241,0.3)",
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-120px)] bg-gradient-to-b from-[#0d0d20] to-[#0d1525]">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="text-red-400 text-xs animate-pulse">🔴</span>
          <span className="font-display font-extrabold text-lg tabular-nums">{formatTime(elapsed)}</span>
          <span className="text-gray-500 text-xs">/ {duration}:00</span>
        </div>
        <span className="text-purple-300 text-xs font-bold">{topic}</span>
        <button
          onClick={() => endCall(false)}
          className="px-3 py-1 bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg text-xs font-extrabold tracking-wider"
        >END</button>
      </div>

      {/* Avatar */}
      <div className="flex flex-col items-center py-8 gap-3">
        <div className="relative w-32 h-32 flex items-center justify-center">
          {["ring-anim", "ring-anim-2", "ring-anim-3"].map((cls, i) => (
            <div
              key={i}
              className={`absolute inset-0 rounded-full border-2 ${cls}`}
              style={{ borderColor: ringColor[status] }}
            />
          ))}
          <div
            className={`relative z-10 text-6xl ${status === "speaking" ? "talk-anim" : ""}`}
            style={{ filter: `drop-shadow(0 0 20px ${ringColor[status]})` }}
          >
            {avatarFace}
          </div>
        </div>
        <div className="font-display font-extrabold text-lg">Meister Klaus</div>
        <div className={`px-4 py-1.5 rounded-full text-xs font-bold ${statusColors[status]}`}>
          {statusText[status]}
        </div>
      </div>

      {/* Transcript */}
      <div className="flex-1 mx-4 bg-white/3 border border-white/7 rounded-2xl p-3 overflow-y-auto max-h-[28vh] space-y-2">
        {transcript.length === 0 && (
          <p className="text-gray-500 text-xs text-center py-4">Call shuru hone waali hai... 🎙️</p>
        )}
        {transcript.map((t, i) => (
          <div key={i} className="text-xs leading-relaxed animate-slide-up">
            {t.role === "teacher" && <span className="text-blue font-bold block text-[10px]">👨‍🏫 Meister:</span>}
            {t.role === "user" && <span className="text-primary font-bold block text-[10px]">🧑‍🎓 Aap:</span>}
            {t.role === "system" && <span className="text-gray-500 italic block">{t.text}</span>}
            {t.role !== "system" && (
              <span
                dangerouslySetInnerHTML={{
                  __html: t.text
                    .replace(/❌/g, '<span style="color:#ff4b4b">❌</span>')
                    .replace(/✅/g, '<span style="color:#58cc02">✅</span>')
                    .replace(/\n/g, "<br/>"),
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex justify-center items-center gap-6 py-5">
        <button
          onClick={() => { recRef.current?.stop(); stopSpeaking(); setStatus("idle"); setHint("Muted"); }}
          className="w-14 h-14 rounded-full bg-white/10 border-2 border-white/15 text-2xl flex items-center justify-center"
        >🔇</button>

        <button
          onClick={() => endCall(false)}
          className="w-20 h-20 rounded-full bg-red-600 text-3xl flex items-center justify-center shadow-[0_5px_0_#7f1d1d,0_0_25px_rgba(220,38,38,0.4)] active:translate-y-1 active:shadow-none transition-all"
        >📵</button>

        <button
          onClick={manualSpeak}
          className={`w-14 h-14 rounded-full border-2 text-2xl flex items-center justify-center transition-all ${
            status === "listening" ? "bg-blue/20 border-blue animate-pulse" : "bg-white/5 border-blue/50"
          }`}
        >🗣️</button>
      </div>

      {hint && <p className="text-center text-xs text-gray-400 px-4 pb-4">{hint}</p>}
    </div>
  );
}

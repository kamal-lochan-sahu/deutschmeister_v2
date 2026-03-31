import { useState, useRef, useEffect } from "react";
import { useStore } from "../store/useStore";
import { chatWithMeister } from "../services/ai";
import { speakGerman, startListening } from "../services/voice";
import { ChatBubble, TypingIndicator, showToast } from "../components/UI";

export default function Chat({ initialMessage }) {
  const { level, apiProvider, addXP } = useStore();
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const bottomRef = useRef(null);
  const recRef = useRef(null);
  const sentInitial = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Send initial message if passed
  useEffect(() => {
    if (initialMessage && !sentInitial.current) {
      sentInitial.current = true;
      sendMessage(initialMessage);
    }
  }, [initialMessage]);

  async function sendMessage(text) {
    if (!text?.trim() || loading) return;
    const userMsg = text.trim();
    setInput("");

    const newMsg = { role: "user", content: `[Level: ${level}] ${userMsg}` };
    const updatedHistory = [...history, newMsg];

    setMessages((m) => [...m, { role: "user", text: userMsg }]);
    setHistory(updatedHistory);
    setLoading(true);

    try {
      const reply = await chatWithMeister(updatedHistory, apiProvider);
      setMessages((m) => [...m, { role: "teacher", text: reply }]);
      setHistory((h) => [...h, { role: "assistant", content: reply }]);
      if (voiceOn) speakGerman(reply.split("\n")[0]);
      addXP(2);
    } catch (err) {
      setMessages((m) => [...m, { role: "teacher", text: `⚠️ Error: ${err.message}. Backend server check karo!` }]);
    } finally {
      setLoading(false);
    }
  }

  function toggleVoice() {
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      return;
    }
    recRef.current = startListening(
      (transcript) => { setInput(transcript); setListening(false); },
      (err) => {
        setListening(false);
        if (err === "not-supported") showToast("Voice supported nahi. Chrome use karo!", "error");
      },
      "de-DE"
    );
    if (recRef.current) setListening(true);
    else showToast("Voice nahi chali. Chrome use karo!", "error");
  }

  return (
    <div className="flex flex-col h-[calc(100vh-120px)]">
      {/* Header */}
      <div className="flex items-center gap-3 mx-4 mt-4 p-3 card mb-3">
        <span className="text-3xl">👨‍🏫</span>
        <div className="flex-1">
          <div className="font-extrabold text-sm">Meister Klaus</div>
          <div className="text-xs text-primary">● Online — Ready to teach!</div>
        </div>
        <button
          onClick={() => setVoiceOn((v) => !v)}
          className={`text-xs px-3 py-1 rounded-full border-2 font-bold transition-all ${voiceOn ? "border-primary text-primary" : "border-border text-gray-400"}`}
        >
          {voiceOn ? "🔊 Voice On" : "🔇 Voice Off"}
        </button>
        <button
          onClick={() => { setMessages([]); setHistory([]); }}
          className="text-gray-400 hover:text-red-400 transition-colors text-lg"
        >🗑️</button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 space-y-3">
        {messages.length === 0 && (
          <div className="flex gap-3 items-start">
            <span className="text-3xl mt-1">👨‍🏫</span>
            <div className="card rounded-2xl rounded-bl-sm max-w-[78%]">
              <div className="text-blue font-bold text-xs mb-2">Meister Klaus</div>
              <p className="text-sm leading-relaxed">
                Hallo! Main hoon Meister Klaus — aapka personal German AI teacher! 🎉<br /><br />
                Aaj hum German seekhenge — main aapko Hinglish mein samjhaunga, aur aapki galtiyan pyaar se sudharunga! 😊<br /><br />
                Kuch poochho ya <strong>"Start karo"</strong> likho!
              </p>
            </div>
          </div>
        )}
        {messages.map((m, i) => <ChatBubble key={i} role={m.role} text={m.text} />)}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t-2 border-border">
        <div className="flex gap-2 items-center">
          <button
            onClick={toggleVoice}
            className={`w-11 h-11 rounded-full border-2 text-xl transition-all flex-shrink-0 ${
              listening
                ? "bg-red-500 border-red-700 animate-pulse"
                : "bg-card border-border hover:border-blue"
            }`}
          >
            {listening ? "⏹️" : "🎤"}
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder="German mein likhо ya poochho..."
            className="input-field flex-1 rounded-full"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
            className="w-11 h-11 rounded-full bg-blue border-none text-white text-lg font-bold flex-shrink-0 shadow-[0_3px_0_#0a96dc] active:translate-y-0.5 active:shadow-none disabled:opacity-40 transition-all"
          >➤</button>
        </div>
      </div>
    </div>
  );
}

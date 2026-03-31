const synth = window.speechSynthesis;
let germanVoice = null;

function loadVoices() {
  const voices = synth.getVoices();
  germanVoice =
    voices.find((v) => v.lang === "de-DE" && v.localService) ||
    voices.find((v) => v.lang === "de-DE") ||
    voices.find((v) => v.lang.startsWith("de")) ||
    null;
}
loadVoices();
if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = loadVoices;

export function speakGerman(text, rate = 0.85) {
  if (!synth || !text.trim()) return;
  synth.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "de-DE";
  utt.rate = rate;
  utt.pitch = 1.0;
  if (germanVoice) utt.voice = germanVoice;
  synth.speak(utt);
}

export function speakAndWait(text, rate = 0.82) {
  return new Promise((resolve) => {
    if (!synth || !text.trim()) { resolve(); return; }
    synth.cancel();
    const clean = text
      .replace(/[❌✅💡🎉🌟⚡🔥📝⚠️]/g, "")
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/\n+/g, ". ")
      .trim()
      .slice(0, 400);
    if (!clean) { resolve(); return; }
    const utt = new SpeechSynthesisUtterance(clean);
    utt.lang = "de-DE";
    utt.rate = rate;
    if (germanVoice) utt.voice = germanVoice;
    utt.onend = resolve;
    utt.onerror = resolve;
    synth.speak(utt);
  });
}

export function stopSpeaking() { synth?.cancel(); }

export function startListening(onResult, onEnd, lang = "de-DE") {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { onEnd("not-supported"); return null; }
  const rec = new SR();
  rec.lang = lang;
  rec.continuous = false;
  rec.interimResults = false;
  rec.onresult = (e) => onResult(e.results[0][0].transcript);
  rec.onerror = (e) => { if (e.error !== "aborted") onEnd(e.error); };
  rec.onend = onEnd;
  rec.start();
  return rec;
}

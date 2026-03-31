import { useState } from "react";
import { useStore } from "../store/useStore";
import { QUIZ, LEVELS_ORDER } from "../data/lessons";
import { showXP } from "../components/UI";

export default function Quiz() {
  const { level, quizBestScore, quizTaken, saveQuizResult, addXP } = useStore();
  const [phase, setPhase] = useState("home"); // home | active | result
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  function startQuiz() {
    const lvlIdx = LEVELS_ORDER.indexOf(level);
    let pool = [];
    for (let i = 0; i <= lvlIdx; i++) {
      const lvl = LEVELS_ORDER[i];
      if (QUIZ[lvl]) pool.push(...QUIZ[lvl]);
    }
    const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, 8);
    setQuestions(shuffled);
    setQIdx(0);
    setScore(0);
    setSelected(null);
    setAnswered(false);
    setPhase("active");
  }

  function answer(idx) {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const correct = idx === questions[qIdx].ans;
    if (correct) { setScore((s) => s + 1); addXP(5); showXP(5); }
  }

  function next() {
    if (qIdx + 1 >= questions.length) {
      saveQuizResult(score + (selected === questions[qIdx].ans ? 1 : 0));
      setPhase("result");
    } else {
      setQIdx((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    }
  }

  const finalScore = phase === "result" ? score : score;
  const pct = questions.length ? Math.round((finalScore / questions.length) * 100) : 0;

  if (phase === "home") return (
    <div className="p-4 pb-24">
      <div className="card text-center py-10 space-y-4">
        <div className="text-6xl">🧠</div>
        <h2 className="font-display font-extrabold text-2xl">Knowledge Check!</h2>
        <p className="text-gray-400 text-sm">Questions aapke <strong className="text-white">{level}</strong> level ke hisaab se honge</p>
        <button onClick={startQuiz} className="btn-primary mt-4">🚀 Quiz Shuru Karo!</button>
        <div className="flex justify-center gap-10 pt-4">
          <div className="text-center">
            <div className="font-display font-extrabold text-3xl text-yellow-400">{quizBestScore}</div>
            <div className="text-xs text-gray-400">Best Score</div>
          </div>
          <div className="text-center">
            <div className="font-display font-extrabold text-3xl text-blue">{quizTaken}</div>
            <div className="text-xs text-gray-400">Quizzes Done</div>
          </div>
        </div>
      </div>
    </div>
  );

  if (phase === "result") {
    const emoji = pct >= 80 ? "🏆" : pct >= 60 ? "😊" : pct >= 40 ? "🤔" : "📚";
    const msg = pct >= 80 ? "Ausgezeichnet! Wunderbar!" : pct >= 60 ? "Gut gemacht! Achha kiya!" : pct >= 40 ? "Theek hai — aur practice karo!" : "Koi baat nahi — dobara try karo!";
    return (
      <div className="p-4 pb-24">
        <div className="card text-center py-10 space-y-3">
          <div className="text-6xl">{emoji}</div>
          <div className="font-display font-extrabold text-5xl text-yellow-400">{finalScore}/{questions.length}</div>
          <div className="font-extrabold text-xl">{pct}%</div>
          <p className="text-gray-400">{msg}</p>
          <button onClick={startQuiz} className="btn-primary mt-4">🔄 Dobara Khelو</button>
          <button onClick={() => setPhase("home")} className="pill-btn w-full mt-2">← Home</button>
        </div>
      </div>
    );
  }

  // Active quiz
  const q = questions[qIdx];
  const progress = ((qIdx) / questions.length) * 100;
  const isCorrect = selected === q.ans;

  return (
    <div className="p-4 pb-24 space-y-4">
      <div className="h-3 bg-surface border-2 border-border rounded-full overflow-hidden">
        <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>
      <div className="flex justify-between text-xs text-gray-400 font-bold">
        <span>Q{qIdx + 1} / {questions.length}</span>
        <span>Score: {score} ⚡</span>
      </div>

      <div className="card min-h-[80px] flex items-center justify-center text-center font-extrabold text-base leading-relaxed">
        {q.q}
      </div>

      <div className="space-y-2">
        {q.opts.map((opt, i) => {
          let style = "card cursor-pointer text-sm font-bold py-4 transition-all ";
          if (answered) {
            if (i === q.ans) style += "border-primary bg-primary/20 text-primary";
            else if (i === selected && !isCorrect) style += "border-red-500 bg-red-500/20 text-red-400";
            else style += "opacity-50";
          } else {
            style += "hover:border-blue active:scale-[0.98]";
          }
          return (
            <button key={i} onClick={() => answer(i)} disabled={answered} className={style}>
              {opt}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className={`card text-sm leading-relaxed font-semibold ${isCorrect ? "border-primary bg-primary/10 text-primary" : "border-red-500 bg-red-500/10"}`}>
          {isCorrect ? "✅ Bilkul sahi! Wunderbar! 🎉" : `❌ Galat! Sahi: ${q.opts[q.ans]}`}
          <br /><span className="text-gray-300 font-normal">{q.exp}</span>
        </div>
      )}

      {answered && (
        <button onClick={next} className="btn-blue">
          {qIdx + 1 < questions.length ? "Agla Sawaal →" : "Result Dekho 🏆"}
        </button>
      )}
    </div>
  );
}

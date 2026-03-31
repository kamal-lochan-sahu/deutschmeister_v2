import { useState } from "react";
import { useStore } from "../store/useStore";
import { LESSONS, TOPICS, LEVELS_ORDER } from "../data/lessons";
import { XPBar, LessonCard, LessonModal, showToast, showXP } from "../components/UI";

export default function Learn({ onPractice }) {
  const { level, xp, completedLessons, completedTopics, completeLesson, completeTopic, getXPProgress } = useStore();
  const [selectedLesson, setSelectedLesson] = useState(null);

  const progress = getXPProgress();
  const lessons = LESSONS[level] || [];
  const topics = TOPICS[level] || [];

  const handleLessonOpen = (lesson) => {
    setSelectedLesson(lesson);
    const isNew = completeLesson(lesson.id, lesson.xp);
    if (isNew) {
      showToast(`Lesson complete! +${lesson.xp} XP 🎉`, "success");
      showXP(lesson.xp);
    }
  };

  const handleTopicClick = (topic, idx) => {
    completeTopic(`${level}_${idx}`, topic.xp);
    showXP(topic.xp);
    onPractice(`Mujhe ${level} level ka "${topic.name}" topic sikhao! Ek structured lesson shuru karo.`);
  };

  return (
    <div className="p-4 pb-24 space-y-2">
      <XPBar level={level} progress={progress.pct} current={progress.current} needed={progress.needed} />

      {/* Call Banner */}
      <div
        onClick={() => onPractice(null, true)}
        className="flex items-center justify-between p-4 bg-green-500/10 border-2 border-green-500/40 rounded-2xl cursor-pointer hover:border-green-400 transition-all active:scale-[0.98] mb-2"
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl animate-pulse-slow">📞</span>
          <div>
            <div className="font-extrabold text-green-400 text-sm">Meister Klaus se Live Baat Karo!</div>
            <div className="text-xs text-gray-400">Voice conversation practice — real-time feedback</div>
          </div>
        </div>
        <span className="text-green-400 font-extrabold text-lg">→</span>
      </div>

      {/* Topics */}
      <p className="section-title">🎯 Practice Topics</p>
      <div className="grid grid-cols-2 gap-2 mb-2">
        {topics.map((t, i) => {
          const done = completedTopics.includes(`${level}_${i}`);
          return (
            <div
              key={i}
              onClick={() => handleTopicClick(t, i)}
              className={`card text-center cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0 ${done ? "border-primary/50" : "hover:border-blue"}`}
            >
              <div className="text-3xl mb-1">{t.emoji}</div>
              <div className="font-extrabold text-sm">{t.name}</div>
              <div className="text-xs text-yellow-400 font-bold">+{t.xp} XP</div>
              {done && <div className="text-xs text-primary font-bold mt-1">✓ Done</div>}
            </div>
          );
        })}
      </div>

      {/* Lessons */}
      <p className="section-title">📚 Lessons</p>
      <div className="space-y-2">
        {lessons.map((l) => (
          <LessonCard
            key={l.id}
            lesson={l}
            done={completedLessons.includes(l.id)}
            onClick={() => handleLessonOpen(l)}
          />
        ))}
        {lessons.length === 0 && (
          <div className="card text-center text-gray-400 py-8">
            <div className="text-4xl mb-2">🔒</div>
            <p>Is level ke lessons coming soon!</p>
          </div>
        )}
      </div>

      {selectedLesson && (
        <LessonModal
          lesson={selectedLesson}
          onClose={() => setSelectedLesson(null)}
          onPractice={() => {
            setSelectedLesson(null);
            onPractice(`Mujhe "${selectedLesson.title}" topic practice karwao!`);
          }}
        />
      )}
    </div>
  );
}

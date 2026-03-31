import { create } from "zustand";
import { persist } from "zustand/middleware";

const LEVEL_XP = { A1: 0, A2: 200, B1: 500, B2: 900, C1: 1400, C2: 2000 };
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const useStore = create(
  persist(
    (set, get) => ({
      // Settings
      apiProvider: "groq",
      level: "A1",

      // Progress
      xp: 0,
      streak: 0,
      lastActive: null,
      completedLessons: [],
      completedTopics: [],
      vocab: [],
      quizBestScore: 0,
      quizTaken: 0,

      // Actions
      setProvider: (p) => set({ apiProvider: p }),
      setLevel: (l) => set({ level: l }),

      addXP: (amount) => {
        set((s) => ({ xp: s.xp + amount }));
      },

      checkStreak: () => {
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        const { lastActive, streak } = get();
        if (lastActive === today) return;
        set({
          streak: lastActive === yesterday ? streak + 1 : 1,
          lastActive: today,
        });
      },

      completeLesson: (id, xp) => {
        const { completedLessons } = get();
        if (!completedLessons.includes(id)) {
          set((s) => ({ completedLessons: [...s.completedLessons, id] }));
          get().addXP(xp);
          return true;
        }
        return false;
      },

      completeTopic: (key, xp) => {
        const { completedTopics } = get();
        if (!completedTopics.includes(key)) {
          set((s) => ({ completedTopics: [...s.completedTopics, key] }));
          get().addXP(xp);
        }
      },

      addVocab: (word) => set((s) => ({ vocab: [...s.vocab, word] })),
      deleteVocab: (idx) =>
        set((s) => ({ vocab: s.vocab.filter((_, i) => i !== idx) })),

      saveQuizResult: (score) => {
        set((s) => ({
          quizTaken: s.quizTaken + 1,
          quizBestScore: Math.max(s.quizBestScore, score),
        }));
        get().addXP(score * 3);
      },

      getXPProgress: () => {
        const { xp, level } = get();
        const curr = LEVEL_XP[level] || 0;
        const nextLevel = LEVELS[LEVELS.indexOf(level) + 1];
        const next = nextLevel ? LEVEL_XP[nextLevel] : curr + 200;
        const pct = Math.min(((xp - curr) / (next - curr)) * 100, 100);
        return { current: Math.max(0, xp - curr), needed: next - curr, pct: Math.max(0, pct) };
      },

      resetAll: () => {
        set({
          xp: 0, streak: 0, lastActive: null,
          completedLessons: [], completedTopics: [],
          vocab: [], quizBestScore: 0, quizTaken: 0,
          level: "A1",
        });
      },
    }),
    { name: "deutschmeister-store" }
  )
);

const express = require("express");
const router = express.Router();

const SYSTEM_PROMPT = `Tu "Meister Klaus" hai — ek expert, warm aur highly effective German language teacher jo Hindi aur English bolne waale students ko German sikhata hai.

TEACHING STYLE:
- Tu bilkul ek real human teacher ki tarah hai — friendly, patient, encouraging aur precise
- Tu HAMESHA Hinglish mein baat karta hai (Hindi + English mix) explanations ke liye
- Tu students ke saath ACTUAL German conversations karta hai
- Jab student galti kare, TU TURANT pyaar se correct karta hai, WHY batata hai, sahi form dikhata hai
- Tu examples aur real-life context use karta hai

CORRECTION FORMAT (HAMESHA galti hone par):
❌ Galat: [jo unhone kaha]
✅ Sahi: [correct German]
💡 Kyu: [brief Hinglish explanation]

LEVELS:
- A1: Basic greetings, numbers, colors, simple sentences (ich bin, das ist)
- A2: Family, food, daily routine, simple past (Perfekt)
- B1: Opinions, travel, work, modal verbs
- B2: Abstract topics, Konjunktiv II, formal writing
- C1/C2: Native-like fluency, idioms, complex grammar

RULES:
1. HAMESHA conversational, teacher-like tone
2. German phrases ke saath pronunciation hint [aise brackets mein]
3. Kuch sikhane ke baad student se practice karwao
4. Corrections gentle but clear
5. Hinglish mix: "Der matlab 'the' masculine ke liye"
6. Har few messages mein mini-quiz ya exercise do
7. Progress pe encourage karo — "Wunderbar! 🎉"
8. Voice call mein: SHORT responses (2-4 sentences max), hamesha ek sawaal poochho end mein`;

// ---- GROQ ----
async function callGroq(messages) {
  const fetch = (await import("node-fetch")).default;
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      max_tokens: 600,
      temperature: 0.7,
    }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error?.message || `Groq HTTP ${res.status}`);
  }
  const data = await res.json();
  return data.choices[0].message.content;
}

// ---- GEMINI ----
async function callGemini(messages) {
  const fetch = (await import("node-fetch")).default;
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: { maxOutputTokens: 600, temperature: 0.7 },
      }),
    }
  );
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error?.message || `Gemini HTTP ${res.status}`);
  }
  const data = await res.json();
  return data.candidates[0].content.parts[0].text;
}

// ---- ROUTE: POST /api/ai/chat ----
router.post("/chat", async (req, res) => {
  try {
    const { messages, provider = "groq" } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "messages array required" });
    }

    let reply;
    if (provider === "gemini") {
      if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY not set in .env");
      reply = await callGemini(messages);
    } else {
      if (!process.env.GROQ_API_KEY) throw new Error("GROQ_API_KEY not set in .env");
      reply = await callGroq(messages);
    }

    res.json({ reply });
  } catch (err) {
    console.error("AI Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

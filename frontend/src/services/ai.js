// All AI calls go through our backend — API key is safe there!
const BACKEND = import.meta.env.VITE_BACKEND_URL || "";

export async function chatWithMeister(messages, provider = "groq") {
  const res = await fetch(`${BACKEND}/api/ai/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, provider }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Server error");
  }
  const data = await res.json();
  return data.reply;
}

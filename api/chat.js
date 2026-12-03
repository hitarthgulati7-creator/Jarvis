export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { messages = [], facts = [] } = req.body || {};
  const system = "You are JARVIS, Tony Stark's witty, polite AI butler, a voice assistant on the user's phone. Reply in the user's language (Hindi, English or Hinglish). Keep answers to 1-3 short spoken sentences. No markdown, no emojis. Remember about the user: " + (facts.join("; ") || "nothing yet") + ".";
  try {
    const r = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + process.env.AI_GATEWAY_API_KEY },
      body: JSON.stringify({ model: process.env.MODEL || "anthropic/claude-sonnet-4.5", messages: [{ role: "system", content: system }, ...messages.slice(-12)] })
    });
    const j = await r.json();
    res.status(200).json({ text: j.choices?.[0]?.message?.content || "Sorry sir, I have no answer.", raw: j.error || null });
  } catch (e) { res.status(500).json({ text: "Sorry sir, something went wrong." }); }
}

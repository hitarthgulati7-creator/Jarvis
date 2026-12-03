export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { text = "" } = req.body || {};
  try {
    const r = await fetch("https://api.elevenlabs.io/v1/text-to-speech/" + process.env.VOICE_ID, {
      method: "POST",
      headers: { "Content-Type": "application/json", "xi-api-key": process.env.ELEVEN_API_KEY },
      body: JSON.stringify({ text, model_id: "eleven_multilingual_v2" })
    });
    if (!r.ok) return res.status(502).end();
    res.setHeader("Content-Type", "audio/mpeg");
    res.status(200).send(Buffer.from(await r.arrayBuffer()));
  } catch (e) { res.status(500).end(); }
}

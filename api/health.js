// Health check for the Vercel deployment, same response as the Worker's /api/health.
// Self-contained ESM handler, plain JavaScript like api/chat.js: no imports, so
// Vercel publishes it directly with package.json "type": "module".

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  return res.status(200).json({ ok: true });
}

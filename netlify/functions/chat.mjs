export default async (req) => {
  if (req.method !== 'POST') return Response.json({ error: 'Méthode refusée' }, { status: 405 });
  try {
    const { messages } = await req.json();
    const propres = messages.slice(-10).map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: String(m.content).slice(0, 2000)
    }));
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.GROQ_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        max_tokens: 1500,
        messages: [{ role: 'system', content: 'Tu es ODG AI, un assistant qui répond en français, clairement et brièvement, sans Markdown.' }, ...propres]
      })
    });
    const data = await r.json();
    const reply = data.choices?.[0]?.message?.content;
    if (!r.ok || !reply) {
      console.error(r.status, JSON.stringify(data));
      return Response.json({ error: 'Erreur Groq ' + r.status }, { status: 502 });
    }
    return Response.json({ reply });
  } catch (e) {
    console.error(e);
    return Response.json({ error: 'Demande invalide' }, { status: 400 });
  }
};
export const config = { path: '/api/chat' };

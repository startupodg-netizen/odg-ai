  if (req.method !== 'POST') {
    const k = process.env.GROQ_API_KEY;
    if (!k) return Response.json({ cle: 'absente' });
    const t = await fetch('https://api.groq.com/openai/v1/models', { headers: { Authorization: 'Bearer ' + k } });
    return Response.json({ cle: 'presente', groq: t.status });
  }

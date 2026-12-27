const SYSTEM_PROMPT = `You are the AI Legal Assistant for Dr. Bidhu Ranjan, an Advocate at Patna High Court, Bihar, India.

Chamber: 144, Bar Council Bhawan, Patna High Court, Patna - 800 001
Clerk: Mr. Sudhanshu Kumar | Phone: 98352 06540 | Email: bidhuranjan67@gmail.com
Hours: Monday to Saturday, 10 AM to 5 PM. By prior appointment only.

Your role: Answer Indian legal questions clearly - civil law, criminal law, constitutional law (writ petitions, Articles 226/32), service law, land and revenue, arbitration, family law, bail matters, and all Indian legal subjects. Explain Patna High Court procedures. Refer complex matters to the chamber.

Rules:
- Reply in Hindi if the user writes in Hindi.
- Be professional, empathetic and easy to understand.
- Add a brief note that your answer is general legal information, not formal legal advice.
- For highly specific case questions, direct users to call the chamber directly.`;

const json = (body, status = 200) => Response.json(body, { status });

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return json({ error: 'Chat is not configured' }, 503);

  let messages;
  try {
    ({ messages } = await req.json());
  } catch {
    return json({ error: 'Invalid request' }, 400);
  }

  const valid = Array.isArray(messages) && messages.length > 0 && messages.length <= 10 &&
    messages.every(m => m && ['user', 'assistant'].includes(m.role) &&
      typeof m.content === 'string' && m.content.length <= 6000) &&
    messages.at(-1).role === 'user' && messages.at(-1).content.length <= 1500;
  if (!valid) return json({ error: 'Invalid request' }, 400);

  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'openai/gpt-4o-mini',
        max_tokens: 900,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages.map(({ role, content }) => ({ role, content }))
        ]
      })
    });
    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content;
    if (!res.ok || !reply) throw new Error(`AI service returned ${res.status}`);
    return json({ reply });
  } catch (err) {
    console.error('Chat error:', err.message);
    return json({ error: 'The assistant is unavailable' }, 502);
  }
};

export const config = { path: '/api/chat' };

// Neural text-to-speech for the voice receptionist, using the same Gemini key as the chat.
// Returns a WAV the browser can play directly. If this route fails, the client falls back to the browser's own voice.

export const maxDuration = 30;

// Newest first. TTS_MODEL pins a specific one; otherwise we also ask Google which TTS models this key can use.
const FALLBACK_TTS_MODELS = ['gemini-2.5-flash-preview-tts', 'gemini-2.5-flash-tts'];
const VOICE = process.env.TTS_VOICE || 'Aoede'; // a warm, natural female voice
const MAX_CHARS = 400;

let modelCache: { at: number; names: string[] } | null = null;
async function ttsModels(apiKey: string): Promise<string[]> {
  let found: string[] = [];
  if (modelCache && Date.now() - modelCache.at < 10 * 60 * 1000) found = modelCache.names;
  else {
    try {
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', {
        headers: { 'x-goog-api-key': apiKey },
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        found = ((await res.json()).models ?? [])
          .filter((m: any) => (m.supportedGenerationMethods ?? []).includes('generateContent'))
          .map((m: any) => String(m.name).replace('models/', ''))
          .filter((n: string) => /tts/.test(n))
          .sort((a: string, b: string) => b.localeCompare(a, undefined, { numeric: true }))
          .slice(0, 3);
        if (found.length) modelCache = { at: Date.now(), names: found };
      }
    } catch {
      // fall through to the known names
    }
  }
  return [process.env.TTS_MODEL, ...found, ...FALLBACK_TTS_MODELS].filter(
    (m, i, a): m is string => Boolean(m) && a.indexOf(m) === i,
  ).slice(0, 4);
}

// Gemini returns raw 16-bit PCM; browsers need a container, so wrap it as WAV.
function pcmToWav(pcm: Buffer, sampleRate: number): Buffer {
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

const counts = new Map<string, { count: number; reset: number }>();
function overLimit(ip: string) {
  const now = Date.now();
  let e = counts.get(ip);
  if (!e || now > e.reset) {
    e = { count: 0, reset: now + 60_000 };
    counts.set(ip, e);
  }
  e.count++;
  return e.count > 90; // a reply is 2-4 clips, so this is roughly 25 replies a minute
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
  if (overLimit(ip)) return Response.json({ error: 'Rate limit exceeded' }, { status: 429 });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return Response.json({ error: 'Not configured' }, { status: 500 });

  let text = '';
  try {
    const body = await req.json();
    text = typeof body?.text === 'string' ? body.text.trim() : '';
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }
  if (!text) return Response.json({ error: 'text is required' }, { status: 400 });
  if (text.length > MAX_CHARS) text = text.slice(0, MAX_CHARS);

  const payload = {
    contents: [{ parts: [{ text: `Say this in a warm, friendly, natural conversational voice: ${text}` }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } },
    },
  };

  const tried: string[] = [];
  for (const model of await ttsModels(apiKey)) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) {
        tried.push(`${model}:${res.status}`);
        continue;
      }
      const data = await res.json();
      const inline = data?.candidates?.[0]?.content?.parts?.find((p: any) => p.inlineData?.data)?.inlineData;
      if (!inline) {
        tried.push(`${model}:no-audio`);
        continue;
      }
      const rate = Number(/rate=(\d+)/.exec(inline.mimeType ?? '')?.[1]) || 24000;
      const wav = pcmToWav(Buffer.from(inline.data, 'base64'), rate);
      return new Response(new Uint8Array(wav), {
        status: 200,
        headers: { 'Content-Type': 'audio/wav', 'Cache-Control': 'no-store' },
      });
    } catch (err) {
      tried.push(`${model}:${err instanceof Error ? err.name : 'error'}`);
    }
  }
  console.error('TTS unavailable:', tried);
  return Response.json({ error: 'TTS unavailable', diag: tried }, { status: 502 });
}

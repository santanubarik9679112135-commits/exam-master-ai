const GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-2.5-flash",
  "gemini-2.0-flash"
];

let currentModelIndex = 0;

export async function callGeminiWithAutoHeal(prompt: string, apiKey: string): Promise<any> {
  let lastError = null;
  for (let attempt = 0; attempt < GEMINI_MODELS.length; attempt++) {
    const model = GEMINI_MODELS[currentModelIndex];
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      if (!res.ok) {
        throw new Error(`Model ${model} returned status ${res.status}`);
      }
      const data = await res.json();
      return data;
    } catch (err) {
      lastError = err;
      currentModelIndex = (currentModelIndex + 1) % GEMINI_MODELS.length;
    }
  }
  throw lastError || new Error("All Gemini model routes failed or hit rate limits.");
}

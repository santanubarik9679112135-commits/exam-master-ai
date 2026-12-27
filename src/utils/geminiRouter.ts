const GEMINI_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash",
  "gemini-1.5-flash"
];

let currentModelIndex = 0;

export interface CheckpointData {
  module: string;
  letter: string;
  packIndex: number;
  lastItemIndex: number;
  timestamp: number;
}

export const saveCheckpoint = (checkpoint: CheckpointData) => {
  try {
    localStorage.setItem('exam_master_checkpoint', JSON.stringify(checkpoint));
  } catch (e) {}
};

export const getCheckpoint = (): CheckpointData | null => {
  try {
    const saved = localStorage.getItem('exam_master_checkpoint');
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    return null;
  }
};

export async function callGeminiWithAutoHeal(prompt: string, apiKey: string): Promise<any> {
  let lastError: any = null;
  let isRateLimited = false;

  for (let attempt = 0; attempt < GEMINI_MODELS.length; attempt++) {
    const model = GEMINI_MODELS[currentModelIndex];
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      if (!res.ok) {
        if (res.status === 429) {
          isRateLimited = true;
        }
        const errText = await res.text().catch(() => '');
        throw new Error(`Model ${model} returned status ${res.status}: ${errText}`);
      }
      const data = await res.json();
      return data;
    } catch (err: any) {
      lastError = err;
      if (err?.message?.includes('429') || err?.message?.includes('RESOURCE_EXHAUSTED')) {
        isRateLimited = true;
      }
      // Instant failover to next model route on 429 or network blip
      currentModelIndex = (currentModelIndex + 1) % GEMINI_MODELS.length;
    }
  }

  if (isRateLimited) {
    const rateLimitError: any = new Error("GEMINI_RATE_LIMIT_429");
    rateLimitError.status = 429;
    throw rateLimitError;
  }
  throw lastError || new Error("All Gemini model routes failed or hit rate limits.");
}

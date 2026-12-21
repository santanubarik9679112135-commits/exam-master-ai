const GEMINI_MODELS = [
  "gemini-2.5-flash-lite",
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash",
  "gemini-2.0-flash"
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
      // Instant failover to next model route on 429 or network blip
      currentModelIndex = (currentModelIndex + 1) % GEMINI_MODELS.length;
    }
  }
  throw lastError || new Error("All Gemini model routes failed or hit rate limits.");
}

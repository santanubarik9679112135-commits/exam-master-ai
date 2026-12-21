import fs from 'fs';
import path from 'path';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-2.5-flash", "gemini-2.0-flash"];

async function callGemini(prompt) {
  for (const model of MODELS) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      if (res.ok) {
        const data = await res.json();
        return data?.candidates?.[0]?.content?.parts?.[0]?.text;
      }
    } catch (e) {
      console.log(`Model ${model} failed, trying next...`);
    }
  }
  throw new Error("All Gemini routes failed in autoGenerateTests");
}

async function run() {
  console.log("Starting automated test generation...");
  const prompt = `Generate 3 authentic competitive exam shift tests (SSC CGL, WBP SI, RRB NTPC) with 10 MCQs each in JSON format. Strictly English and Bengali only, NO Hindi. Include question, options with Bengali meaning, correct answer, Bengali explanation, and why other options are wrong.`;
  
  try {
    const text = await callGemini(prompt);
    const dataDir = path.join(process.cwd(), 'public', 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const filePath = path.join(dataDir, 'generated-tests.json');
    let existing = [];
    if (fs.existsSync(filePath)) {
      try {
        existing = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      } catch (e) {}
    }
    existing.push({
      date: new Date().toISOString(),
      raw: text
    });
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));
    console.log("Successfully generated and saved new test set!");
  } catch (err) {
    console.error("Error running auto-generator:", err);
  }
}

run();

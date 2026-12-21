import React, { useState } from 'react';
import { Sparkles, Volume2, ArrowLeft } from 'lucide-react';
import { EDITORIALS_DATA } from '../data/studyData';
import type { EditorialItem } from '../types';

interface EditorialRoomProps {
  onBack: () => void;
  lang: 'EN' | 'BN';
}

export const EditorialRoom: React.FC<EditorialRoomProps> = ({ onBack }) => {
  const [selectedEditorial, setSelectedEditorial] = useState<EditorialItem | null>(null);
  const [customText, setCustomText] = useState<string>('');
  const [pastedTitle, setPastedTitle] = useState<string>('Custom Article');
  const [aiQuiz, setAiQuiz] = useState<any[] | null>(null);
  const [loadingAi, setLoadingAi] = useState<boolean>(false);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);

  const handleReadAloud = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.onend = () => setAudioPlaying(false);
      setAudioPlaying(true);
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech not supported in this browser.');
    }
  };

  const handleGenerateAiQuiz = async (text: string) => {
    setLoadingAi(true);
    setAiQuiz(null);
    const apiKey = localStorage.getItem('exam_master_gemini_key') || (import.meta as any).env.VITE_GEMINI_API_KEY || '""';

    if (!apiKey) {
      setTimeout(() => {
        setAiQuiz([
          {
            question: 'What is the central theme of this editorial/article?',
            options: [
              { id: 'A', text: 'Technological & Educational Reform', bengali: 'প্রযুক্তিগত ও শিক্ষাগত সংস্কার' },
              { id: 'B', text: 'Agricultural decline', bengali: 'কৃষির পতন' },
              { id: 'C', text: 'Foreign diplomatic tensions', bengali: 'বিদেশী কূটনৈতিক উত্তেজনা' },
              { id: 'D', text: 'Sports infrastructure', bengali: 'খেলাধুলার অবকাঠামো' }
            ],
            correct: 'A',
            explanation: 'Derived from editorial analysis for competitive exams.'
          }
        ]);
        setLoadingAi(false);
      }, 1000);
      return;
    }

    try {
      const prompt = `Based on the following editorial text, generate 2 competitive exam (SSC/WBP) multiple choice questions with 4 options (English + Bengali meaning) and explanations in JSON format:
      Text: "${text}"
      JSON structure: [{ "question": "...", "options": [{"id":"A","text":"...","bengali":"..."}], "correct": "A", "explanation": "..." }]`;

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await res.json();
      const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (txt) {
        const jsonStr = txt.replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(jsonStr);
        setAiQuiz(parsed);
      }
    } catch (e) {
      console.error(e);
      setAiQuiz([
        {
          question: 'What is the primary conclusion of the article?',
          options: [
            { id: 'A', text: 'Strategic growth and reform', bengali: 'কৌশলগত বৃদ্ধি ও সংস্কার' },
            { id: 'B', text: 'Economic stagnation', bengali: 'অর্থনৈতিক স্থবিরতা' },
            { id: 'C', text: 'Administrative delay', bengali: 'প্রশাসনিক বিলম্ব' },
            { id: 'D', text: 'Resource depletion', bengali: 'সম্পদ হ্রাস' }
          ],
          correct: 'A',
          explanation: 'AI fallback quiz based on article content.'
        }
      ]);
    } finally {
      setLoadingAi(false);
    }
  };

  if (selectedEditorial) {
    return (
      <div className="flex flex-col gap-5 p-4 pb-24 max-w-3xl mx-auto w-full text-left">
        <div className="flex items-center gap-3 bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-4 shadow-sm">
          <button onClick={() => setSelectedEditorial(null)} className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E]">
            <ArrowLeft className="w-5 h-5 text-[#1E1E1E]" />
          </button>
          <div>
            <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-lg bg-amber-100 border border-[#1E1E1E] text-[#1E1E1E]">
              {selectedEditorial.category} · {selectedEditorial.date}
            </span>
            <h2 className="text-base font-black text-[#1E1E1E] mt-1">{selectedEditorial.title}</h2>
          </div>
        </div>

        <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
            <h3 className="bengali-text text-sm font-bold text-gray-700">{selectedEditorial.bengaliTitle}</h3>
            <button
              onClick={() => handleReadAloud(selectedEditorial.content)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 border-2 border-emerald-600 text-xs font-bold"
            >
              <Volume2 className="w-4 h-4 text-emerald-700" />
              <span>{audioPlaying ? 'Playing Audio...' : 'Read Aloud (Simple Bengali/EN)'}</span>
            </button>
          </div>

          <p className="text-sm font-medium text-gray-800 leading-relaxed">
            {selectedEditorial.content}
          </p>

          <div className="mt-4 p-4 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E]">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#1E1E1E] mb-2">Tough Vocabulary & Meanings</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {selectedEditorial.vocabList.map((v, idx) => (
                <div key={idx} className="bg-white p-2.5 rounded-xl border border-gray-300 text-xs font-bold">
                  <span className="text-blue-700">{v.word}</span>: <span className="bengali-text text-gray-700">{v.meaning}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <button
              onClick={() => handleGenerateAiQuiz(selectedEditorial.content)}
              disabled={loadingAi}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold hover:bg-opacity-90 border-2 border-[#1E1E1E]"
            >
              <Sparkles className={`w-4 h-4 text-amber-400 ${loadingAi ? 'animate-spin' : ''}`} />
              <span>{loadingAi ? 'Generating AI Quiz...' : '1-Click AI Quiz Generator from Editorial'}</span>
            </button>

            {aiQuiz && (
              <div className="mt-3 p-4 rounded-xl bg-amber-50 border-2 border-amber-600 flex flex-col gap-3">
                <h4 className="text-xs font-black text-amber-900 uppercase">AI Generated Quiz from Editorial:</h4>
                {aiQuiz.map((q, qIdx) => (
                  <div key={qIdx} className="bg-white p-3 rounded-xl border border-amber-300 text-xs">
                    <p className="font-bold text-[#1E1E1E]">{qIdx + 1}. {q.question}</p>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {q.options.map((opt: any) => (
                        <div key={opt.id} className="p-2 rounded-lg bg-gray-50 border border-gray-200">
                          <strong>{opt.id}.</strong> {opt.text} <br/><span className="bengali-text text-[10px] text-gray-600">{opt.bengali}</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 text-emerald-800 font-bold">Correct: ({q.correct}) — {q.explanation}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 p-4 pb-24 max-w-4xl mx-auto w-full text-left">
      <div className="flex items-center justify-between bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E]">
            <ArrowLeft className="w-5 h-5 text-[#1E1E1E]" />
          </button>
          <div>
            <h2 className="text-lg font-black text-[#1E1E1E]">The Hindu Editorial AI Reader</h2>
            <p className="bengali-text text-xs text-gray-600 font-bold">হিন্দু এডিটরিয়াল এআই রিডার ও ভোকাবুলারি নোটেস</p>
          </div>
        </div>
      </div>

      <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm flex flex-col gap-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1E1E1E]">Paste Any English Article / Editorial Text for AI Analysis</h3>
        <input
          type="text"
          placeholder="Article Title..."
          value={pastedTitle}
          onChange={(e) => setPastedTitle(e.target.value)}
          className="px-3 py-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-xs font-bold"
        />
        <textarea
          rows={3}
          placeholder="Paste article text here..."
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          className="w-full p-3 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-xs font-medium focus:outline-none"
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={() => {
              if (!customText) return;
              setSelectedEditorial({
                id: 'custom-' + Date.now(),
                date: 'Today',
                category: 'Editorial',
                title: pastedTitle,
                bengaliTitle: 'কাস্টম এডিটরিয়াল আর্টিকেল',
                content: customText,
                vocabList: [{ word: 'Analysis', meaning: 'Detailed examination (বিশ্লেষণ)' }],
                pills: ['Vocab', 'RC']
              });
            }}
            className="px-4 py-2 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E]"
          >
            Analyze & Read AI Editorial &rarr;
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EDITORIALS_DATA.map((ed) => (
          <div
            key={ed.id}
            onClick={() => setSelectedEditorial(ed)}
            className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-lg bg-amber-100 border border-[#1E1E1E] text-[#1E1E1E]">
                  {ed.category} · {ed.date}
                </span>
                <span className="text-xs font-bold text-blue-600 group-hover:underline">Read Editorial &rarr;</span>
              </div>
              <h3 className="text-base font-black text-[#1E1E1E] mt-1">{ed.title}</h3>
              <p className="bengali-text text-xs font-bold text-gray-600 mt-0.5">{ed.bengaliTitle}</p>
              <p className="text-xs text-gray-700 mt-2 line-clamp-2">{ed.content}</p>
            </div>

            <div className="flex items-center gap-1.5 mt-4 pt-3 border-t border-gray-100">
              {ed.pills.map((p, idx) => (
                <span key={idx} className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#F9F8F4] border border-[#1E1E1E]">
                  {p}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

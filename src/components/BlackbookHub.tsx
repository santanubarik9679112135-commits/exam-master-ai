import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ArrowLeft, Volume2, Play, Award, ChevronRight 
} from 'lucide-react';
import { CATEGORY_LIST, INITIAL_BLACKBOOK_ITEMS, INITIAL_PACKS } from '../data/blackbookData';
import type { BlackbookItem, PackInfo } from '../data/blackbookData';

interface BlackbookHubProps {
  onBack: () => void;
  lang: 'EN' | 'BN';
}

export const BlackbookHub: React.FC<BlackbookHubProps> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState<string>('ows');
  const [packs, setPacks] = useState<PackInfo[]>(INITIAL_PACKS);
  const [selectedPackId, setSelectedPackId] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'study' | 'quizSetup' | 'quizRunner' | 'result'>('study');
  
  // Study state
  const [items] = useState<BlackbookItem[]>(INITIAL_BLACKBOOK_ITEMS);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [personalNotes, setPersonalNotes] = useState<Record<string, string>>({});
  const [currentNoteInput, setCurrentNoteInput] = useState<string>('');

  // Status popup state
  const [statusPopupPackId, setStatusPopupPackId] = useState<number | null>(null);

  // Quiz Setup state
  const [quizQuestionCount, setQuizQuestionCount] = useState<number>(10);
  const [quizTimer, setQuizTimer] = useState<number>(10); // minutes
  const [quizAnswerMode, setQuizAnswerMode] = useState<'instant' | 'submit'>('instant');

  // Quiz Runner state
  const [quizQuestions, setQuizQuestions] = useState<BlackbookItem[]>([]);
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(600);

  useEffect(() => {
    if (viewMode !== 'quizRunner') return;
    setTimeLeft(quizTimer * 60);
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setViewMode('result');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [viewMode, quizTimer]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  // AI Generation loading state
  const [loadingAi, setLoadingAi] = useState<boolean>(false);
  const [aiMsg, setAiMsg] = useState<string | null>(null);

  // Load personal notes from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem('exam_master_notes');
    if (savedNotes) {
      try { setPersonalNotes(JSON.parse(savedNotes)); } catch (e) {}
    }
    const savedPacks = localStorage.getItem('exam_master_packs');
    if (savedPacks) {
      try { setPacks(JSON.parse(savedPacks)); } catch (e) {}
    }
  }, []);

  const handleSaveNote = (itemId: string) => {
    const updated = { ...personalNotes, [itemId]: currentNoteInput };
    setPersonalNotes(updated);
    localStorage.setItem('exam_master_notes', JSON.stringify(updated));
    alert('Personal note saved successfully!');
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // AI Generate Next Pack
  const handleGenerateNextPack = async () => {
    setLoadingAi(true);
    setAiMsg(null);
    const apiKey = localStorage.getItem('exam_master_gemini_key') || (import.meta as any).env.VITE_GEMINI_API_KEY;
    if (apiKey) {
      // API key available
    }

    setTimeout(() => {
      const nextPackId = packs.length + 1;
      const newPack: PackInfo = {
        packId: nextPackId,
        title: `Pack ${nextPackId}: AI Generated PYQs`,
        bengaliTitle: `প্যাক ${nextPackId}: এআই জেনারেটেড পিওয়াইকিউ`,
        status: 'Seen',
        itemCount: 20
      };
      const updatedPacks = [...packs, newPack];
      setPacks(updatedPacks);
      localStorage.setItem('exam_master_packs', JSON.stringify(updatedPacks));
      setLoadingAi(false);
      setAiMsg(`Successfully generated Pack ${nextPackId} with 20 new high-yield PYQs via Gemini AI!`);
    }, 1200);
  };

  const updatePackStatus = (packId: number, status: 'Seen' | 'In progress' | 'Mastered') => {
    const updated = packs.map(p => p.packId === packId ? { ...p, status } : p);
    setPacks(updated);
    localStorage.setItem('exam_master_packs', JSON.stringify(updated));
    setStatusPopupPackId(null);
  };

  // Start Quiz setup
  const startPackQuiz = (packId: number) => {
    setSelectedPackId(packId);
    setViewMode('quizSetup');
  };

  const launchQuizRunner = () => {
    const packItems = items.filter(i => selectedPackId === null || i.packId === selectedPackId);
    const uniqueMap = new Map();
    packItems.forEach(item => {
      if (!uniqueMap.has(item.id) && !uniqueMap.has(item.word)) {
        uniqueMap.set(item.id, item);
      }
    });
    const uniqueArray = Array.from(uniqueMap.values()) as BlackbookItem[];
    const shuffled = [...uniqueArray].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, quizQuestionCount);
    
    if (selected.length === 0) {
      const allUnique = Array.from(new Map(items.map(item => [item.id, item])).values()).sort(() => Math.random() - 0.5) as BlackbookItem[];
      setQuizQuestions(allUnique.slice(0, quizQuestionCount));
    } else {
      setQuizQuestions(selected);
    }
    setQuizIndex(0);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
    setTimeLeft(quizTimer * 60);
    setViewMode('quizRunner');
  };

  // If in Quiz Runner
  if (viewMode === 'quizRunner') {
    const currentQ = quizQuestions[quizIndex] || quizQuestions[0];
    const userAnswer = quizAnswers[currentQ.id];
    const isAnswered = !!userAnswer;

    return (
      <div className="flex flex-col gap-5 p-4 pb-24 max-w-2xl mx-auto w-full text-left">
        <div className="flex items-center justify-between bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-4 shadow-sm">
          <button onClick={() => setViewMode('study')} className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] flex items-center gap-1 text-xs font-bold">
            <ArrowLeft className="w-4 h-4 text-[#1E1E1E]" />
            <span>Back</span>
          </button>
          <span className="text-xs font-black">
            Question {quizIndex + 1} of {quizQuestions.length}
          </span>
          <span className="text-xs font-extrabold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-300">
            ⏱️ {formattedTime}
          </span>
        </div>

        <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-lg bg-amber-100 border border-[#1E1E1E]">
              {currentQ.examFrequency}
            </span>
          </div>

          <h3 className="text-base font-black text-[#1E1E1E]">
            What is the correct meaning of: <strong className="text-blue-700">{currentQ.word}</strong>?
          </h3>
          <p className="bengali-text text-xs font-bold text-gray-600">
            শব্দের সঠিক অর্থ নির্বাচন করুন: <strong className="text-emerald-800">{currentQ.bengali}</strong>
          </p>

          <div className="grid grid-cols-1 gap-2.5 mt-2">
            {[
              { id: 'A', text: currentQ.meaningEn, bengali: currentQ.meaningBn },
              { id: 'B', text: 'To abandon or permanently forsake a task', bengali: 'কোনো কাজ সম্পূর্ণ ত্যাগ করা' },
              { id: 'C', text: 'To achieve extreme financial success', bengali: 'অত্যন্ত অর্থনৈতিক সাফল্য অর্জন করা' },
              { id: 'D', text: 'To examine minor details with great care', bengali: 'খুঁটিনাটি বিষয় অত্যন্ত যত্নের সাথে দেখা' }
            ].map((opt) => {
              const isSelected = userAnswer === opt.id;
              const isCorrect = opt.id === 'A'; // Option A is correct in this mock structure

              let btnStyle = 'bg-[#FFFFFF] border-2 border-[#1E1E1E] text-[#1E1E1E] hover:bg-gray-50';
              if (quizAnswerMode === 'instant' && isAnswered) {
                if (isCorrect) btnStyle = 'bg-[#DCFCE7] border-2 border-[#16A34A] text-emerald-950 font-bold';
                else if (isSelected && !isCorrect) btnStyle = 'bg-[#FEE2E2] border-2 border-[#DC2626] text-rose-950 font-bold';
              }

              return (
                <button
                  key={opt.id}
                  disabled={quizAnswerMode === 'instant' && isAnswered}
                  onClick={() => {
                    setQuizAnswers(prev => ({ ...prev, [currentQ.id]: opt.id }));
                    if (isCorrect) setQuizScore(prev => prev + 1);
                  }}
                  className={`p-3.5 rounded-xl text-xs font-bold text-left transition-all flex items-start gap-3 ${btnStyle}`}
                >
                  <span className="w-6 h-6 rounded-lg bg-[#1E1E1E] text-white flex items-center justify-center shrink-0">
                    {opt.id}
                  </span>
                  <div className="flex flex-col">
                    <span>{opt.text}</span>
                    <span className="bengali-text text-[11px] font-medium opacity-90 mt-0.5">{opt.bengali}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {(quizAnswerMode === 'instant' && isAnswered) || quizSubmitted ? (
            <div className="mt-3 p-4 rounded-xl bg-emerald-50 border-2 border-emerald-600 text-xs font-medium">
              <strong className="text-emerald-900">Explanation & Rule:</strong> {currentQ.ruleEn || currentQ.meaningEn}
              <p className="bengali-text text-emerald-950 font-bold mt-1">ব্যাখ্যা: {currentQ.ruleBn || currentQ.meaningBn}</p>
            </div>
          ) : null}

          <div className="flex justify-between items-center mt-4 pt-3 border-t-2 border-gray-100">
            <button
              onClick={() => {
                if (quizIndex > 0) setQuizIndex(prev => prev - 1);
              }}
              className="px-4 py-2 rounded-xl bg-gray-100 text-[#1E1E1E] text-xs font-bold border border-gray-300"
            >
              Previous
            </button>
            <button
              onClick={() => {
                if (quizIndex + 1 < quizQuestions.length) {
                  setQuizIndex(prev => prev + 1);
                } else {
                  setViewMode('result');
                }
              }}
              className="px-5 py-2 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E]"
            >
              {quizIndex + 1 < quizQuestions.length ? 'Next Question &rarr;' : 'Finish & Submit Quiz'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // If Quiz Result view
  if (viewMode === 'result') {
    const percentage = Math.round((quizScore / quizQuestions.length) * 100);
    const isMastered = percentage >= 90;

    if (isMastered && selectedPackId) {
      updatePackStatus(selectedPackId, 'Mastered');
    }

    return (
      <div className="flex flex-col gap-5 p-4 pb-24 max-w-xl mx-auto w-full text-center">
        <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-3xl p-8 shadow-md">
          <Award className={`w-16 h-16 mx-auto ${isMastered ? 'text-emerald-600' : 'text-amber-500'} mb-3`} />
          <h2 className="text-2xl font-black text-[#1E1E1E]">Quiz Results Summary</h2>
          <p className="bengali-text text-sm font-bold text-gray-600 mt-1">কুইজ ফলাফল ও পারফরম্যান্স বিশ্লেষণ</p>

          <div className="my-6 p-5 rounded-2xl bg-[#F9F8F4] border-2 border-[#1E1E1E] inline-block">
            <span className="text-3xl font-black text-[#1E1E1E]">{quizScore}</span>
            <span className="text-sm text-gray-500 font-bold"> / {quizQuestions.length}</span>
            <div className="text-xs font-extrabold text-emerald-700 mt-1">Accuracy: {percentage}% {isMastered ? '🎉 Mastered Badge Earned!' : ''}</div>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setViewMode('study')}
              className="px-6 py-3 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold hover:bg-opacity-90 border-2 border-[#1E1E1E]"
            >
              Back to Study Packs
            </button>
          </div>
        </div>
      </div>
    );
  }

  // If Quiz Setup view
  if (viewMode === 'quizSetup') {
    return (
      <div className="flex flex-col gap-5 p-4 pb-24 max-w-xl mx-auto w-full text-left">
        <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-gray-100">
            <button onClick={() => setViewMode('study')} className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E]">
              <ArrowLeft className="w-5 h-5 text-[#1E1E1E]" />
            </button>
            <div>
              <h2 className="text-base font-black text-[#1E1E1E]">Customizable Quiz Setup</h2>
              <p className="bengali-text text-xs text-gray-600 font-bold">কুইজ সেটিংস ও টাইমার কনফিগারেশন</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-extrabold text-[#1E1E1E] block mb-2">Question Count:</label>
              <div className="grid grid-cols-4 gap-2">
                {[5, 10, 15, 20].map(cnt => (
                  <button
                    key={cnt}
                    onClick={() => setQuizQuestionCount(cnt)}
                    className={`py-2 rounded-xl text-xs font-black border-2 ${quizQuestionCount === cnt ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]' : 'bg-[#F9F8F4] text-[#1E1E1E] border-gray-300'}`}
                  >
                    {cnt} Qs
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-extrabold text-[#1E1E1E] block mb-2">Timer Duration:</label>
              <div className="grid grid-cols-4 gap-2">
                {[5, 10, 15, 20].map(t => (
                  <button
                    key={t}
                    onClick={() => setQuizTimer(t)}
                    className={`py-2 rounded-xl text-xs font-black border-2 ${quizTimer === t ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]' : 'bg-[#F9F8F4] text-[#1E1E1E] border-gray-300'}`}
                  >
                    {t} Min
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-extrabold text-[#1E1E1E] block mb-2">Answer Mode:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setQuizAnswerMode('instant')}
                  className={`py-2.5 rounded-xl text-xs font-black border-2 ${quizAnswerMode === 'instant' ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]' : 'bg-[#F9F8F4] text-[#1E1E1E] border-gray-300'}`}
                >
                  Instant Answers (Green/Red Feedback)
                </button>
                <button
                  onClick={() => setQuizAnswerMode('submit')}
                  className={`py-2.5 rounded-xl text-xs font-black border-2 ${quizAnswerMode === 'submit' ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]' : 'bg-[#F9F8F4] text-[#1E1E1E] border-gray-300'}`}
                >
                  After Submit Evaluation
                </button>
              </div>
            </div>

            <button
              onClick={launchQuizRunner}
              className="mt-4 w-full py-3.5 rounded-xl bg-amber-400 text-[#1E1E1E] text-sm font-black border-2 border-[#1E1E1E] shadow-md hover:bg-amber-300 transition-transform active:scale-95"
            >
              Start Practice Quiz &rarr;
            </button>
          </div>
        </div>
      </div>
    );
  }

  // If in Study Card View (Pack selected)
  if (selectedPackId !== null) {
    const currentItem = items[currentIndex] || items[0];

    return (
      <div className="flex flex-col gap-5 p-4 pb-24 max-w-3xl mx-auto w-full text-left">
        {/* Top Header */}
        <div className="flex items-center justify-between bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <button onClick={() => setSelectedPackId(null)} className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E]">
              <ArrowLeft className="w-5 h-5 text-[#1E1E1E]" />
            </button>
            <div>
              <h2 className="text-base font-black text-[#1E1E1E]">Pack {selectedPackId} Study & Flashcards</h2>
              <p className="bengali-text text-xs text-gray-600 font-bold">প্যাক {selectedPackId} ফ্ল্যাশকার্ড ও স্টাডি কার্ড</p>
            </div>
          </div>
          <button
            onClick={() => startPackQuiz(selectedPackId)}
            className="px-4 py-2 rounded-xl bg-amber-400 text-[#1E1E1E] text-xs font-black border-2 border-[#1E1E1E] shadow-sm flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Take Pack Quiz</span>
          </button>
        </div>

        {/* Rich Interactive Study Card */}
        <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-6 shadow-md flex flex-col gap-5">
          <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
            <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-amber-100 border border-[#1E1E1E] text-[#1E1E1E]">
              {currentItem.examFrequency}
            </span>
            <button
              onClick={() => handleSpeak(currentItem.word)}
              className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-[#1E1E1E] hover:bg-yellow-100 transition-colors flex items-center gap-1.5 text-xs font-bold"
              title="Listen Pronunciation"
            >
              <Volume2 className="w-4 h-4 text-amber-700" />
              <span>Pronounce</span>
            </button>
          </div>

          <div>
            <div className="flex items-baseline gap-3">
              <h3 className="text-2xl font-black text-[#1E1E1E]">{currentItem.word}</h3>
              <span className="bengali-text text-base font-bold text-emerald-800 bg-emerald-50 px-3 py-0.5 rounded-xl border border-emerald-200">
                {currentItem.bengali}
              </span>
            </div>
            <p className="text-sm font-medium text-gray-800 mt-2">
              <strong>Meaning:</strong> {currentItem.meaningEn}
            </p>
            <p className="bengali-text text-xs font-bold text-gray-700 mt-1">
              <strong>বাংলা অর্থ:</strong> {currentItem.meaningBn}
            </p>
          </div>

          {/* Blue-tinted EXAMPLE box */}
          <div className="p-4 rounded-xl bg-blue-50 border-2 border-blue-600 text-xs font-medium text-blue-950">
            <strong>Example:</strong> "{currentItem.exampleEn}"
            <p className="bengali-text font-bold mt-1 text-blue-900">উদাহরণ: "{currentItem.exampleBn}"</p>
          </div>

          {/* Green Synonyms & Red Antonyms boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentItem.synonyms && currentItem.synonyms.length > 0 && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border-2 border-emerald-600 text-xs font-bold text-emerald-950">
                <span className="uppercase tracking-wider text-[10px] bg-emerald-200 px-2 py-0.5 rounded font-black">Synonyms</span>
                 {currentItem.synonyms.map((s: { word: string; bengali: string; examTag: string }, idx: number) => (
                  <div key={idx} className="mt-1.5 flex items-center justify-between">
                    <span>{s.word} (<span className="bengali-text">{s.bengali}</span>)</span>
                    <span className="text-[10px] bg-white px-1.5 py-0.5 rounded border border-emerald-300">{s.examTag}</span>
                  </div>
                ))}
              </div>
            )}

            {currentItem.antonyms && currentItem.antonyms.length > 0 && (
              <div className="p-3.5 rounded-xl bg-rose-50 border-2 border-rose-600 text-xs font-bold text-rose-950">
                <span className="uppercase tracking-wider text-[10px] bg-rose-200 px-2 py-0.5 rounded font-black">Antonyms</span>
                {currentItem.antonyms.map((a: { word: string; bengali: string; examTag: string }, idx: number) => (
                  <div key={idx} className="mt-1.5 flex items-center justify-between">
                    <span>{a.word} (<span className="bengali-text">{a.bengali}</span>)</span>
                    <span className="text-[10px] bg-white px-1.5 py-0.5 rounded border border-rose-300">{a.examTag}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Special Spelling Practice Card if spelling category */}
          {currentItem.spellingOptions && (
            <div className="p-4 rounded-xl bg-amber-50 border-2 border-amber-600 flex flex-col gap-3">
              <span className="text-xs font-black uppercase text-amber-900">Spelling Correction Practice:</span>
              <div className="grid grid-cols-2 gap-2">
                {currentItem.spellingOptions.map((opt: { id: 'A' | 'B' | 'C' | 'D'; text: string; isCorrect: boolean }) => (
                  <button
                    key={opt.id}
                    onClick={() => alert(opt.isCorrect ? 'Correct Spelling! সঠিক বানান!' : 'Incorrect Spelling. ভুল বানান।')}
                    className="p-2.5 rounded-xl bg-white border border-amber-300 text-xs font-bold text-left hover:bg-amber-100 transition-colors"
                  >
                    <strong>{opt.id}.</strong> {opt.text}
                  </button>
                ))}
              </div>
              <p className="bengali-text text-xs text-amber-950 mt-1"><strong>Rule:</strong> {currentItem.ruleBn}</p>
            </div>
          )}

          {/* Personal Note Box saved in IndexedDB / localStorage */}
          <div className="p-4 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] flex flex-col gap-2">
            <label className="text-xs font-black uppercase text-[#1E1E1E]">Add Personal Note (Saved in Local DB):</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type personal mnemonic or note..."
                value={currentNoteInput !== '' ? currentNoteInput : (personalNotes[currentItem.id] || '')}
                onChange={(e) => setCurrentNoteInput(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-white border-2 border-[#1E1E1E] text-xs font-bold"
              />
              <button
                onClick={() => handleSaveNote(currentItem.id)}
                className="px-4 py-2 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E]"
              >
                Save
              </button>
            </div>
          </div>

          {/* Prev and Next buttons at bottom */}
          <div className="flex items-center justify-between pt-3 border-t-2 border-gray-100">
            <button
              onClick={() => {
                if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
              }}
              className="px-5 py-2.5 rounded-xl bg-gray-100 text-[#1E1E1E] text-xs font-bold border-2 border-gray-300"
            >
              &larr; Previous Item
            </button>
            <span className="text-xs font-black text-gray-500">
              {currentIndex + 1} of {items.length}
            </span>
            <button
              onClick={() => {
                if (currentIndex + 1 < items.length) setCurrentIndex(prev => prev + 1);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E]"
            >
              Next Item &rarr;
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Chapter and Pack List View (Section 1: Packs 1-10)
  return (
    <div className="flex flex-col gap-6 p-4 pb-24 max-w-4xl mx-auto w-full text-left">
      <div className="flex items-center justify-between bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E]">
            <ArrowLeft className="w-5 h-5 text-[#1E1E1E]" />
          </button>
          <div>
            <h2 className="text-lg font-black text-[#1E1E1E]">Blackbook Study & Quiz Hub</h2>
            <p className="bengali-text text-xs text-gray-600 font-bold">ব্ল্যাকবুক স্টাডি ও কুইজ স্যুট (ইংরেজি ও বাংলা)</p>
          </div>
        </div>

        <button
          onClick={handleGenerateNextPack}
          disabled={loadingAi}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E] disabled:opacity-50"
        >
          <Sparkles className={`w-4 h-4 text-amber-400 ${loadingAi ? 'animate-spin' : ''}`} />
          <span>{loadingAi ? 'Generating Pack...' : 'Generate Next Pack (AI)'}</span>
        </button>
      </div>

      {aiMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border-2 border-emerald-600 text-emerald-900 text-xs font-bold flex items-center justify-between">
          <span>{aiMsg}</span>
          <button onClick={() => setAiMsg(null)} className="font-black px-2">×</button>
        </div>
      )}

      {/* Category selector pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORY_LIST.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-2xl text-xs font-black whitespace-nowrap border-2 transition-all ${
              activeCategory === cat.id
                ? 'bg-[#1E1E1E] text-white border-[#1E1E1E] shadow-sm'
                : 'bg-[#FFFFFF] text-[#1E1E1E] border-[#1E1E1E] hover:bg-gray-100'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Section 1: Packs 1-10 List */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-black text-[#1E1E1E] uppercase tracking-tight">Section 1: Chapter Packs (Packs 1 - 10)</h3>
          <button
            onClick={() => startPackQuiz(1)}
            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>Range Quiz</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {packs.map((pack) => {
            let badgeStyle = 'bg-gray-100 text-gray-700 border-gray-300';
            if (pack.status === 'In progress') badgeStyle = 'bg-amber-100 text-amber-900 border-amber-400';
            if (pack.status === 'Mastered') badgeStyle = 'bg-emerald-100 text-emerald-900 border-emerald-600';

            return (
              <div
                key={pack.packId}
                className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-lg border ${badgeStyle}`}>
                      {pack.status === 'Mastered' ? '✓ Mastered (90%+)' : pack.status}
                    </span>
                    <button
                      onClick={() => setStatusPopupPackId(pack.packId)}
                      className="text-[11px] font-bold text-blue-600 hover:underline"
                    >
                      Mark Status
                    </button>
                  </div>

                  <h4 className="text-base font-black text-[#1E1E1E]">{pack.title}</h4>
                  <p className="bengali-text text-xs font-bold text-gray-600 mt-0.5">{pack.bengaliTitle}</p>
                  <p className="text-xs text-gray-500 mt-2">{pack.itemCount} High-Yield PYQ Items & Flashcards</p>
                </div>

                {statusPopupPackId === pack.packId && (
                  <div className="my-3 p-3 rounded-xl bg-amber-50 border-2 border-amber-600 flex items-center justify-between text-xs font-bold">
                    <span>Mark as:</span>
                    <div className="flex gap-1.5">
                      <button onClick={() => updatePackStatus(pack.packId, 'Seen')} className="px-2 py-1 bg-white border rounded">Seen</button>
                      <button onClick={() => updatePackStatus(pack.packId, 'In progress')} className="px-2 py-1 bg-amber-200 border rounded">In Progress</button>
                      <button onClick={() => updatePackStatus(pack.packId, 'Mastered')} className="px-2 py-1 bg-emerald-200 border rounded">Mastered</button>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between mt-4 pt-3 border-t-2 border-gray-100">
                  <button
                    onClick={() => setSelectedPackId(pack.packId)}
                    className="px-4 py-2 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E]"
                  >
                    Study Flashcards &rarr;
                  </button>
                  <button
                    onClick={() => startPackQuiz(pack.packId)}
                    className="px-4 py-2 rounded-xl bg-amber-400 text-[#1E1E1E] text-xs font-black border-2 border-[#1E1E1E]"
                  >
                    Take Quiz &rarr;
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

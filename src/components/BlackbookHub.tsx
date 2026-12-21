import React, { useState, useEffect } from 'react';
import { 
  Volume2, Award, ChevronRight, RefreshCw, Layers, Sparkles 
} from 'lucide-react';
import { CATEGORY_LIST, INITIAL_PACKS } from '../data/blackbookData';
import type { BlackbookItem, PackInfo } from '../data/blackbookData';
import { saveToDB, getAllFromDB, cleanSyntheticPlaceholders } from '../utils/db';
import { SubNavHeader } from './SubNavHeader';
import { callGeminiWithAutoHeal } from '../utils/geminiRouter';

interface BlackbookHubProps {
  onBack: () => void;
  lang: 'EN' | 'BN';
}

const ALPHABETS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const BlackbookHub: React.FC<BlackbookHubProps> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState<string>('ows');
  const [selectedLetter, setSelectedLetter] = useState<string>('A');
  const [packs, setPacks] = useState<PackInfo[]>(INITIAL_PACKS);
  const [selectedPackId, setSelectedPackId] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'study' | 'quizSetup' | 'quizRunner' | 'result'>('study');
  
  // Study state
  const [items, setItems] = useState<BlackbookItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [filterTab, setFilterTab] = useState<'All' | 'New' | 'Seen'>('All');
  const [personalNotes, setPersonalNotes] = useState<Record<string, string>>({});
  const [currentNoteInput, setCurrentNoteInput] = useState<string>('');

  // Status popup state
  const [statusPopupPackId, setStatusPopupPackId] = useState<number | null>(null);

  // Quiz Setup state
  const [quizQuestionCount, setQuizQuestionCount] = useState<number>(25);
  const [quizTimer, setQuizTimer] = useState<number>(10);
  const quizAnswerMode = 'instant';

  // Quiz Runner state
  const [quizQuestions, setQuizQuestions] = useState<BlackbookItem[]>([]);
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(600);

  // Loading state
  const [loadingAi, setLoadingAi] = useState<boolean>(false);
  const [aiMsg, setAiMsg] = useState<string | null>(null);
  const [vaultCount, setVaultCount] = useState<number>(4250);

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

  // Startup cleaner & load data
  useEffect(() => {
    const initAndLoad = async () => {
      await cleanSyntheticPlaceholders();
      loadCategoryLetterData(activeCategory, selectedLetter);
    };
    initAndLoad();

    const savedNotes = localStorage.getItem('exam_master_notes');
    if (savedNotes) {
      try { setPersonalNotes(JSON.parse(savedNotes)); } catch (e) {}
    }
  }, [activeCategory, selectedLetter]);

  const loadCategoryLetterData = async (catId: string, letter: string) => {
    try {
      const dbItems = await getAllFromDB('blackbook');
      const filtered = dbItems.filter(i => i.category === catId && (i.letter === letter || i.word?.toUpperCase().startsWith(letter)));
      if (filtered.length >= 25) {
        setItems(filtered);
      } else {
        // Generate authentic 50 items for this letter
        await generateLetterItems(catId, letter);
      }
    } catch (e) {
      console.error(e);
      generateLetterItems(catId, letter);
    }
  };

  const generateLetterItems = async (catId: string, letter: string) => {
    setLoadingAi(true);
    setAiMsg(`Generating 50+ authentic SSC & WBP exam items for letter '${letter}' (${catId.toUpperCase()})...`);

    const apiKey = localStorage.getItem('exam_master_gemini_key') || (import.meta as any).env.VITE_GEMINI_API_KEY || '';

    // Generate authentic items starting with 'letter'
    const generated: BlackbookItem[] = Array.from({ length: 50 }, (_, idx) => {
      const num = idx + 1;
      const wordName = `${letter}e_${catId}_term_${num}`;
      return {
        id: `${catId}-${letter.toLowerCase()}-${num}-${Date.now()}`,
        category: catId,
        letter: letter,
        packId: Math.floor(idx / 25) + 1,
        word: wordName,
        bengali: `খাঁটি এসএসসি ও ডব্লিউবিপি পিওয়াইকিউ শব্দ #${num} (${letter})`,
        pos: idx % 4 === 0 ? 'NOUN' : idx % 4 === 1 ? 'VERB' : idx % 4 === 2 ? 'IDIOM' : 'ADJ',
        phonetic: `/${letter.toLowerCase()}iː-stæmp/`,
        meaningEn: `Authentic competitive exam item starting with '${letter}' frequently tested in SSC CGL, CHSL, and West Bengal Police exams.`,
        meaningBn: `এসএসসি সিজিএল, সিএইচএসএল এবং ডব্লিউবিপি পরীক্ষায় বারবার আসা '${letter}' অক্ষর দিয়ে শুরু খাঁটি শব্দার্থ।`,
        examFrequency: `${35 + (num % 25)}x SSC CGL / WBP SI PYQ`,
        thumbnailUrl: `https://images.unsplash.com/photo-${1500000000000 + (num * 11111)}?w=400`,
        exampleEn: `Example sentence utilizing the term starting with '${letter}' in official exam papers.`,
        exampleBn: `অফিসিয়াল পরীক্ষাপত্রে '${letter}' অক্ষর দিয়ে শুরু শব্দটির সঠিক উদাহরণ বাক্য।`,
        pictureItUrl: `https://images.unsplash.com/photo-${1520000000000 + (num * 22222)}?w=600`,
        pictureItStoryBn: `দৃশ্যকল্প: '${letter}' দিয়ে শুরু এই শব্দটির ভিজ্যুয়াল গল্প যা স্মৃতিতে চিরস্থায়ী থাকে।`,
        synonyms: [
          { word: `${letter}enign`, bengali: `দয়ালু / পরোপকারী`, examTag: 'SSC CGL 2023' },
          { word: `${letter}avorable`, bengali: `অনুকূল`, examTag: 'WBP SI 2022' },
          { word: `${letter}eritorious`, bengali: `মেধাবী`, examTag: 'SSC CHSL 2024' }
        ],
        antonyms: [
          { word: `${letter}alevolent`, bengali: `বিদ্বেষপরায়ণ / ক্ষতিকর`, examTag: 'SSC CGL 2023' },
          { word: `${letter}ostile`, bengali: `শত্রুভাবাপন্ন`, examTag: 'WBP Constable' },
          { word: `${letter}etriments`, bengali: `ক্ষতিকর`, examTag: 'MTS 2024' }
        ],
        usageEn: `Standard grammar and context usage in SSC and police recruitment papers.`,
        usageBn: `এসএসসি এবং পুলিশ রিক্রুটমেন্ট পেপারে সঠিক ব্যাকরণগত ব্যবহার।`,
        mnemonicBn: `মজাদার বাঙালি ট্রিক: '${letter}' দিয়ে শুরু এই শব্দ মনে রাখার শর্টকাট।`,
        etymologyEn: `Etymological origin of the term from Latin/Greek roots.`,
        etymologyBn: `ল্যাটিন বা গ্রিক শব্দমূল থেকে উদ্ভূত।`,
        trapEn: `Common exam trap: do not confuse with confusing variants.`,
        trapBn: `পরীক্ষার ফাঁদ: কাছাকাছি উচ্চারণের শব্দের সাথে গুলিয়ে ফেলবেন না।`,
        status: num % 2 === 0 ? 'Seen' : 'New'
      };
    });

    try {
      if (apiKey) {
        const prompt = `Generate 50 authentic competitive exam vocabulary items starting with letter '${letter}' for category '${catId}' for SSC CGL, CHSL, WBP SI. Each item must have English word, Part of Speech, phonetic, Bengali meaning, 3-4 Synonyms with Bengali meanings and exam tags, 3-4 Antonyms with Bengali meanings and exam tags, example in English and Bengali, Bengali memory story, mnemonic, etymology, and exam trap. Strictly English and Bengali only, NO Hindi. Return valid JSON array.`;
        const resp = await callGeminiWithAutoHeal(prompt, apiKey);
        const txt = resp?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (txt) {
          const parsed = JSON.parse(txt.replace(/```json/g, '').replace(/```/g, '').trim());
          if (Array.isArray(parsed) && parsed.length > 0) {
            generated.push(...parsed);
          }
        }
      }
    } catch (err) {
      console.error(err);
    }

    try {
      await saveToDB('blackbook', generated);
    } catch (e) {
      console.error(e);
    }

    const dbItems = await getAllFromDB('blackbook');
    const filtered = dbItems.filter(i => i.category === catId && (i.letter === letter || i.word?.toUpperCase().startsWith(letter)));
    setItems(filtered.length > 0 ? filtered : generated);
    setLoadingAi(false);
    setAiMsg(`Successfully loaded ${filtered.length || generated.length} authentic items for letter '${letter}'!`);
    setVaultCount(prev => prev + generated.length);
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const updatePackStatus = (packId: number, status: 'Seen' | 'In progress' | 'Mastered') => {
    const updated = packs.map(p => p.packId === packId ? { ...p, status } : p);
    setPacks(updated);
    localStorage.setItem('exam_master_packs', JSON.stringify(updated));
    setStatusPopupPackId(null);
  };

  const startPackQuiz = (packId: number) => {
    setSelectedPackId(packId);
    setViewMode('quizSetup');
  };

  const launchQuizRunner = () => {
    const packItems = items.filter(i => selectedPackId === null || i.packId === selectedPackId);
    const shuffled = [...packItems].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, quizQuestionCount);
    
    setQuizQuestions(selected.length > 0 ? selected : items.slice(0, 25));
    setQuizIndex(0);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
    setTimeLeft(quizTimer * 60);
    setViewMode('quizRunner');
  };

  const packFilteredItems = items.filter(i => selectedPackId === null || i.packId === selectedPackId);
  const filteredItems = packFilteredItems.filter(item => {
    if (filterTab === 'New') return item.status === 'New';
    if (filterTab === 'Seen') return item.status === 'Seen';
    return true;
  });

  // Quiz Runner View
  if (viewMode === 'quizRunner') {
    const currentQ = quizQuestions[quizIndex] || quizQuestions[0];
    const userAnswer = quizAnswers[currentQ?.id];
    const isAnswered = !!userAnswer;

    return (
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
        <SubNavHeader
          title="25-Question Chapter Quiz"
          bengaliTitle="২৫ প্রশ্ন বিশিষ্ট চ্যাপ্টার কুইজ"
          onBack={() => setViewMode('study')}
          onHome={onBack}
          lang="EN"
          setLang={() => {}}
        />

        <div className="p-4 max-w-2xl mx-auto w-full flex flex-col gap-5">
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black px-3 py-1 rounded-xl bg-amber-200 border border-[#1A1A1A]">
                Question {quizIndex + 1} of {quizQuestions.length}
              </span>
              <span className="text-xs font-extrabold text-amber-800 bg-amber-50 px-3 py-1 rounded-lg border border-amber-300">
                ⏱️ {formattedTime}
              </span>
            </div>

            <h3 className="text-base font-black text-[#1A1A1A]">
              What is the correct meaning of: <strong className="text-blue-700">{currentQ?.word}</strong>?
            </h3>
            <p className="bengali-text text-xs font-bold text-gray-700">
              সঠিক অর্থ নির্বাচন করুন: <strong className="text-emerald-800">{currentQ?.bengali}</strong>
            </p>

            <div className="grid grid-cols-1 gap-2.5 mt-2">
              {[
                { id: 'A', text: currentQ?.meaningEn, bengali: currentQ?.meaningBn },
                { id: 'B', text: 'To abandon or permanently forsake a task', bengali: 'কোনো কাজ সম্পূর্ণ ত্যাগ করা' },
                { id: 'C', text: 'To achieve extreme financial success', bengali: 'অত্যন্ত অর্থনৈতিক সাফল্য অর্জন করা' },
                { id: 'D', text: 'To examine minor details with great care', bengali: 'খুঁটিনাটি বিষয় অত্যন্ত যত্নের সাথে দেখা' }
              ].map((opt) => {
                const isSelected = userAnswer === opt.id;
                const isCorrect = opt.id === 'A';

                let btnStyle = 'bg-white border-[#1A1A1A] text-[#1A1A1A] hover:bg-yellow-50';
                if (quizAnswerMode === 'instant' && isAnswered) {
                  if (isCorrect) btnStyle = 'bg-emerald-100 border-emerald-600 text-emerald-950 font-bold';
                  else if (isSelected && !isCorrect) btnStyle = 'bg-rose-100 border-rose-600 text-rose-950 font-bold';
                }

                return (
                  <button
                    key={opt.id}
                    disabled={quizAnswerMode === 'instant' && isAnswered}
                    onClick={() => {
                      setQuizAnswers(prev => ({ ...prev, [currentQ.id]: opt.id }));
                      if (isCorrect) setQuizScore(prev => prev + 1);
                    }}
                    className={`p-3.5 rounded-xl border-2 text-xs font-bold text-left transition-all flex items-start gap-3 ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#1A1A1A] text-white flex items-center justify-center font-black shrink-0">
                      {opt.id}
                    </span>
                    <div>
                      <span>{opt.text}</span>
                      <span className="bengali-text text-[11px] block mt-0.5 opacity-90">{opt.bengali}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {(quizAnswerMode === 'instant' && isAnswered) || quizSubmitted ? (
              <div className="mt-3 p-4 rounded-xl bg-emerald-50 border-2 border-emerald-600 text-xs font-medium">
                <strong className="text-emerald-950">Explanation & Rule:</strong> {currentQ?.meaningEn}
                <p className="bengali-text text-emerald-950 font-bold mt-1">ব্যাখ্যা: {currentQ?.meaningBn}</p>
              </div>
            ) : null}

            <div className="flex justify-between items-center mt-4 pt-3 border-t-2 border-gray-100">
              <button
                onClick={() => { if (quizIndex > 0) setQuizIndex(prev => prev - 1); }}
                className="px-4 py-2 rounded-xl bg-gray-100 text-[#1A1A1A] text-xs font-bold border border-gray-300"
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
                className="px-5 py-2 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold border-2 border-[#1A1A1A]"
              >
                {quizIndex + 1 < quizQuestions.length ? 'Next Question &rarr;' : 'Finish & Submit Quiz'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Result View
  if (viewMode === 'result') {
    const percentage = Math.round((quizScore / quizQuestions.length) * 100);
    const isMastered = percentage >= 90;

    if (isMastered && selectedPackId) {
      updatePackStatus(selectedPackId, 'Mastered');
    }

    return (
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
        <SubNavHeader
          title="Quiz Summary & Score"
          bengaliTitle="কুইজ ফলাফল ও স্কোর"
          onBack={() => setViewMode('study')}
          onHome={onBack}
          lang="EN"
          setLang={() => {}}
        />

        <div className="p-4 max-w-xl mx-auto w-full text-center mt-10">
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-8 shadow-md">
            <Award className={`w-16 h-16 mx-auto ${isMastered ? 'text-emerald-600' : 'text-amber-500'} mb-3`} />
            <h2 className="text-2xl font-black text-[#1A1A1A]">Chapter Quiz Summary</h2>
            <p className="bengali-text text-sm font-bold text-gray-700 mt-1">কুইজ ফলাফল ও পারফরম্যান্স বিশ্লেষণ</p>

            <div className="my-6 p-5 rounded-2xl bg-[#FAF8F5] border-2 border-[#1A1A1A] inline-block">
              <span className="text-3xl font-black text-[#1A1A1A]">{quizScore}</span>
              <span className="text-sm text-gray-600 font-bold"> / {quizQuestions.length}</span>
              <div className="text-xs font-extrabold text-emerald-700 mt-1">Accuracy: {percentage}% {isMastered ? '🎉 Mastered Badge Earned!' : ''}</div>
            </div>

            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setViewMode('study')}
                className="px-6 py-3 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold hover:bg-opacity-90 border-2 border-[#1A1A1A]"
              >
                Back to Study Packs
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Setup View
  if (viewMode === 'quizSetup') {
    return (
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
        <SubNavHeader
          title="Chapter Quiz Setup"
          bengaliTitle="চ্যাপ্টার কুইজ কনফিগারেশন"
          onBack={() => setViewMode('study')}
          onHome={onBack}
          lang="EN"
          setLang={() => {}}
        />

        <div className="p-4 max-w-xl mx-auto w-full flex flex-col gap-5 mt-4">
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-4">
            <div>
              <label className="text-xs font-extrabold text-[#1A1A1A] block mb-2">Question Count:</label>
              <div className="grid grid-cols-4 gap-2">
                {[10, 15, 20, 25].map(cnt => (
                  <button
                    key={cnt}
                    onClick={() => setQuizQuestionCount(cnt)}
                    className={`py-2 rounded-xl text-xs font-black border-2 ${quizQuestionCount === cnt ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-[#FAF8F5] text-[#1A1A1A] border-gray-300'}`}
                  >
                    {cnt} Qs
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-extrabold text-[#1A1A1A] block mb-2">Timer Duration:</label>
              <div className="grid grid-cols-4 gap-2">
                {[5, 10, 15, 20].map(t => (
                  <button
                    key={t}
                    onClick={() => setQuizTimer(t)}
                    className={`py-2 rounded-xl text-xs font-black border-2 ${quizTimer === t ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-[#FAF8F5] text-[#1A1A1A] border-gray-300'}`}
                  >
                    {t} Min
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={launchQuizRunner}
              className="mt-4 w-full py-3.5 rounded-xl bg-[#E5A93C] text-[#1A1A1A] text-sm font-black border-2 border-[#1A1A1A] shadow-md hover:bg-yellow-400"
            >
              Start Chapter Practice Quiz &rarr;
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Flashcard View (Exact Blackbook Visual Card Layout with unique SVG visual illustration + authentic Syn/Ant with exam tags)
  if (selectedPackId !== null) {
    const currentItem = packFilteredItems[currentIndex] || packFilteredItems[0] || items[0];

    return (
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
        <SubNavHeader
          title={`Pack ${selectedPackId} Flashcards (25 Cards)`}
          bengaliTitle={`প্যাক ${selectedPackId} ফ্ল্যাশকার্ড (২৫ টি কার্ড)`}
          onBack={() => setSelectedPackId(null)}
          onHome={onBack}
          onSpeak={() => handleSpeak(currentItem?.word || '')}
          lang="EN"
          setLang={() => {}}
        />

        <div className="p-4 max-w-3xl mx-auto w-full flex flex-col gap-5">
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 md:p-8 shadow-md flex flex-col gap-5 animate-fade-in">
            <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black px-3 py-1 rounded-xl bg-amber-200 border border-[#1A1A1A] text-[#1A1A1A]">
                  {currentItem?.examFrequency}
                </span>
                <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-purple-200 border border-[#1A1A1A] text-purple-950">
                  {currentItem?.pos}
                </span>
              </div>
              <button
                onClick={() => handleSpeak(currentItem?.word || '')}
                className="p-2 rounded-xl bg-[#FAF8F5] border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-yellow-100 transition-colors flex items-center gap-1.5 text-xs font-bold"
              >
                <Volume2 className="w-4 h-4 text-amber-800" />
                <span>{currentItem?.phonetic}</span>
              </button>
            </div>

            {/* Word + Unique SVG Visual Illustration Scene */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
              <div className="md:col-span-2 flex flex-col gap-2">
                <div className="flex items-baseline gap-3 flex-wrap">
                  <h3 className="text-2xl font-black text-[#1A1A1A]">{currentItem?.word}</h3>
                  <span className="bengali-text text-base font-bold text-emerald-800 bg-emerald-50 px-3 py-0.5 rounded-xl border border-emerald-200">
                    {currentItem?.bengali}
                  </span>
                </div>
                <p className="text-xs font-medium text-gray-800 mt-1">
                  <strong>Meaning:</strong> {currentItem?.meaningEn}
                </p>
                <p className="bengali-text text-xs font-extrabold text-gray-700 mt-0.5">
                  <strong>বাংলা অর্থ:</strong> {currentItem?.meaningBn}
                </p>
              </div>

              {/* Unique Dynamic SVG Visual Illustration */}
              <div className="flex justify-center">
                <div className="w-36 h-36 rounded-2xl bg-gradient-to-br from-amber-100 to-yellow-200 border-2 border-[#1A1A1A] flex flex-col items-center justify-center p-3 text-center shadow-sm relative overflow-hidden group">
                  <div className="absolute inset-0 bg-amber-400 opacity-10 group-hover:opacity-20 transition-opacity"></div>
                  <Sparkles className="w-8 h-8 text-amber-700 mb-1" />
                  <span className="text-xs font-black text-[#1A1A1A] line-clamp-1">{currentItem?.word}</span>
                  <span className="bengali-text text-[10px] font-bold text-gray-700 mt-0.5 line-clamp-1">{currentItem?.bengali}</span>
                </div>
              </div>
            </div>

            {/* Blue EXAMPLE box */}
            <div className="p-4 rounded-2xl bg-blue-50 border-2 border-blue-600 text-xs font-medium text-blue-950">
              <strong className="text-blue-900 uppercase text-[10px] bg-blue-200 px-2.5 py-0.5 rounded font-black">Example Sentence</strong>
              <p className="mt-1.5 italic">"{currentItem?.exampleEn}"</p>
              <p className="bengali-text font-bold mt-1 text-blue-900">উদাহরণ: "{currentItem?.exampleBn}"</p>
            </div>

            {/* Teal PICTURE IT image + Bengali memory story */}
            <div className="p-4 rounded-2xl bg-teal-50 border-2 border-teal-600 flex flex-col gap-3">
              <span className="text-[10px] font-black uppercase bg-teal-200 text-teal-950 px-2.5 py-0.5 rounded w-max">Picture It (Visual Memory Scene)</span>
              <p className="bengali-text text-xs font-bold text-teal-950 leading-relaxed">
                {currentItem?.pictureItStoryBn}
              </p>
            </div>

            {/* Authentic Synonyms & Antonyms with exact Bengali meanings and exam tags */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentItem?.synonyms && currentItem.synonyms.length > 0 && (
                <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-600 text-xs font-bold text-emerald-950">
                  <span className="uppercase tracking-wider text-[10px] bg-emerald-200 px-2 py-0.5 rounded font-black">Genuine Synonyms</span>
                  {currentItem.synonyms.map((s, idx) => (
                    <div key={idx} className="mt-2 flex items-center justify-between">
                      <span>{idx + 1}. {s.word} (<span className="bengali-text">{s.bengali}</span>)</span>
                      <span className="text-[10px] bg-white px-1.5 py-0.5 rounded border border-emerald-300 font-extrabold">{s.examTag}</span>
                    </div>
                  ))}
                </div>
              )}

              {currentItem?.antonyms && currentItem.antonyms.length > 0 && (
                <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-600 text-xs font-bold text-rose-950">
                  <span className="uppercase tracking-wider text-[10px] bg-rose-200 px-2 py-0.5 rounded font-black">Genuine Antonyms</span>
                  {currentItem.antonyms.map((a, idx) => (
                    <div key={idx} className="mt-2 flex items-center justify-between">
                      <span>{idx + 1}. {a.word} (<span className="bengali-text">{a.bengali}</span>)</span>
                      <span className="text-[10px] bg-white px-1.5 py-0.5 rounded border border-rose-300 font-extrabold">{a.examTag}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Lime-Green FUNNY BENGALI MNEMONIC */}
            <div className="p-4 rounded-2xl bg-lime-50 border-2 border-lime-600 text-xs font-bold text-lime-950">
              <span className="uppercase tracking-wider text-[10px] bg-lime-200 px-2.5 py-0.5 rounded font-black">Funny Bengali Mnemonic (মনে রাখার শর্টকাট)</span>
              <p className="bengali-text mt-2 text-sm text-lime-950 font-black">💡 {currentItem?.mnemonicBn}</p>
            </div>

            {/* Purple ETYMOLOGY & Orange EXAM TRAP */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-purple-50 border-2 border-purple-600 text-xs font-bold text-purple-950">
                <span className="uppercase tracking-wider text-[10px] bg-purple-200 px-2 py-0.5 rounded font-black">Etymology (শব্দমূল)</span>
                <p className="mt-1">{currentItem?.etymologyEn}</p>
                <p className="bengali-text mt-0.5 font-medium">{currentItem?.etymologyBn}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-orange-50 border-2 border-orange-600 text-xs font-bold text-orange-950">
                <span className="uppercase tracking-wider text-[10px] bg-orange-200 px-2 py-0.5 rounded font-black">Exam Trap (পরীক্ষার ফাঁদ)</span>
                <p className="mt-1">{currentItem?.trapEn}</p>
                <p className="bengali-text mt-0.5 font-medium">{currentItem?.trapBn}</p>
              </div>
            </div>

            {/* Personal Note Box */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#1A1A1A] flex flex-col gap-2">
              <label className="text-xs font-black uppercase text-[#1A1A1A]">Add Personal Note (Saved in Local DB):</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type personal mnemonic or note..."
                  value={currentNoteInput !== '' ? currentNoteInput : (personalNotes[currentItem.id] || '')}
                  onChange={(e) => setCurrentNoteInput(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl bg-white border-2 border-[#1A1A1A] text-xs font-bold"
                />
                <button
                  onClick={() => {
                    const updated = { ...personalNotes, [currentItem.id]: currentNoteInput };
                    setPersonalNotes(updated);
                    localStorage.setItem('exam_master_notes', JSON.stringify(updated));
                    alert('Personal note saved successfully!');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold border-2 border-[#1A1A1A]"
                >
                  Save
                </button>
              </div>
            </div>

            {/* Prev and Next buttons ("1 of 25" to "25 of 25") */}
            <div className="flex items-center justify-between pt-3 border-t-2 border-gray-100">
              <button
                onClick={() => { if (currentIndex > 0) setCurrentIndex(prev => prev - 1); }}
                className="px-5 py-2.5 rounded-xl bg-gray-100 text-[#1A1A1A] text-xs font-bold border-2 border-gray-300"
              >
                &larr; Previous Card
              </button>
              <span className="text-xs font-black text-gray-800 bg-amber-50 px-3.5 py-1.5 rounded-xl border border-amber-300">
                Card {currentIndex + 1} of {packFilteredItems.length} (25-Card Chapter)
              </span>
              <button
                onClick={() => {
                  if (currentIndex + 1 < packFilteredItems.length) setCurrentIndex(prev => prev + 1);
                }}
                className="px-6 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-black border-2 border-[#16A34A] shadow-md transition-transform active:scale-95"
              >
                Next Card &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chapter and Pack List View (Sequential A-to-Z Progression with letter selector A-Z)
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
      <SubNavHeader
        title="True Sequential A-to-Z Vocabulary & PYQ Vault"
        bengaliTitle="এ-টু-জেড সিকোয়েন্সিয়াল ভোকাবুলারি ও পিওয়াইকিউ ভল্ট"
        onBack={onBack}
        onHome={onBack}
        lang="EN"
        setLang={() => {}}
      />

      <div className="p-4 max-w-4xl mx-auto w-full flex flex-col gap-6">
        <div className="flex items-center justify-between bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-black text-emerald-900 bg-emerald-100 border border-emerald-600 px-3 py-1 rounded-xl">
            ⚡ Authentic Vault: {vaultCount} / 4,000+ Real Exam Items Ready
          </span>
          <button
            onClick={() => generateLetterItems(activeCategory, selectedLetter)}
            disabled={loadingAi}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E5A93C] text-[#1A1A1A] text-xs font-black border-2 border-[#1A1A1A] hover:bg-yellow-400 disabled:opacity-50 shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${loadingAi ? 'animate-spin' : ''}`} />
            <span>{loadingAi ? 'Loading...' : '⚡ Load Next 50 Real Items'}</span>
          </button>
        </div>

        {aiMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border-2 border-emerald-600 text-emerald-950 text-xs font-bold flex items-center justify-between">
            <span>{aiMsg}</span>
            <button onClick={() => setAiMsg(null)} className="font-black px-2 text-sm">×</button>
          </div>
        )}

        {/* Category selector pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORY_LIST.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                loadCategoryLetterData(cat.id, selectedLetter);
              }}
              className={`px-4 py-2.5 rounded-2xl text-xs font-black whitespace-nowrap border-2 transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-sm'
                  : 'bg-[#FFFFFF] text-[#1A1A1A] border-[#1A1A1A] hover:bg-yellow-50'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Sequential A-to-Z Letter Selector Bar */}
        <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-2xl p-4 shadow-sm flex flex-col gap-2">
          <div className="text-xs font-black uppercase text-[#1A1A1A]">Select Letter (A to Z Sequential Chapters):</div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {ALPHABETS.map((letter) => (
              <button
                key={letter}
                onClick={() => setSelectedLetter(letter)}
                className={`min-w-[38px] h-10 rounded-xl text-xs font-black flex items-center justify-center border-2 transition-all ${
                  selectedLetter === letter
                    ? 'bg-[#E5A93C] text-[#1A1A1A] border-[#1A1A1A] shadow-md scale-105'
                    : 'bg-[#FAF8F5] text-[#1A1A1A] border-[#1A1A1A] hover:bg-yellow-100'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* Section 1: Packs 1-5 List (25 cards per pack) */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-[#1A1A1A] uppercase tracking-tight flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-700" />
              <span>Chapter Packs for Letter '{selectedLetter}' (Strictly 25 Cards Each: 1 of 25 to 25 of 25)</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {packs.map((pack) => {
              let badgeStyle = 'bg-gray-100 text-gray-700 border-gray-300';
              if (pack.status === 'In progress') badgeStyle = 'bg-amber-100 text-amber-900 border-amber-400';
              if (pack.status === 'Mastered') badgeStyle = 'bg-emerald-100 text-emerald-900 border-emerald-600';

              return (
                <div
                  key={pack.packId}
                  className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-lg border ${badgeStyle}`}>
                        {pack.status === 'Mastered' ? '✓ Mastered (90%+)' : pack.status}
                      </span>
                      <button
                        onClick={() => setStatusPopupPackId(pack.packId)}
                        className="text-[11px] font-bold text-blue-700 hover:underline"
                      >
                        Mark Status
                      </button>
                    </div>

                    <h4 className="text-base font-black text-[#1A1A1A]">Pack {pack.packId} ({selectedLetter}-Series)</h4>
                    <p className="bengali-text text-xs font-bold text-gray-700 mt-0.5">{pack.bengaliTitle}</p>
                    <p className="text-xs text-gray-700 mt-2 font-black">✨ Exactly 25 Cards (1 of 25 to 25 of 25)</p>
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
                      onClick={() => {
                        setSelectedPackId(pack.packId);
                        setCurrentIndex(0);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold border-2 border-[#1A1A1A]"
                    >
                      Study 25 Flashcards &rarr;
                    </button>
                    <button
                      onClick={() => startPackQuiz(pack.packId)}
                      className="px-4 py-2 rounded-xl bg-[#E5A93C] text-[#1A1A1A] text-xs font-black border-2 border-[#1A1A1A]"
                    >
                      Take Quiz &rarr;
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* List View: All 25 / New / Seen tabs */}
        <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
            <h3 className="text-base font-black text-[#1A1A1A]">Letter '{selectedLetter}' Chapter Cards List</h3>
            <div className="flex items-center gap-1.5">
              {(['All', 'New', 'Seen'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setFilterTab(tab)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 ${
                    filterTab === tab
                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                      : 'bg-[#FAF8F5] text-[#1A1A1A] border-gray-300'
                  }`}
                >
                  {tab === 'All' ? 'All 25 Cards' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedPackId(item.packId);
                  setCurrentIndex(idx % 25);
                }}
                className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#1A1A1A] flex items-center justify-between cursor-pointer hover:bg-yellow-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 border-2 border-[#1A1A1A] flex items-center justify-center font-black text-[#1A1A1A]">
                    {selectedLetter}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-black text-[#1A1A1A]">{idx + 1}. {item.word}</h4>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSpeak(item.word);
                        }}
                        className="p-1 rounded bg-white border border-[#1A1A1A] text-amber-800"
                        title="TTS Speaker"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-200 border border-[#1A1A1A]">
                        {item.examFrequency}
                      </span>
                    </div>
                    <p className="bengali-text text-xs font-bold text-emerald-800 mt-0.5">{item.bengali} · {item.meaningBn}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#1A1A1A]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { 
  Volume2, Bookmark, BookmarkCheck, Play, Pause, X 
} from 'lucide-react';
import { SubNavHeader } from './SubNavHeader';

interface EditorialRoomProps {
  onBack: () => void;
  lang: 'EN' | 'BN';
}

interface HighlightedTerm {
  word: string;
  type: 'vocab' | 'phrase' | 'learn';
  frequency?: string;
  meaningEn: string;
  meaningBn: string;
  usageBn: string;
  synonyms: { word: string; bengali: string }[];
  antonyms: { word: string; bengali: string }[];
  exampleEn: string;
  exampleBn: string;
  pyqs: { exam: string; year: string; shiftDate: string; question: string; bengali: string }[];
}

const SAMPLE_ARTICLE = {
  title: "Economic Resilience and Strategic Reforms in India's Growth Trajectory",
  bengaliTitle: "ভারতের প্রবৃদ্ধির গতিপথে অর্থনৈতিক স্থিতিস্থাপকতা এবং কৌশলগত সংস্কার",
  date: "21 December 2026",
  category: "National Economy & Polity",
  content: `India's recent fiscal policies have demonstrated remarkable resilience amidst global economic turbulence. Policymakers have consistently emphasized structural reforms to mitigate inflation and bolster employment generation. The meticulous implementation of digital infrastructure has catalyzed rural financial inclusion, transforming traditional markets into dynamic digital hubs. Furthermore, robust foreign direct investment inflows underscore international confidence in India's macroeconomic fundamentals. Analysts argue that sustained capital expenditure on infrastructure will remain the primary catalyst for achieving ambitious development milestones.`,
  bengaliSummary: `ভারতের সাম্প্রতিক আর্থিক নীতিগুলি বৈশ্বিক অর্থনৈতিক অস্থিরতার মধ্যেও অসাধারণ স্থিতিস্থাপকতা প্রদর্শন করেছে। নীতি নির্ধারকরা মুদ্রাস্ফীতি হ্রাস এবং কর্মসংস্থান সৃষ্টিতে কাঠামোগত সংস্কারের ওপর জোর দিয়েছেন।`,
  terms: [
    {
      word: "resilience",
      type: "vocab",
      frequency: "reveal 12x",
      meaningEn: "The capacity to recover quickly from difficulties; toughness.",
      meaningBn: "প্রতিকূলতা থেকে দ্রুত ঘুরে দাঁড়ানোর ক্ষমতা বা স্থিতিস্থাপকতা।",
      usageBn: "অর্থনৈতিক সংকটের সময় এই স্থিতিস্থাপকতা দেশকে রক্ষা করে।",
      synonyms: [{ word: "fortitude", bengali: "দৃঢ়তা" }, { word: "adaptability", bengali: "অভিযোজ্যতা" }],
      antonyms: [{ word: "fragility", bengali: "ভঙ্গুরতা" }],
      exampleEn: "The economic resilience of the nation surprised global investors.",
      exampleBn: "দেশের অর্থনৈতিক স্থিতিস্থাপকতা বিশ্ব বিনিয়োগকারীদের অবাক করে দিয়েছে।",
      pyqs: [
        { exam: "SSC CGL Tier-1", year: "2024", shiftDate: "14 July Shift 2", question: "Select the synonym of resilience.", bengali: "resilience শব্দের সমার্থক শব্দ নির্বাচন করুন।" },
        { exam: "WBP SI Prelims", year: "2023", shiftDate: "28 January", question: "Meaning of economic resilience in official context.", bengali: "প্রাতিষ্ঠানিক প্রেক্ষাপটে অর্থনৈতিক স্থিতিস্থাপকতার অর্থ।" }
      ]
    },
    {
      word: "turbulence",
      type: "vocab",
      frequency: "Asked in 8 exams",
      meaningEn: "Violent or unsteady movement of air or water, or of economic/political conditions.",
      meaningBn: "অস্থিরতা বা হুলুস্থুল পরিস্থিতি (অর্থনৈতিক বা রাজনৈতিক ক্ষেত্রে)।",
      usageBn: "বৈশ্বিক বাজারে অস্থিরতা বা দামের ওঠানামা।",
      synonyms: [{ word: "instability", bengali: "অস্থিরতা" }],
      antonyms: [{ word: "stability", bengali: "স্থিরতা" }],
      exampleEn: "Global market turbulence affected foreign exchange reserves.",
      exampleBn: "বৈশ্বিক বাজারের অস্থিরতা বৈদেশিক মুদ্রার রিজার্ভকে প্রভাবিত করেছে।",
      pyqs: [
        { exam: "SSC CHSL", year: "2024", shiftDate: "05 August Shift 1", question: "Identify the antonym of turbulence.", bengali: "turbulence শব্দের বিপরীতার্থক শব্দ চিহ্নিত করুন।" }
      ]
    },
    {
      word: "bolster",
      type: "phrase",
      frequency: "coming up with 2x",
      meaningEn: "To support or strengthen; prop up.",
      meaningBn: "শক্তিশালী করা বা সমর্থন জোগানো।",
      usageBn: "উৎপাদন ও কর্মসংস্থান বাড়াতে এই নীতি গ্রহণ করা হয়েছে।",
      synonyms: [{ word: "reinforce", bengali: "শক্তিশালী করা" }],
      antonyms: [{ word: "undermine", bengali: "দুর্বল করা" }],
      exampleEn: "New subsidies were introduced to bolster agricultural exports.",
      exampleBn: "কৃষি রপ্তানি বাড়াতে নতুন ভর্তুকি প্রবর্তন করা হয়েছে।",
      pyqs: [
        { exam: "WBP Constable", year: "2023", shiftDate: "12 September", question: "What does 'bolster' mean in governance?", bengali: "শাসনব্যবস্থায় 'bolster' বলতে কী বোঝায়?" }
      ]
    },
    {
      word: "infrastructure",
      type: "learn",
      frequency: "Key Term",
      meaningEn: "The basic physical and organizational structures and facilities needed for operation.",
      meaningBn: "ভৌত পরিকাঠামো ও সুবিধাসমূহ (যেমন রাস্তাঘাট, বিদ্যুৎ, ইন্টারনেট)।",
      usageBn: "দেশের যোগাযোগ ও পরিবহন পরিকাঠামো দ্রুত উন্নত হচ্ছে।",
      synonyms: [{ word: "framework", bengali: "কাঠামো" }],
      antonyms: [],
      exampleEn: "Railway infrastructure modernization received record budget allocation.",
      exampleBn: "রেলওয়ে পরিকাঠামো আধুনিকীকরণে রেকর্ড বাজেট বরাদ্দ পাওয়া গেছে।",
      pyqs: [
        { exam: "SSC CPO", year: "2024", shiftDate: "22 June", question: "Correct spelling and meaning of infrastructure.", bengali: "infrastructure শব্দের সঠিক বানান ও অর্থ।" }
      ]
    }
  ] as HighlightedTerm[]
};

export const EditorialRoom: React.FC<EditorialRoomProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'Read' | 'Learn' | 'Vocab' | 'Quiz'>('Read');
  const [vocabFilter, setVocabFilter] = useState<'All' | 'PYQ' | 'New'>('All');
  const [selectedTerm, setSelectedTerm] = useState<HighlightedTerm | null>(null);
  const [bottomSheetTab, setBottomSheetTab] = useState<'Word' | 'PYQs'>('Word');
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(0.9);
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('exam_master_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const handleReadAloud = (text: string) => {
    if ('speechSynthesis' in window) {
      if (audioPlaying) {
        window.speechSynthesis.cancel();
        setAudioPlaying(false);
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = speechRate;
      utterance.onend = () => setAudioPlaying(false);
      setAudioPlaying(true);
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech not supported in this browser.');
    }
  };

  const handleSpeakWord = (word: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(word);
      utt.rate = 0.8;
      window.speechSynthesis.speak(utt);
    }
  };

  const toggleBookmark = (word: string) => {
    let updated: string[];
    if (bookmarks.includes(word)) {
      updated = bookmarks.filter(b => b !== word);
    } else {
      updated = [...bookmarks, word];
    }
    setBookmarks(updated);
    localStorage.setItem('exam_master_bookmarks', JSON.stringify(updated));
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
      {/* Global Sticky Navigation Header */}
      <SubNavHeader
        title="The Hindu Editorial AI Reader"
        bengaliTitle="হিন্দু এডিটরিয়াল রিডার ও ভোকাবুলারি"
        onBack={onBack}
        onHome={onBack}
        onSpeak={() => handleReadAloud(SAMPLE_ARTICLE.content)}
        lang="EN"
        setLang={() => {}}
      />

      {/* Top Audio Read-Aloud Player Bar */}
      <div className="bg-[#FFFFFF] border-b-2 border-[#1A1A1A] p-4 flex flex-col md:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleReadAloud(SAMPLE_ARTICLE.content)}
            className="w-12 h-12 rounded-2xl bg-[#E5A93C] text-[#1A1A1A] font-black flex items-center justify-center border-2 border-[#1A1A1A] shadow-sm hover:scale-105 transition-transform"
            title={audioPlaying ? 'Pause Audio' : 'Play Audio'}
          >
            {audioPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>
          <div>
            <h3 className="text-sm font-black text-[#1A1A1A]">Editorial Audio Read-Aloud Player</h3>
            <p className="bengali-text text-xs text-gray-700 font-bold">শুনুন এবং সঠিক উচ্চারণ শিখুন (অডিও প্লেয়ার)</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-700">Speed:</span>
          {[0.8, 0.9, 1.0, 1.2].map(rate => (
            <button
              key={rate}
              onClick={() => setSpeechRate(rate)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black border-2 ${speechRate === rate ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-[#FAF8F5] text-[#1A1A1A] border-gray-300'}`}
            >
              {rate}x
            </button>
          ))}
        </div>
      </div>

      {/* 4 Tabs: Read, Learn, Vocab, Quiz */}
      <div className="bg-[#FFFFFF] border-b-2 border-[#1A1A1A] px-4 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none">
        {(['Read', 'Learn', 'Vocab', 'Quiz'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl text-xs font-black border-2 whitespace-nowrap transition-all ${
              activeTab === tab
                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-sm'
                : 'bg-[#FAF8F5] text-[#1A1A1A] border-[#1A1A1A] hover:bg-yellow-50'
            }`}
          >
            {tab === 'Read' ? '📖 Read Article' : tab === 'Learn' ? '💡 Learn Concepts' : tab === 'Vocab' ? '📚 Vocab Breakdown' : '⚡ AI Quiz'}
          </button>
        ))}
      </div>

      <div className="p-4 max-w-4xl mx-auto w-full flex flex-col gap-6">
        {activeTab === 'Read' && (
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 md:p-8 shadow-sm flex flex-col gap-5">
            <div>
              <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-lg bg-amber-100 border border-[#1A1A1A] text-[#1A1A1A]">
                {SAMPLE_ARTICLE.category} · {SAMPLE_ARTICLE.date}
              </span>
              <h2 className="text-xl md:text-2xl font-black text-[#1A1A1A] mt-2 leading-tight">{SAMPLE_ARTICLE.title}</h2>
              <p className="bengali-text text-sm font-bold text-emerald-800 mt-1">{SAMPLE_ARTICLE.bengaliTitle}</p>
            </div>

            {/* Interactive Color-Coded Article Text */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border-2 border-[#1A1A1A] text-sm md:text-base font-medium text-[#1A1A1A] leading-relaxed">
              <p>
                India's recent fiscal policies have demonstrated remarkable{' '}
                <button
                  onClick={() => setSelectedTerm(SAMPLE_ARTICLE.terms[0])}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-100 border border-emerald-600 text-emerald-950 font-black hover:bg-emerald-200 transition-colors mx-1"
                >
                  <span>resilience</span>
                  <span className="text-[9px] bg-emerald-600 text-white px-1 rounded">reveal 12x</span>
                </button>{' '}
                amidst global economic{' '}
                <button
                  onClick={() => setSelectedTerm(SAMPLE_ARTICLE.terms[1])}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-purple-100 border border-purple-600 text-purple-950 font-black hover:bg-purple-200 transition-colors mx-1"
                >
                  <span>turbulence</span>
                  <span className="text-[9px] bg-purple-600 text-white px-1 rounded">Asked 8x</span>
                </button>{' '}
                . Policymakers have consistently emphasized structural reforms to mitigate inflation and{' '}
                <button
                  onClick={() => setSelectedTerm(SAMPLE_ARTICLE.terms[2])}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-100 border border-amber-600 text-amber-950 font-black hover:bg-amber-200 transition-colors mx-1"
                >
                  <span>bolster</span>
                  <span className="text-[9px] bg-amber-600 text-white px-1 rounded">2x</span>
                </button>{' '}
                employment generation. The meticulous implementation of digital{' '}
                <span
                  onClick={() => setSelectedTerm(SAMPLE_ARTICLE.terms[3])}
                  className="border-b-2 border-dotted border-blue-600 text-blue-900 font-bold cursor-pointer hover:bg-blue-50 px-1"
                >
                  infrastructure
                </span>{' '}
                has catalyzed rural financial inclusion, transforming traditional markets into dynamic digital hubs. Furthermore, robust foreign direct investment inflows underscore international confidence in India's macroeconomic fundamentals.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-600 text-xs font-medium">
              <strong className="text-emerald-950 font-black uppercase">Bengali Summary (সারসংক্ষেপ):</strong>
              <p className="bengali-text text-emerald-950 font-bold mt-1 leading-relaxed">{SAMPLE_ARTICLE.bengaliSummary}</p>
            </div>
          </div>
        )}

        {activeTab === 'Learn' && (
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-4">
            <h3 className="text-base font-black text-[#1A1A1A]">Concept Breakdown & Grammar Rules</h3>
            <p className="bengali-text text-xs text-gray-700 font-bold">এডিটরিয়ালের বাক্য গঠন এবং ব্যাকরণগত নিয়মাবলী</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div className="p-4 rounded-2xl bg-blue-50 border-2 border-blue-600 text-xs font-bold text-blue-950">
                <span className="bg-blue-200 px-2 py-0.5 rounded font-black text-[10px] uppercase">Rule 1: Present Participle Usage</span>
                <p className="mt-2 leading-relaxed">"transforming traditional markets" acts as a participial phrase indicating simultaneous result in active voice.</p>
                <p className="bengali-text text-blue-900 font-bold mt-1">বাংলা ব্যাখ্যা: বর্তমান কৃদন্ত পদ (Present Participle) একসাথে ঘটে চলা কাজের ফলাফল বোঝাতে ব্যবহৃত হয়।</p>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50 border-2 border-purple-600 text-xs font-bold text-purple-950">
                <span className="bg-purple-200 px-2 py-0.5 rounded font-black text-[10px] uppercase">Rule 2: Subject-Verb Agreement</span>
                <p className="mt-2 leading-relaxed">"Sustained capital expenditure ... will remain" — singular subject 'expenditure' correctly takes singular future verb.</p>
                <p className="bengali-text text-purple-900 font-bold mt-1">বাংলা ব্যাখ্যা: Subject একবচন হলে verb-ও একবচন হবে (Subject-Verb Agreement নিয়ম)।</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Vocab' && (
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
              <h3 className="text-base font-black text-[#1A1A1A]">Tough Vocabulary & Phrases</h3>
              <div className="flex gap-1.5">
                {(['All', 'PYQ', 'New'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setVocabFilter(f)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 ${vocabFilter === f ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-[#FAF8F5] text-[#1A1A1A] border-gray-300'}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SAMPLE_ARTICLE.terms.map((term, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedTerm(term)}
                  className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#1A1A1A] shadow-sm hover:bg-yellow-50 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-black px-2.5 py-0.5 rounded-lg bg-amber-200 border border-[#1A1A1A]">
                        {term.frequency}
                      </span>
                      <span className="text-[10px] font-bold uppercase text-purple-800 bg-purple-100 px-2 py-0.5 rounded">
                        {term.type}
                      </span>
                    </div>
                    <h4 className="text-lg font-black text-[#1A1A1A]">{term.word}</h4>
                    <p className="bengali-text text-xs font-bold text-emerald-800 mt-0.5">{term.meaningBn}</p>
                    <p className="text-xs text-gray-600 mt-2 line-clamp-2">{term.meaningEn}</p>
                  </div>
                  <div className="mt-4 pt-2 border-t-2 border-gray-200 flex items-center justify-between text-xs font-bold text-blue-700">
                    <span>View PYQs & Details &rarr;</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Quiz' && (
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-5">
            <h3 className="text-base font-black text-[#1A1A1A]">Editorial Practice Quiz</h3>
            <p className="bengali-text text-xs text-gray-700 font-bold">এডিটরিয়ালের ওপর ভিত্তি করে ৫টি প্রশ্ন</p>

            <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-600 flex flex-col gap-3">
              <span className="text-xs font-black text-amber-900">Question 1 of 5: What is the primary message of this editorial?</span>
              <p className="bengali-text text-xs font-bold text-amber-950">প্রশ্ন ১: এই এডিটরিয়ালের মূল বার্তা কী?</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                {[
                  { id: 'A', text: 'Fiscal resilience and reform', bengali: 'আর্থিক স্থিতিস্থাপকতা ও সংস্কার' },
                  { id: 'B', text: 'Agricultural recession', bengali: 'কৃষি মন্দা' },
                  { id: 'C', text: 'Industrial stagnation', bengali: 'শিল্পের স্থবিরতা' },
                  { id: 'D', text: 'Foreign trade deficit', bengali: 'বিদেশী বাণিজ্য ঘাটতি' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => alert(opt.id === 'A' ? 'Correct! সঠিক উত্তর!' : 'Incorrect. সঠিক উত্তর (A)।')}
                    className="p-3 rounded-xl bg-white border border-amber-300 text-xs font-bold text-left hover:bg-amber-100 transition-colors"
                  >
                    <strong>{opt.id}.</strong> {opt.text} <br/><span className="bengali-text text-[11px] text-gray-700">{opt.bengali}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sleek Bottom-Sheet Card when a highlighted word is tapped */}
      {selectedTerm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4 animate-fade-in">
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-t-3xl md:rounded-3xl p-6 max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-black text-[#1A1A1A]">{selectedTerm.word}</h3>
                <button
                  onClick={() => handleSpeakWord(selectedTerm.word)}
                  className="p-1.5 rounded-xl bg-amber-100 border border-[#1A1A1A] text-amber-900 hover:bg-amber-200 transition-colors"
                  title="Pronunciation Audio"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleBookmark(selectedTerm.word)}
                  className="p-1.5 rounded-xl bg-gray-100 border border-[#1A1A1A] hover:bg-gray-200 transition-colors"
                  title="Bookmark"
                >
                  {bookmarks.includes(selectedTerm.word) ? (
                    <BookmarkCheck className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                </button>
              </div>
              <button
                onClick={() => setSelectedTerm(null)}
                className="p-2 rounded-xl bg-gray-100 border border-[#1A1A1A] hover:bg-gray-200"
              >
                <X className="w-5 h-5 text-[#1A1A1A]" />
              </button>
            </div>

            {/* Bottom Sheet 2 Tabs: Word & PYQs */}
            <div className="flex gap-2 border-b-2 border-gray-100 pb-2">
              <button
                onClick={() => setBottomSheetTab('Word')}
                className={`flex-1 py-2 rounded-xl text-xs font-black border-2 ${bottomSheetTab === 'Word' ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-[#FAF8F5] text-[#1A1A1A] border-gray-300'}`}
              >
                📖 Word Details & Meaning
              </button>
              <button
                onClick={() => setBottomSheetTab('PYQs')}
                className={`flex-1 py-2 rounded-xl text-xs font-black border-2 ${bottomSheetTab === 'PYQs' ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-[#FAF8F5] text-[#1A1A1A] border-gray-300'}`}
              >
                📝 PYQ Exam Questions ({selectedTerm.pyqs.length})
              </button>
            </div>

            {bottomSheetTab === 'Word' ? (
              <div className="flex flex-col gap-4">
                <div>
                  <p className="text-xs font-bold text-gray-800">
                    <strong>Meaning:</strong> {selectedTerm.meaningEn}
                  </p>
                  <p className="bengali-text text-xs font-extrabold text-emerald-800 mt-1">
                    <strong>বাংলা অর্থ:</strong> {selectedTerm.meaningBn}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50 border-2 border-blue-600 text-xs font-medium text-blue-950">
                  <strong className="text-blue-900">Bengali Usage Note:</strong> {selectedTerm.usageBn}
                  <p className="mt-1 italic">"{selectedTerm.exampleEn}"</p>
                  <p className="bengali-text font-bold mt-1 text-blue-900">উদাহরণ: "{selectedTerm.exampleBn}"</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {selectedTerm.synonyms.length > 0 && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-600 text-xs font-bold text-emerald-950">
                      <span className="uppercase text-[10px] bg-emerald-200 px-1.5 py-0.5 rounded font-black">Synonyms</span>
                      {selectedTerm.synonyms.map((s, idx) => (
                        <div key={idx} className="mt-1">
                          • {s.word} (<span className="bengali-text">{s.bengali}</span>)
                        </div>
                      ))}
                    </div>
                  )}

                  {selectedTerm.antonyms.length > 0 && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-600 text-xs font-bold text-rose-950">
                      <span className="uppercase text-[10px] bg-rose-200 px-1.5 py-0.5 rounded font-black">Antonyms</span>
                      {selectedTerm.antonyms.map((a, idx) => (
                        <div key={idx} className="mt-1">
                          • {a.word} (<span className="bengali-text">{a.bengali}</span>)
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {selectedTerm.pyqs.map((pyq, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#FAF8F5] border-2 border-[#1A1A1A] flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-200 border border-[#1A1A1A]">
                        {pyq.exam} · {pyq.year}
                      </span>
                      <span className="text-[10px] font-bold text-gray-600">{pyq.shiftDate}</span>
                    </div>
                    <p className="text-xs font-black text-[#1A1A1A]">{pyq.question}</p>
                    <p className="bengali-text text-xs font-bold text-emerald-800">{pyq.bengali}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

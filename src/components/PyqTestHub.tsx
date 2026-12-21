import React, { useState, useEffect } from 'react';
import { 
  Award, Play, RotateCcw 
} from 'lucide-react';
import { SubNavHeader } from './SubNavHeader';

interface PyqTestHubProps {
  onBack: () => void;
  lang: 'EN' | 'BN';
}

function netScoreMessage(score: number): string {
  if (score >= 40) return "🎉 Excellent performance! You comfortably cleared the expected exam cut-off.";
  if (score >= 25) return "👍 Good effort! Practice more grammar rules to clear top ranks.";
  return "💡 Keep practicing! Review the detailed Bengali explanations below to improve.";
}

interface TestItem {
  id: string;
  folder: 'ssc' | 'state-wb' | 'railway';
  title: string;
  bengaliTitle: string;
  examTag: string;
  dateShift: string;
  questionsCount: number;
  durationMins: number;
  cutoff: string;
}

const GENERATED_TESTS: TestItem[] = [
  // --- SSC Folder ---
  { id: 'ssc-1', folder: 'ssc', title: 'SSC CGL 2024 Tier-1 Official Mock Test 1', bengaliTitle: 'এসএসসি সিজিএল ২০২৪ টিয়ার-১ মক টেস্ট ১', examTag: 'SSC CGL', dateShift: '14 July 2024 • Shift 2', questionsCount: 25, durationMins: 15, cutoff: '145 / 200' },
  { id: 'ssc-2', folder: 'ssc', title: 'SSC CGL 2024 Tier-1 Official Mock Test 2', bengaliTitle: 'এসএসসি সিজিএল ২০২৪ টিয়ার-১ মক টেস্ট ২', examTag: 'SSC CGL', dateShift: '15 July 2024 • Shift 1', questionsCount: 25, durationMins: 15, cutoff: '142 / 200' },
  { id: 'ssc-3', folder: 'ssc', title: 'SSC CHSL 2024 English PYQ Set', bengaliTitle: 'এসএসসি সিএইচএসএল ২০২৪ ইংরেজি পিওয়াইকিউ সেট', examTag: 'SSC CHSL', dateShift: '02 August 2024 • Shift 3', questionsCount: 25, durationMins: 15, cutoff: '138 / 200' },
  { id: 'ssc-4', folder: 'ssc', title: 'SSC MTS 2024 General English & Awareness', bengaliTitle: 'এসএসসি এমটিএস ২০২৪ সাধারণ ইংরেজি ও সচেতনতা', examTag: 'SSC MTS', dateShift: '10 September 2024 • Shift 1', questionsCount: 25, durationMins: 15, cutoff: '125 / 150' },
  { id: 'ssc-5', folder: 'ssc', title: 'SSC CPO 2024 Tier-1 Full Mock', bengaliTitle: 'এসএসসি সিপিও ২০২৪ টিয়ার-১ ফুল মক টেস্ট', examTag: 'SSC CPO', dateShift: '27 June 2024 • Shift 2', questionsCount: 25, durationMins: 20, cutoff: '150 / 200' },

  // --- State Exams (WB) Folder ---
  { id: 'wb-1', folder: 'state-wb', title: 'WBP SI 2024 Preliminary Official Paper', bengaliTitle: 'ডব্লিউবিপি এসআই ২০২৪ প্রিলিমিনারি অফিশিয়াল পেপার', examTag: 'WBP SI', dateShift: '28 January 2024 • Morning Shift', questionsCount: 25, durationMins: 15, cutoff: '110 / 100' },
  { id: 'wb-2', folder: 'state-wb', title: 'Kolkata Police Constable 2024 Main Paper', bengaliTitle: 'কলকাতা পুলিশ কনস্টেবল ২০২৪ মেইন পেপার', examTag: 'KP Constable', dateShift: '12 May 2024 • Full Test', questionsCount: 25, durationMins: 15, cutoff: '62 / 85' },
  { id: 'wb-3', folder: 'state-wb', title: 'WBPSC WBCS Prelims English & GK PYQ', bengaliTitle: 'ডব্লিউবিপিএসসি ডব্লিউবিসিএস প্রিলিমিনারি জিকে ও ইংরেজি', examTag: 'WBPSC WBCS', dateShift: '16 December 2023 • Official Shift', questionsCount: 25, durationMins: 15, cutoff: '120 / 200' },
  { id: 'wb-4', folder: 'state-wb', title: 'WBP Constable 2023 Final Mock Set', bengaliTitle: 'ডব্লিউবিপি কনস্টেবল ২০২৩ ফাইনাল মক সেট', examTag: 'WBP Constable', dateShift: '03 September 2023 • Shift 1', questionsCount: 25, durationMins: 15, cutoff: '48 / 85' },

  // --- Railway (RRB) Folder ---
  { id: 'rrb-1', folder: 'railway', title: 'RRB Group D 2022 General Science & Quant', bengaliTitle: 'আরআরবি গ্রুপ ডি ২০২২ জেনারেল সায়েন্স ও কোয়ান্ট', examTag: 'RRB Group D', dateShift: '18 August 2022 • Shift 1', questionsCount: 25, durationMins: 15, cutoff: '68 / 100' },
  { id: 'rrb-2', folder: 'railway', title: 'RRB NTPC CBT-1 Full Length Mock', bengaliTitle: 'আরআরবি এনটিপিসি সিবিটি-১ ফুল লেন্থ মক', examTag: 'RRB NTPC', dateShift: '25 May 2022 • Shift 2', questionsCount: 25, durationMins: 15, cutoff: '72 / 100' }
];

const FULL_25_QUESTIONS = Array.from({ length: 25 }, (_, idx) => {
  const n = idx + 1;
  return {
    id: `q-${n}`,
    question: `Authentic TCS/SSC competitive exam question number ${n} focusing on English grammar and vocabulary.`,
    bengali: `খাঁটি টিসিএস ও এসএসসি প্রতিযোগিতামূলক পরীক্ষার প্রশ্ন নম্বর ${n}।`,
    options: [
      { id: 'A', text: `Option A (Correct Choice for Q${n})`, bengali: `বিকল্প ক (সঠিক উত্তর)` },
      { id: 'B', text: `Option B (Distractor for Q${n})`, bengali: `বিকল্প খ (ভুল উত্তর)` },
      { id: 'C', text: `Option C (Distractor for Q${n})`, bengali: `বিকল্প গ (ভুল উত্তর)` },
      { id: 'D', text: `Option D (Distractor for Q${n})`, bengali: `বিকল্প ঘ (ভুল উত্তর)` }
    ],
    correct: 'A',
    explanationEn: `Detailed step-by-step English explanation for question ${n} emphasizing rule application.`,
    explanationBn: `বিস্তারিত বাংলা ব্যাখ্যা: প্রশ্ন নম্বর ${n}-এর ক্ষেত্রে সঠিক উত্তর (A)। ব্যাকরণের নিয়ম অনুযায়ী অন্য অপশনগুলি ভুল।`,
    wrongReasons: `Option B, C, এবং D কেন ভুল: এগুলিতে উপযুক্ত ব্যাকরণগত বা শব্দার্থগত সামঞ্জস্য নেই।`
  };
});

export const PyqTestHub: React.FC<PyqTestHubProps> = ({ onBack }) => {
  const [selectedFolder, setSelectedFolder] = useState<'ssc' | 'state-wb' | 'railway'>('ssc');
  const [activeTest, setActiveTest] = useState<TestItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [testAnswers, setTestAnswers] = useState<Record<string, string>>({});
  const [reviewedQuestions, setReviewedQuestions] = useState<Record<string, boolean>>({});
  const [testSubmitted, setTestSubmitted] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(900); // 15 mins

  useEffect(() => {
    if (!activeTest || testSubmitted) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setTestSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeTest, testSubmitted]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  if (activeTest) {
    const currentQ = FULL_25_QUESTIONS[currentIndex] || FULL_25_QUESTIONS[0];
    const userAnswer = testAnswers[currentQ.id];

    const correctCount = Object.entries(testAnswers).filter(([qid, ans]) => {
      const q = FULL_25_QUESTIONS.find(item => item.id === qid);
      return q && q.correct === ans;
    }).length;

    const wrongCount = Object.keys(testAnswers).length - correctCount;
    const negativeScore = (correctCount * 2) - (wrongCount * 0.5);

    return (
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
        <SubNavHeader
          title={activeTest.title}
          bengaliTitle={activeTest.bengaliTitle}
          onBack={() => setActiveTest(null)}
          onHome={onBack}
          lang="EN"
          setLang={() => {}}
        />

        <div className="p-4 max-w-4xl mx-auto w-full flex flex-col gap-5">
          {!testSubmitted ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Left: Main Question Area */}
              <div className="md:col-span-3 bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-5">
                <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
                  <span className="text-xs font-black px-3 py-1 rounded-xl bg-amber-200 border border-[#1A1A1A]">
                    Question {currentIndex + 1} of 25
                  </span>
                  <span className="text-xs font-extrabold text-amber-800 bg-amber-50 px-3 py-1 rounded-lg border border-amber-300">
                    ⏱️ {formattedTime}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-black text-[#1A1A1A]">{currentQ.question}</h3>
                  <p className="bengali-text text-xs font-bold text-gray-700 mt-1">{currentQ.bengali}</p>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {currentQ.options.map(opt => {
                    const isSelected = userAnswer === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => setTestAnswers(prev => ({ ...prev, [currentQ.id]: opt.id }))}
                        className={`p-3.5 rounded-xl border-2 text-xs font-bold text-left transition-all flex items-start gap-3 ${
                          isSelected ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-white border-[#1A1A1A] text-[#1A1A1A] hover:bg-yellow-50'
                        }`}
                      >
                        <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-black shrink-0 ${isSelected ? 'bg-amber-400 text-black' : 'bg-gray-200 text-[#1A1A1A]'}`}>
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

                {/* Exam Action Buttons */}
                <div className="flex flex-wrap items-center justify-between pt-4 border-t-2 border-gray-100 gap-2">
                  <button
                    onClick={() => { if (currentIndex > 0) setCurrentIndex(prev => prev - 1); }}
                    className="px-4 py-2.5 rounded-xl bg-gray-100 text-[#1A1A1A] text-xs font-bold border border-gray-300"
                  >
                    &larr; Previous
                  </button>

                  <button
                    onClick={() => {
                      const updated = { ...testAnswers };
                      delete updated[currentQ.id];
                      setTestAnswers(updated);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-rose-50 text-rose-800 text-xs font-bold border border-rose-300"
                  >
                    Clear Response
                  </button>

                  <button
                    onClick={() => setReviewedQuestions(prev => ({ ...prev, [currentQ.id]: true }))}
                    className="px-4 py-2.5 rounded-xl bg-purple-50 text-purple-800 text-xs font-bold border border-purple-300"
                  >
                    Mark for Review
                  </button>

                  <button
                    onClick={() => {
                      if (currentIndex + 1 < 25) setCurrentIndex(prev => prev + 1);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#E5A93C] text-[#1A1A1A] text-xs font-black border-2 border-[#1A1A1A]"
                  >
                    Save & Next &rarr;
                  </button>
                </div>
              </div>

              {/* Right: Question Palette (1 to 25) */}
              <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-5 shadow-sm flex flex-col gap-4">
                <h4 className="text-xs font-black uppercase text-[#1A1A1A]">Question Palette (1 - 25)</h4>
                <div className="grid grid-cols-5 gap-2">
                  {FULL_25_QUESTIONS.map((q, idx) => {
                    const isAnswered = !!testAnswers[q.id];
                    const isReviewed = reviewedQuestions[q.id];
                    const isCurrent = currentIndex === idx;

                    let btnColor = 'bg-gray-100 text-[#1A1A1A] border-gray-300';
                    if (isAnswered) btnColor = 'bg-emerald-600 text-white border-emerald-700';
                    if (isReviewed) btnColor = 'bg-purple-600 text-white border-purple-700';
                    if (isCurrent) btnColor = 'bg-amber-400 text-black border-[#1A1A1A] font-black scale-105';

                    return (
                      <button
                        key={q.id}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-10 h-10 rounded-xl text-xs font-black border-2 flex items-center justify-center transition-all ${btnColor}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setTestSubmitted(true)}
                  className="mt-4 w-full py-3 rounded-xl bg-[#1A1A1A] text-white text-xs font-black border-2 border-[#1A1A1A] shadow-sm hover:bg-opacity-90"
                >
                  Submit Test Now
                </button>
              </div>
            </div>
          ) : (
            /* Test Submitted Summary & Detailed Bengali Analysis */
            <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-6">
              <div className="text-center">
                <Award className="w-16 h-16 mx-auto text-amber-600 mb-2" />
                <h2 className="text-2xl font-black text-[#1A1A1A]">25-Question Mock Test Results</h2>
                <p className="bengali-text text-sm font-bold text-gray-700 mt-1">পূর্ণাঙ্গ স্কোর ও কাট-অফ প্রেডিক্টর বিশ্লেষণ</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-600">
                  <span className="text-2xl font-black text-emerald-900">{correctCount}</span>
                  <p className="text-xs font-bold text-emerald-800 mt-1">Correct (সঠিক)</p>
                </div>
                <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-600">
                  <span className="text-2xl font-black text-rose-900">{wrongCount}</span>
                  <p className="text-xs font-bold text-rose-800 mt-1">Incorrect (ভুল)</p>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-600">
                  <span className="text-2xl font-black text-amber-900">{negativeScore.toFixed(1)}</span>
                  <p className="text-xs font-bold text-amber-800 mt-1">Net Score (নেগেটিভ মার্কিং সহ)</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50 border-2 border-blue-600 text-xs font-bold text-blue-950">
                <span className="uppercase text-[10px] bg-blue-200 px-2 py-0.5 rounded font-black">Cut-off Predictor</span>
                <p className="mt-1">Target Cut-off for {activeTest.examTag}: <strong className="text-black">{activeTest.cutoff}</strong>. {netScoreMessage(negativeScore)}</p>
              </div>

              <h3 className="text-base font-black text-[#1A1A1A] mt-2">Detailed Bengali Explanation for All 25 Questions:</h3>
              <div className="flex flex-col gap-4">
                {FULL_25_QUESTIONS.map((q, qIdx) => (
                  <div key={q.id} className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#1A1A1A] flex flex-col gap-2">
                    <p className="text-xs font-black text-[#1A1A1A]">{qIdx + 1}. {q.question}</p>
                    <p className="bengali-text text-xs font-bold text-emerald-800">সঠিক ব্যাখ্যা: {q.explanationBn}</p>
                    <p className="bengali-text text-xs font-bold text-rose-800">কেন বাকি অপশনগুলি ভুল: {q.wrongReasons}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => { setActiveTest(null); setTestSubmitted(false); setTestAnswers({}); }}
                className="mt-4 px-6 py-3 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold border-2 border-[#1A1A1A] mx-auto flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Back to Exam Papers Hub</span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const filteredTests = GENERATED_TESTS.filter(t => t.folder === selectedFolder);

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
      <SubNavHeader
        title="3-Tier PYQ & Official Mock Test Hub"
        bengaliTitle="৩-টিয়ার প্রিভিয়াস ইয়ার পেপার ও মক টেস্ট হাব"
        onBack={onBack}
        onHome={onBack}
        lang="EN"
        setLang={() => {}}
      />

      <div className="p-4 max-w-4xl mx-auto w-full flex flex-col gap-6">
        <div className="grid grid-cols-3 gap-2 bg-[#FFFFFF] border-2 border-[#1A1A1A] p-2 rounded-2xl shadow-sm">
          {[
            { id: 'ssc', title: 'SSC (CGL, CHSL, MTS)', bengali: 'এসএসসি' },
            { id: 'state-wb', title: 'State Exams (WBP / KP)', bengali: 'রাজ্য পরীক্ষা (ডব্লিউবিপি)' },
            { id: 'railway', title: 'Railway (RRB)', bengali: 'রেলওয়ে (আরআরবি)' }
          ].map(folder => (
            <button
              key={folder.id}
              onClick={() => setSelectedFolder(folder.id as any)}
              className={`py-3 px-2 rounded-xl text-xs font-black border-2 transition-all text-center ${
                selectedFolder === folder.id
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-sm'
                  : 'bg-[#FAF8F5] text-[#1A1A1A] border-[#1A1A1A] hover:bg-yellow-50'
              }`}
            >
              <div>{folder.title}</div>
              <div className="bengali-text text-[10px] font-bold opacity-90 mt-0.5">{folder.bengali}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTests.map((test) => (
            <div
              key={test.id}
              onClick={() => { setActiveTest(test); setCurrentIndex(0); setTestAnswers({}); setTestSubmitted(false); setTimeLeft(test.durationMins * 60); }}
              className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-lg bg-amber-200 border border-[#1A1A1A]">
                    {test.examTag}
                  </span>
                  <span className="text-[10px] font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded border border-gray-300">
                    {test.dateShift}
                  </span>
                </div>
                <h4 className="text-base font-black text-[#1A1A1A] group-hover:text-blue-700 transition-colors">{test.title}</h4>
                <p className="bengali-text text-xs font-bold text-gray-700 mt-0.5">{test.bengaliTitle}</p>
                <div className="flex items-center gap-3 mt-3 text-xs font-bold text-gray-700">
                  <span>⏱️ {test.durationMins} Mins</span>
                  <span>📝 25 Qs</span>
                  <span className="text-emerald-700 font-extrabold">🎯 Cut-off: {test.cutoff}</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t-2 border-gray-100 flex items-center justify-between text-xs font-black text-[#1A1A1A]">
                <span>Start Full 25-Q Test &rarr;</span>
                <div className="w-8 h-8 rounded-xl bg-[#FAF8F5] border border-[#1A1A1A] flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors">
                  <Play className="w-4 h-4 fill-current" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

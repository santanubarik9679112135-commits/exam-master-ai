import React, { useState } from 'react';
import { 
  Award, Play, RotateCcw 
} from 'lucide-react';
import { SubNavHeader } from './SubNavHeader';

interface PyqTestHubProps {
  onBack: () => void;
  lang: 'EN' | 'BN';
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
  { id: 'ssc-3', folder: 'ssc', title: 'SSC CHSL 2024 Tier-1 English PYQ Set', bengaliTitle: 'এসএসসি সিএইচএসএল ২০২৪ ইংরেজি পিওয়াইকিউ সেট', examTag: 'SSC CHSL', dateShift: '02 August 2024 • Shift 3', questionsCount: 25, durationMins: 15, cutoff: '138 / 200' },
  { id: 'ssc-4', folder: 'ssc', title: 'SSC MTS 2024 General English & Awareness', bengaliTitle: 'এসএসসি এমটিএস ২০২৪ সাধারণ ইংরেজি ও সচেতনতা', examTag: 'SSC MTS', dateShift: '10 September 2024 • Shift 1', questionsCount: 25, durationMins: 15, cutoff: '125 / 150' },
  { id: 'ssc-5', folder: 'ssc', title: 'SSC CPO 2024 Tier-1 Full Mock', bengaliTitle: 'এসএসসি সিপিও ২০২৪ টিয়ার-১ ফুল মক টেস্ট', examTag: 'SSC CPO', dateShift: '27 June 2024 • Shift 2', questionsCount: 50, durationMins: 30, cutoff: '150 / 200' },

  // --- State Exams (WB) Folder ---
  { id: 'wb-1', folder: 'state-wb', title: 'WBP SI 2024 Preliminary Official Paper', bengaliTitle: 'ডব্লিউবিপি এসআই ২০২৪ প্রিলিমিনারি অফিশিয়াল পেপার', examTag: 'WBP SI', dateShift: '28 January 2024 • Morning Shift', questionsCount: 50, durationMins: 30, cutoff: '110 / 100' },
  { id: 'wb-2', folder: 'state-wb', title: 'Kolkata Police Constable 2024 Main Paper', bengaliTitle: 'কলকাতা পুলিশ কনস্টেবল ২০২৪ মেইন পেপার', examTag: 'KP Constable', dateShift: '12 May 2024 • Full Test', questionsCount: 85, durationMins: 60, cutoff: '62 / 85' },
  { id: 'wb-3', folder: 'state-wb', title: 'WBPSC WBCS Prelims English & GK PYQ', bengaliTitle: 'ডব্লিউবিপিএসসি ডব্লিউবিসিএস প্রিলিমিনারি জিকে ও ইংরেজি', examTag: 'WBPSC WBCS', dateShift: '16 December 2023 • Official Shift', questionsCount: 25, durationMins: 20, cutoff: '120 / 200' },
  { id: 'wb-4', folder: 'state-wb', title: 'WBP Constable 2023 Final Mock Set', bengaliTitle: 'ডব্লিউবিপি কনস্টেবল ২০২৩ ফাইনাল মক সেট', examTag: 'WBP Constable', dateShift: '03 September 2023 • Shift 1', questionsCount: 50, durationMins: 30, cutoff: '48 / 85' },

  // --- Railway (RRB) Folder ---
  { id: 'rrb-1', folder: 'railway', title: 'RRB Group D 2022 General Science & Quant', bengaliTitle: 'আরআরবি গ্রুপ ডি ২০২২ জেনারেল সায়েন্স ও কোয়ান্ট', examTag: 'RRB Group D', dateShift: '18 August 2022 • Shift 1', questionsCount: 25, durationMins: 15, cutoff: '68 / 100' },
  { id: 'rrb-2', folder: 'railway', title: 'RRB NTPC CBT-1 Full Length Mock', bengaliTitle: 'আরআরবি এনটিপিসি সিবিটি-১ ফুল লেন্থ মক', examTag: 'RRB NTPC', dateShift: '25 May 2022 • Shift 2', questionsCount: 40, durationMins: 30, cutoff: '72 / 100' }
];

const SAMPLE_QUESTIONS = [
  {
    id: 'tq-1',
    question: 'Select the most appropriate synonym of the given word: EPHEMERAL',
    bengali: 'প্রদত্ত শব্দের সবচেয়ে উপযুক্ত সমার্থক শব্দ নির্বাচন করুন: EPHEMERAL (ক্ষণস্থায়ী)',
    options: [
      { id: 'A', text: 'Transient', bengali: 'ক্ষণস্থায়ী বা স্বল্পস্থায়ী' },
      { id: 'B', text: 'Permanent', bengali: 'স্থায়ী বা চিরন্তন' },
      { id: 'C', text: 'Eternal', bengali: 'অমর বা অনন্ত' },
      { id: 'D', text: 'Enduring', bengali: 'দীর্ঘস্থায়ী' }
    ],
    correct: 'A',
    explanationEn: 'Ephemeral means lasting for a very short time. Transient is the closest synonym.',
    explanationBn: 'সঠিক উত্তর (A)। Ephemeral মানে ক্ষণস্থায়ী। Transient-এর অর্থও স্বল্পস্থায়ী বা ক্ষণস্থায়ী।',
    wrongReasons: 'Option B (Permanent), C (Eternal), এবং D (Enduring) সবই স্থায়ী বা দীর্ঘস্থায়ী বোঝায়, যা Ephemeral-এর বিপরীত।'
  },
  {
    id: 'tq-2',
    question: 'Find the correctly spelt word for the military officer rank.',
    bengali: 'সেনাবাহিনীর অফিসারের পদের জন্য সঠিক বানানযুক্ত শব্দটি খুঁজুন।',
    options: [
      { id: 'A', text: 'Lieutenant', bengali: 'লেফটেন্যান্ট (সঠিক বানান)' },
      { id: 'B', text: 'Lievtenant', bengali: 'ভুল বানান' },
      { id: 'C', text: 'Lutenent', bengali: 'ভুল বানান' },
      { id: 'D', text: 'Leutinent', bengali: 'ভুল বানান' }
    ],
    correct: 'A',
    explanationEn: 'Lieutenant is spelled L-I-U-T-E-N-A-N-T.',
    explanationBn: 'সঠিক উত্তর (A)। সঠিক বানান L-I-U-T-E-N-A-N-T।',
    wrongReasons: "Option B, C, এবং D-তে বানান ভুল রয়েছে ('u'-এর পরিবর্তে অন্য বর্ণ ব্যবহার করা হয়েছে)।"
  }
];

export const PyqTestHub: React.FC<PyqTestHubProps> = ({ onBack }) => {
  const [selectedFolder, setSelectedFolder] = useState<'ssc' | 'state-wb' | 'railway'>('ssc');
  const [activeTest, setActiveTest] = useState<TestItem | null>(null);
  const [testAnswers, setTestAnswers] = useState<Record<string, string>>({});
  const [testSubmitted, setTestSubmitted] = useState<boolean>(false);

  if (activeTest) {
    const score = Object.entries(testAnswers).filter(([qid, ans]) => {
      const q = SAMPLE_QUESTIONS.find(item => item.id === qid);
      return q && q.correct === ans;
    }).length;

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

        <div className="p-4 max-w-3xl mx-auto w-full flex flex-col gap-5">
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
              <span className="text-xs font-black px-3 py-1 rounded-xl bg-amber-200 border border-[#1A1A1A]">
                {activeTest.examTag} · {activeTest.dateShift}
              </span>
              <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-lg border border-amber-300">
                ⏱️ Exam Timer Active
              </span>
            </div>

            {SAMPLE_QUESTIONS.map((q, qIdx) => {
              const selectedOpt = testAnswers[q.id];
              return (
                <div key={q.id} className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#1A1A1A] flex flex-col gap-3">
                  <h4 className="text-sm font-black text-[#1A1A1A]">{qIdx + 1}. {q.question}</h4>
                  <p className="bengali-text text-xs font-bold text-gray-700">{q.bengali}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                    {q.options.map(opt => {
                      const isChosen = selectedOpt === opt.id;
                      const isCorrect = testSubmitted && q.correct === opt.id;
                      const isWrongChoice = testSubmitted && isChosen && !isCorrect;

                      let btnStyle = 'bg-white border-[#1A1A1A] text-[#1A1A1A] hover:bg-yellow-50';
                      if (testSubmitted) {
                        if (isCorrect) btnStyle = 'bg-emerald-100 border-emerald-600 text-emerald-950 font-bold';
                        else if (isWrongChoice) btnStyle = 'bg-rose-100 border-rose-600 text-rose-950 font-bold';
                      } else if (isChosen) {
                        btnStyle = 'bg-[#1A1A1A] text-white border-[#1A1A1A]';
                      }

                      return (
                        <button
                          key={opt.id}
                          disabled={testSubmitted}
                          onClick={() => setTestAnswers(prev => ({ ...prev, [q.id]: opt.id }))}
                          className={`p-3 rounded-xl border-2 text-xs font-bold text-left transition-all flex items-start gap-3 ${btnStyle}`}
                        >
                          <span className="w-6 h-6 rounded-lg bg-gray-200 text-[#1A1A1A] flex items-center justify-center font-black shrink-0">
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

                  {testSubmitted && (
                    <div className="mt-2 p-3 rounded-xl bg-emerald-50 border-2 border-emerald-600 text-xs font-medium">
                      <strong className="text-emerald-950">Detailed Bengali Explanation:</strong> {q.explanationBn}
                      <p className="bengali-text text-rose-950 font-bold mt-1">⚠️ Why Other 3 Options Are Wrong: {q.wrongReasons}</p>
                    </div>
                  )}
                </div>
              );
            })}

            {!testSubmitted ? (
              <button
                onClick={() => setTestSubmitted(true)}
                className="mt-4 w-full py-3.5 rounded-xl bg-[#E5A93C] text-[#1A1A1A] text-sm font-black border-2 border-[#1A1A1A] shadow-md hover:bg-yellow-400"
              >
                Submit Test & View Cut-off Predictor &rarr;
              </button>
            ) : (
              <div className="mt-4 p-5 rounded-2xl bg-amber-50 border-2 border-amber-600 text-center flex flex-col gap-3">
                <Award className="w-12 h-12 mx-auto text-amber-600" />
                <h3 className="text-lg font-black text-[#1A1A1A]">Exam Cut-off Predictor Result</h3>
                <p className="bengali-text text-xs text-gray-700 font-bold">কাট-অফ প্রেডিক্টর ও স্কোর বিশ্লেষণ</p>
                <div className="p-3 bg-white border-2 border-[#1A1A1A] rounded-xl inline-block mx-auto font-black text-lg">
                  Score: {score} / {SAMPLE_QUESTIONS.length}
                </div>
                <p className="text-xs font-bold text-emerald-800">
                  🎯 Safe Score for {activeTest.examTag}: Target Cut-off is <strong className="text-black">{activeTest.cutoff}</strong>
                </p>
                <button
                  onClick={() => { setTestSubmitted(false); setTestAnswers({}); }}
                  className="mt-2 px-6 py-2.5 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold border-2 border-[#1A1A1A] mx-auto flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Test</span>
                </button>
              </div>
            )}
          </div>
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
        {/* 3 Folder Tabs */}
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

        {/* 20 Date-Stamped Tests per folder */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTests.map((test) => (
            <div
              key={test.id}
              onClick={() => setActiveTest(test)}
              className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-lg bg-amber-200 border border-[#1A1A1A]">
                    {test.examTag}
                  </span>
                  <span className="text-[10px] font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded border border-gray-300">
                    {test.dateShift}
                  </span>
                </div>
                <h4 className="text-base font-black text-[#1A1A1A] group-hover:text-blue-700 transition-colors">{test.title}</h4>
                <p className="bengali-text text-xs font-bold text-gray-700 mt-0.5">{test.bengaliTitle}</p>
                <div className="flex items-center gap-3 mt-3 text-xs font-bold text-gray-600">
                  <span>⏱️ {test.durationMins} Mins</span>
                  <span>📝 {test.questionsCount} Qs</span>
                  <span className="text-emerald-700">🎯 Cut-off: {test.cutoff}</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t-2 border-gray-100 flex items-center justify-between text-xs font-black text-[#1A1A1A]">
                <span>Start Timed Test &rarr;</span>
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

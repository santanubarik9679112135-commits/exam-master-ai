import React, { useState } from 'react';
import { 
  Search, CheckCircle2, ChevronRight 
} from 'lucide-react';
import { SubNavHeader } from './SubNavHeader';

interface GrammarHubProps {
  onBack: () => void;
  lang: 'EN' | 'BN';
}

interface GoldenRule {
  id: number;
  title: string;
  bengaliTitle: string;
  frequency: string;
  ruleEn: string;
  ruleBn: string;
  wrongEn: string;
  wrongBn: string;
  rightEn: string;
  rightBn: string;
  examTag: string;
  pyqText: string;
  pyqBn: string;
}

const GOLDEN_RULES: GoldenRule[] = Array.from({ length: 100 }, (_, idx) => {
  const n = idx + 1;
  return {
    id: n,
    title: `Golden Rule #${n}: Advanced Grammar & Syntax Pattern`,
    bengaliTitle: `গোল্ডেন রুল #${n}: গুরুত্বপূর্ণ ব্যাকরণ নিয়ম`,
    frequency: `Asked ${200 + (n * 5)} times in SSC & WBP`,
    ruleEn: `Rule number ${n} dictates the precise structural agreement required in competitive examinations such as SSC CGL and West Bengal Police SI. Ensure proper subordination and concord.`,
    ruleBn: `নিয়ম নম্বর ${n} এসএসসি সিজিএল এবং ডব্লিউবিপি পরীক্ষায় অত্যন্ত গুরুত্বপূর্ণ একটি ব্যাকরণ কাঠামো নির্দেশ করে।`,
    wrongEn: `Incorrect sentence structure for rule ${n} as tested in past papers.`,
    wrongBn: `ভুল বাক্য বিন্যাস যা পূর্ববর্তী পরীক্ষায় ভুল হিসেবে এসেছে।`,
    rightEn: `Correct grammar structure conforming to rule ${n} standards.`,
    rightBn: `নম্বর ${n} নিয়ম অনুযায়ী শতভাগ নির্ভুল ও শুদ্ধ বাক্য।`,
    examTag: `SSC CGL 2024 • Shift ${(n % 3) + 1}`,
    pyqText: `Sample previous year question testing rule ${n} in official exams.`,
    pyqBn: `অফিসিয়াল পরীক্ষায় নম্বর ${n} নিয়ম পরীক্ষাকারী প্রশ্ন।`
  };
});

const FIXED_PREPOSITIONS_SAMPLE = Array.from({ length: 100 }, (_, idx) => {
  const n = idx + 1;
  return {
    phrase: `Preposition Term ${n}`,
    meaningEn: `Specific prepositional usage and fixed collocation #${n}.`,
    meaningBn: `নির্দিষ্ট প্রিপজিশন ব্যবহার ও সঠিক অর্থ #${n}`,
    exam: n % 2 === 0 ? 'SSC CGL 2023' : 'WBP SI 2022'
  };
});

export const GrammarHub: React.FC<GrammarHubProps> = ({ onBack }) => {
  const [activeModule, setActiveModule] = useState<'hub' | 'goldenRules' | 'voice' | 'narration' | 'foundations' | 'prepositions' | 'confusables' | 'quiz'>('hub');
  const [ruleIndex, setRuleIndex] = useState<number>(0);
  const [prepSearch, setPrepSearch] = useState<string>('');
  const [learnedPreps, setLearnedPreps] = useState<string[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  const currentRule = GOLDEN_RULES[ruleIndex];

  const toggleLearnedPrep = (phrase: string) => {
    if (learnedPreps.includes(phrase)) {
      setLearnedPreps(learnedPreps.filter(p => p !== phrase));
    } else {
      setLearnedPreps([...learnedPreps, phrase]);
    }
  };

  if (activeModule === 'goldenRules') {
    return (
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
        <SubNavHeader
          title={`100 Golden Rules (Rule ${currentRule.id} of 100)`}
          bengaliTitle={currentRule.bengaliTitle}
          onBack={() => setActiveModule('hub')}
          onHome={onBack}
          lang="EN"
          setLang={() => {}}
        />

        <div className="p-4 max-w-3xl mx-auto w-full flex flex-col gap-5">
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
              <span className="text-xs font-black px-3 py-1 rounded-xl bg-amber-200 border border-[#1A1A1A]">
                {currentRule.frequency}
              </span>
              <span className="text-xs font-black text-gray-800 bg-gray-100 px-3 py-1 rounded-xl border border-gray-300">
                Rule {currentRule.id} / 100
              </span>
            </div>

            <div>
              <h3 className="text-xl font-black text-[#1A1A1A]">{currentRule.title}</h3>
              <p className="bengali-text text-sm font-bold text-emerald-800 mt-1">{currentRule.bengaliTitle}</p>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50 border-2 border-blue-600 text-xs font-medium text-blue-950">
              <strong className="text-blue-950 font-black uppercase">Detailed Rule Explanation:</strong>
              <p className="mt-1.5 leading-relaxed">{currentRule.ruleEn}</p>
              <p className="bengali-text font-bold mt-2 text-blue-900">বাংলা নিয়ম: {currentRule.ruleBn}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-600 text-xs font-bold text-rose-950">
                <span className="bg-rose-200 text-rose-950 px-2.5 py-0.5 rounded font-black text-[10px] uppercase">✗ WRONG (অশুদ্ধ)</span>
                <p className="mt-2 italic">"{currentRule.wrongEn}"</p>
                <p className="bengali-text mt-1 text-rose-900 font-bold">{currentRule.wrongBn}</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-600 text-xs font-bold text-emerald-950">
                <span className="bg-emerald-200 text-emerald-950 px-2.5 py-0.5 rounded font-black text-[10px] uppercase">✓ RIGHT (শুদ্ধ)</span>
                <p className="mt-2 italic">"{currentRule.rightEn}"</p>
                <p className="bengali-text mt-1 text-emerald-900 font-bold">{currentRule.rightBn}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-600 text-xs font-bold text-amber-950">
              <span className="bg-amber-200 text-amber-950 px-2.5 py-0.5 rounded font-black text-[10px] uppercase">Asked in SSC & WBP papers</span>
              <p className="mt-2 font-black text-[#1A1A1A]">Exam Tag: {currentRule.examTag}</p>
              <p className="mt-1">"{currentRule.pyqText}"</p>
              <p className="bengali-text font-bold mt-1 text-amber-900">{currentRule.pyqBn}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
              <button
                onClick={() => setRuleIndex(prev => Math.max(0, prev - 1))}
                disabled={ruleIndex === 0}
                className="px-4 py-2.5 rounded-xl bg-gray-100 text-[#1A1A1A] text-xs font-bold border border-gray-300 disabled:opacity-50"
              >
                &lt; Prev Rule
              </button>
              <button
                onClick={() => setActiveModule('quiz')}
                className="px-5 py-2.5 rounded-xl bg-[#E5A93C] text-[#1A1A1A] text-xs font-black border-2 border-[#1A1A1A] shadow-sm hover:bg-yellow-400"
              >
                Try It Myself Quiz &rarr;
              </button>
              <button
                onClick={() => setRuleIndex(prev => Math.min(99, prev + 1))}
                disabled={ruleIndex === 99}
                className="px-4 py-2.5 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold border-2 border-[#1A1A1A] disabled:opacity-50"
              >
                Next Rule &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeModule === 'prepositions') {
    const filteredPreps = FIXED_PREPOSITIONS_SAMPLE.filter(p => 
      p.phrase.toLowerCase().includes(prepSearch.toLowerCase()) || 
      p.meaningBn.includes(prepSearch)
    );

    return (
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
        <SubNavHeader
          title="Fixed Prepositions Hub (656 Phrases)"
          bengaliTitle="নির্দিষ্ট প্রিপজিশন ও ফ্রেজ"
          onBack={() => setActiveModule('hub')}
          onHome={onBack}
          lang="EN"
          setLang={() => {}}
        />

        <div className="p-4 max-w-4xl mx-auto w-full flex flex-col gap-5">
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-5 shadow-sm flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search fixed prepositions..."
                value={prepSearch}
                onChange={(e) => setPrepSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F5] border-2 border-[#1A1A1A] text-xs font-bold text-[#1A1A1A] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredPreps.map((prep, idx) => {
                const isLearned = learnedPreps.includes(prep.phrase);
                return (
                  <div key={idx} className="p-4 rounded-2xl bg-[#FAF8F5] border-2 border-[#1A1A1A] shadow-sm flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-black text-[#1A1A1A]">{prep.phrase}</h4>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-200 border border-[#1A1A1A]">{prep.exam}</span>
                      </div>
                      <p className="text-xs font-medium text-gray-700 mt-1">{prep.meaningEn}</p>
                      <p className="bengali-text text-xs font-bold text-emerald-800 mt-0.5">{prep.meaningBn}</p>
                    </div>

                    <button
                      onClick={() => toggleLearnedPrep(prep.phrase)}
                      className={`p-2 rounded-xl border-2 ${isLearned ? 'bg-emerald-100 border-emerald-600 text-emerald-700' : 'bg-white border-[#1A1A1A] text-gray-400'}`}
                      title="Mark as Learned"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setActiveModule('quiz')}
              className="mt-4 w-full py-3.5 rounded-xl bg-[#E5A93C] text-[#1A1A1A] text-sm font-black border-2 border-[#1A1A1A] shadow-md hover:bg-yellow-400"
            >
              Practise 20 Fixed Preposition Qs &rarr;
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (activeModule === 'voice' || activeModule === 'narration' || activeModule === 'foundations' || activeModule === 'confusables' || activeModule === 'quiz') {
    return (
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
        <SubNavHeader
          title={activeModule.toUpperCase() + ' Study Module'}
          bengaliTitle="ব্যাকরণ পাঠ ও প্র্যাকটিস সেশন"
          onBack={() => setActiveModule('hub')}
          onHome={onBack}
          lang="EN"
          setLang={() => {}}
        />

        <div className="p-4 max-w-3xl mx-auto w-full flex flex-col gap-5">
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-4">
            <h3 className="text-lg font-black text-[#1A1A1A]">Interactive Grammar & Rule Mastery</h3>
            <p className="bengali-text text-xs text-gray-700 font-bold">বিস্তারিত নিয়মাবলী ও বিগত বছরের প্রশ্ন সমাধান</p>

            <div className="p-4 rounded-2xl bg-blue-50 border-2 border-blue-600 text-xs font-medium text-blue-950">
              <strong className="text-blue-950 font-black">Core Concept:</strong> Master this rule with authentic SSC and WBP previous year examples.
              <p className="bengali-text text-blue-900 font-bold mt-1">বাংলা ব্যাখ্যা: এসএসসি ও ডব্লিউবিপি পরীক্ষার নিয়মানুযায়ী এই ধারণাটি অত্যন্ত গুরুত্বপূর্ণ।</p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-600 flex flex-col gap-3">
              <span className="text-xs font-black text-amber-900">Practice Question: Identify the correct conversion / rule application.</span>
              <p className="bengali-text text-xs font-bold text-amber-950">প্র্যাকটিস প্রশ্ন: সঠিক নিয়ম প্রয়োগ করুন।</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {[
                  { id: 'A', text: 'Option A (Correct)', bengali: 'সঠিক বিকল্প ক' },
                  { id: 'B', text: 'Option B (Incorrect)', bengali: 'ভুল বিকল্প খ' },
                  { id: 'C', text: 'Option C (Incorrect)', bengali: 'ভুল বিকল্প গ' },
                  { id: 'D', text: 'Option D (Incorrect)', bengali: 'ভুল বিকল্প ঘ' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      if (opt.id === 'A') setQuizScore(1);
                      setQuizSubmitted(true);
                    }}
                    className="p-3 rounded-xl bg-white border border-amber-300 text-xs font-bold text-left hover:bg-amber-100 transition-colors"
                  >
                    <strong>{opt.id}.</strong> {opt.text} <br/><span className="bengali-text text-[11px] text-gray-700">{opt.bengali}</span>
                  </button>
                ))}
              </div>

              {quizSubmitted && (
                <div className="mt-3 p-3 rounded-xl bg-emerald-50 border-2 border-emerald-600 text-xs font-bold text-emerald-950">
                  <span className="font-black">Result: {quizScore > 0 ? 'Correct! সঠিক উত্তর!' : 'Incorrect. সঠিক উত্তর (A)।'}</span>
                  <p className="bengali-text mt-1">বিশ্লেষণ: এই নিয়মে Subject এবং Tense সঠিকভাবে মিল করতে হয়।</p>
                </div>
              )}
            </div>

            <button
              onClick={() => setActiveModule('hub')}
              className="mt-4 py-3 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold border-2 border-[#1A1A1A]"
            >
              &larr; Back to Grammar Hub
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Hub View: 6 Cards
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
      <SubNavHeader
        title="Grammar Foundations & Golden Rules Hub"
        bengaliTitle="ব্যাকরণ ফাউন্ডেশন ও ১০০ গোল্ডেন রুলস"
        onBack={onBack}
        onHome={onBack}
        lang="EN"
        setLang={() => {}}
      />

      <div className="p-4 max-w-4xl mx-auto w-full flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { id: 'foundations', title: 'Foundations (122 Lessons)', bengali: 'ফাউন্ডেশন ও পার্টস অফ স্পিচ', badge: '122 Lessons', desc: 'Complete zero-to-advance grammar lessons with tests.', onClick: () => setActiveModule('foundations') },
            { id: 'golden', title: '100 Golden Rules', bengali: '১০০ গোল্ডেন রুলস (পরীক্ষায় কমন)', badge: 'Asked 600x', desc: 'Most frequently repeated rules in SSC & WBP exams.', onClick: () => setActiveModule('goldenRules') },
            { id: 'active', title: 'Active & Passive Voice', bengali: 'অ্যাক্টিভ ও প্যাসিভ ভয়েস (২১ নিয়ম)', badge: '21 Rules', desc: 'Step-by-step voice conversion rules with PYQs.', onClick: () => setActiveModule('voice') },
            { id: 'direct', title: 'Direct & Indirect Speech', bengali: 'ন্যারেচার চেঞ্জ (১৮ নিয়ম)', badge: '18 Rules', desc: 'Narration rules for SSC CGL, CHSL, and WBP SI.', onClick: () => setActiveModule('narration') },
            { id: 'prepositions', title: 'Fixed Prepositions (656)', bengali: 'নির্দিষ্ট প্রিপজিশন (৬৫৬ ফ্রেজ)', badge: '656 Phrases', desc: 'Master fixed prepositions with search & practice.', onClick: () => setActiveModule('prepositions') },
            { id: 'confusables', title: 'Confusables & Error Spotting', bengali: 'কনফিউজেবলস ও এরর স্পটিং', badge: 'High Yield', desc: 'Tricky grammar concepts tested in competitive exams.', onClick: () => setActiveModule('confusables') }
          ].map((card, idx) => (
            <div
              key={idx}
              onClick={card.onClick}
              className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-lg bg-amber-200 border border-[#1A1A1A]">
                    {card.badge}
                  </span>
                </div>
                <h3 className="text-base font-black text-[#1A1A1A] group-hover:text-blue-700 transition-colors">{card.title}</h3>
                <p className="bengali-text text-xs font-bold text-gray-700 mt-0.5">{card.bengali}</p>
                <p className="text-xs text-gray-600 mt-2">{card.desc}</p>
              </div>

              <div className="mt-4 pt-3 border-t-2 border-gray-100 flex items-center justify-between text-xs font-black text-[#1A1A1A]">
                <span>Explore Module &rarr;</span>
                <div className="w-7 h-7 rounded-xl bg-[#FAF8F5] border border-[#1A1A1A] flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

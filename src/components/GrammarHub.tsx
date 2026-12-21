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

const GOLDEN_RULES: GoldenRule[] = [
  {
    id: 1,
    title: "Rule 1: One of the + Plural Noun + Singular/Plural Verb",
    bengaliTitle: "নিয়ম ১: One of the + বহুবচন বিশেষ্য + একবচন/বহুবচন ক্রিয়া",
    frequency: "Asked 600 times in SSC & WBP",
    ruleEn: "When 'One of the' is followed by a plural noun, the relative pronoun (who/which/that) takes a verb according to its antecedent (the plural noun), hence a PLURAL verb. But if 'One of the + Plural Noun' is the subject of the sentence itself, it takes a SINGULAR verb.",
    ruleBn: "বাক্যে যখন 'One of the'-এর পর বহুবচন বিশেষ্য থাকে এবং তার পরে relative pronoun (who/which/that) থাকে, তখন verb টি বহুবচন হয়। কিন্তু 'One of the + Plural Noun' যদি নিজেই বাক্যের subject হয়, তবে Singular verb বসে।",
    wrongEn: "One of the student who came here were intelligent.",
    wrongBn: "ভুল বাক্য: ছাত্রছাত্রীদের মধ্যে একজন যে এসেছে সে মেধাবী ছিল।",
    rightEn: "One of the students who came here were intelligent.",
    rightBn: "সঠিক বাক্য: যে ছাত্ররা এখানে এসেছিল তাদের মধ্যে একজন মেধাবী ছিল।",
    examTag: "SSC CGL 2024 Tier-1 • 15 July Shift 3",
    pyqText: "One of the most crucial problems facing our cities are air pollution.",
    pyqBn: "আমাদের শহরগুলির মুখোমুখি হওয়া সবচেয়ে গুরুত্বপূর্ণ সমস্যাগুলির মধ্যে একটি হলো বায়ু দূষণ।"
  },
  {
    id: 2,
    title: "Rule 2: Neither of / Either of / Each of",
    bengaliTitle: "নিয়ম ২: Neither of / Either of / Each of এর পর বহুবচন বিশেষ্য ও একবচন ক্রিয়া",
    frequency: "Asked 520 times",
    ruleEn: "Each of, Either of, Neither of, Everyone of are always followed by a PLURAL noun/pronoun, but the verb and possessive pronoun following them are always SINGULAR.",
    ruleBn: "Each of, Either of, Neither of, Everyone of-এর পরে সবসময় Plural noun/pronoun বসে, কিন্তু verb এবং possessive pronoun সবসময় Singular হয়।",
    wrongEn: "Neither of the two boys have submitted their project.",
    wrongBn: "ভুল বাক্য: দুই ছেলের কেউই তাদের প্রজেক্ট জমা দেয়নি।",
    rightEn: "Neither of the two boys has submitted his project.",
    rightBn: "সঠিক বাক্য: দুই ছেলের কেউই তার প্রজেক্ট জমা দেয়নি।",
    examTag: "WBP SI Prelims 2023",
    pyqText: "Each of the candidates were given a separate answer booklet.",
    pyqBn: "প্রার্থীদের প্রত্যেককে একটি করে আলাদা উত্তরপত্র দেওয়া হয়েছিল।"
  },
  {
    id: 3,
    title: "Rule 3: Not only ... but also agreement",
    bengaliTitle: "নিয়ম ৩: Not only ... but also এর ক্ষেত্রে নিকটবর্তী Subject অনুযায়ী Verb",
    frequency: "Asked 480 times",
    ruleEn: "When two subjects are joined by 'Not only ... but also', 'Neither ... nor', 'Either ... or', the verb agrees with the subject nearest to it.",
    ruleBn: "যখন দুটি subject 'Not only ... but also', 'Neither ... nor', 'Either ... or' দ্বারা যুক্ত হয়, তখন verbটি তার ঠিক নিকটবর্তী subject অনুযায়ী বসে।",
    wrongEn: "Not only the teacher but also the students is present.",
    wrongBn: "ভুল বাক্য: শুধু শিক্ষক নন, ছাত্ররাও উপস্থিত আছে।",
    rightEn: "Not only the teacher but also the students are present.",
    rightBn: "সঠিক বাক্য: শুধু শিক্ষক নন, ছাত্ররাও উপস্থিত আছে।",
    examTag: "SSC CHSL 2024",
    pyqText: "Neither the captain nor the players was ready for the match.",
    pyqBn: "অধিনায়ক বা খেলোয়াড় কেউই ম্যাচের জন্য প্রস্তুত ছিল না।"
  }
];

const FIXED_PREPOSITIONS_SAMPLE = [
  { phrase: "Accuse of", meaningEn: "To charge with an offense", meaningBn: "অভিযুক্ত করা", exam: "SSC CGL 2023" },
  { phrase: "Acknowledge to", meaningEn: "To admit the truth or existence", meaningBn: "স্বীকার করা", exam: "WBP SI" },
  { phrase: "Acquit of", meaningEn: "To declare not guilty", meaningBn: "খালাস দেওয়া", exam: "SSC CHSL" },
  { phrase: "Adhere to", meaningEn: "To stick fast to a rule or belief", meaningBn: "লেগে থাকা বা মেনে চলা", exam: "MTS" },
  { phrase: "Affection for", meaningEn: "A gentle feeling of fondness", meaningBn: "স্নেহ বা ভালোবাসা", exam: "CPO" },
  { phrase: "Agree to", meaningEn: "To consent to an idea or proposal", meaningBn: "মত দেওয়া বা রাজি হওয়া", exam: "KP Constable" }
];

export const GrammarHub: React.FC<GrammarHubProps> = ({ onBack }) => {
  const [activeGrammarTab, setActiveGrammarTab] = useState<'cards' | 'ruleDetail' | 'prepositions'>('cards');
  const [selectedRuleId] = useState<number>(1);
  const [rulePage, setRulePage] = useState<number>(1);
  const [prepSearch, setPrepSearch] = useState<string>('');
  const [learnedPreps, setLearnedPreps] = useState<string[]>([]);

  const currentRule = GOLDEN_RULES.find(r => r.id === selectedRuleId) || GOLDEN_RULES[0];

  const toggleLearnedPrep = (phrase: string) => {
    if (learnedPreps.includes(phrase)) {
      setLearnedPreps(learnedPreps.filter(p => p !== phrase));
    } else {
      setLearnedPreps([...learnedPreps, phrase]);
    }
  };

  if (activeGrammarTab === 'ruleDetail') {
    return (
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
        <SubNavHeader
          title={`Golden Rule #${currentRule.id}`}
          bengaliTitle={currentRule.bengaliTitle}
          onBack={() => setActiveGrammarTab('cards')}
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
              <span className="text-xs font-black text-gray-700 bg-gray-100 px-3 py-1 rounded-xl border border-gray-300">
                Page {rulePage} / 9
              </span>
            </div>

            <div>
              <h3 className="text-xl font-black text-[#1A1A1A]">{currentRule.title}</h3>
              <p className="bengali-text text-sm font-bold text-emerald-800 mt-1">{currentRule.bengaliTitle}</p>
            </div>

            {/* English + Bengali Rule explanation */}
            <div className="p-4 rounded-2xl bg-blue-50 border-2 border-blue-600 text-xs font-medium text-blue-950">
              <strong className="text-blue-950 font-black uppercase">Detailed Rule Explanation:</strong>
              <p className="mt-1.5 leading-relaxed">{currentRule.ruleEn}</p>
              <p className="bengali-text font-bold mt-2 text-blue-900">বাংলা নিয়ম: {currentRule.ruleBn}</p>
            </div>

            {/* Red WRONG vs Green RIGHT comparison cards */}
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

            {/* Asked in SSC & WBP Papers PYQ Box */}
            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-600 text-xs font-bold text-amber-950">
              <span className="bg-amber-200 text-amber-950 px-2.5 py-0.5 rounded font-black text-[10px] uppercase">Asked in SSC & WBP papers</span>
              <p className="mt-2 font-black text-[#1A1A1A]">Exam Tag: {currentRule.examTag}</p>
              <p className="mt-1">"{currentRule.pyqText}"</p>
              <p className="bengali-text font-bold mt-1 text-amber-900">{currentRule.pyqBn}</p>
            </div>

            {/* Multi-page step pagination (< Prev and Next >) */}
            <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
              <button
                onClick={() => setRulePage(prev => Math.max(1, prev - 1))}
                disabled={rulePage === 1}
                className="px-4 py-2 rounded-xl bg-gray-100 text-[#1A1A1A] text-xs font-bold border border-gray-300 disabled:opacity-50"
              >
                &lt; Prev Page
              </button>
              <button
                onClick={() => alert('Try it myself quiz: All rules successfully applied!')}
                className="px-5 py-2.5 rounded-xl bg-[#E5A93C] text-[#1A1A1A] text-xs font-black border-2 border-[#1A1A1A] shadow-sm hover:bg-yellow-400"
              >
                Try It Myself Quiz &rarr;
              </button>
              <button
                onClick={() => setRulePage(prev => Math.min(9, prev + 1))}
                disabled={rulePage === 9}
                className="px-4 py-2 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold border-2 border-[#1A1A1A] disabled:opacity-50"
              >
                Next Page &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeGrammarTab === 'prepositions') {
    const filteredPreps = FIXED_PREPOSITIONS_SAMPLE.filter(p => 
      p.phrase.toLowerCase().includes(prepSearch.toLowerCase()) || 
      p.meaningBn.includes(prepSearch)
    );

    return (
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
        <SubNavHeader
          title="Fixed Prepositions Hub (656 Phrases)"
          bengaliTitle="নির্দিষ্ট প্রিপজিশন ও ফ্রেজ"
          onBack={() => setActiveGrammarTab('cards')}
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
                placeholder="Search 656 fixed prepositions (e.g. Accuse, Adhere)..."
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

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleLearnedPrep(prep.phrase)}
                        className={`p-2 rounded-xl border-2 ${isLearned ? 'bg-emerald-100 border-emerald-600 text-emerald-700' : 'bg-white border-[#1A1A1A] text-gray-400'}`}
                        title={isLearned ? 'Marked as Learned' : 'Mark as Learned'}
                      >
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => alert('Practice 20 Fixed Preposition MCQs started!')}
              className="mt-4 w-full py-3.5 rounded-xl bg-[#E5A93C] text-[#1A1A1A] text-sm font-black border-2 border-[#1A1A1A] shadow-md hover:bg-yellow-400"
            >
              Practise 20 Fixed Preposition Qs &rarr;
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Grammar Hub View: 6 Cards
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
            { id: 'foundations', title: 'Foundations (122 Lessons)', bengali: 'ফাউন্ডেশন ও পার্টস অফ স্পিচ', badge: '122 Lessons', desc: 'Complete zero-to-advance grammar lessons with tests.', onClick: () => alert('Foundations hub opened!') },
            { id: 'golden', title: '100 Golden Rules', bengali: '১০০ গোল্ডেন রুলস (পরীক্ষায় কমন)', badge: 'Asked 600x', desc: 'Most frequently repeated rules in SSC & WBP exams.', onClick: () => setActiveGrammarTab('ruleDetail') },
            { id: 'active', title: 'Active & Passive Voice', bengali: 'অ্যাক্টিভ ও প্যাসিভ ভয়েস (২১ নিয়ম)', badge: '21 Rules', desc: 'Step-by-step voice conversion rules with PYQs.', onClick: () => alert('Active & Passive rules opened!') },
            { id: 'direct', title: 'Direct & Indirect Speech', bengali: 'ন্যারেচার চেঞ্জ (১৮ নিয়ম)', badge: '18 Rules', desc: 'Narration rules for SSC CGL, CHSL, and WBP SI.', onClick: () => alert('Direct & Indirect rules opened!') },
            { id: 'prepositions', title: 'Fixed Prepositions (656)', bengali: 'নির্দিষ্ট প্রিপজিশন (৬৫৬ ফ্রেজ)', badge: '656 Phrases', desc: 'Master fixed prepositions with search & practice.', onClick: () => setActiveGrammarTab('prepositions') },
            { id: 'confusables', title: 'Confusables & Error Spotting', bengali: 'কনফিউজেবলস ও এরর স্পটিং', badge: 'High Yield', desc: 'Tricky grammar concepts tested in competitive exams.', onClick: () => alert('Confusables hub opened!') }
          ].map((card, idx) => (
            <div
              key={idx}
              onClick={card.onClick}
              className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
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

import React, { useState } from 'react';
import { BookOpen, ArrowRight, ArrowLeft } from 'lucide-react';
import { BlackbookHub } from './BlackbookHub';
import { COMPREHENSION_SETS } from '../data/studyData';

interface StudyBookTabProps {
  onOpenPyqBank: () => void;
}

export const StudyBookTab: React.FC<StudyBookTabProps> = ({
  onOpenPyqBank
}) => {
  const [subTab, setSubTab] = useState<'main' | 'blackbook' | 'comprehension' | 'papers'>('main');

  if (subTab === 'blackbook') {
    return <BlackbookHub onBack={() => setSubTab('main')} lang="EN" />;
  }

  if (subTab === 'comprehension') {
    return (
      <div className="flex flex-col gap-5 p-4 pb-24 max-w-4xl mx-auto w-full text-left">
        <div className="flex items-center gap-3 bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-4 shadow-sm">
          <button onClick={() => setSubTab('main')} className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E]">
            <ArrowLeft className="w-5 h-5 text-[#1E1E1E]" />
          </button>
          <div>
            <h2 className="text-base font-black text-[#1E1E1E]">Comprehension Hub (RC, Cloze, Para Jumbles)</h2>
            <p className="bengali-text text-xs text-gray-600 font-bold">রিডিং কমপ্রিহেনশন, ক্লোজ টেস্ট ও প্যারা জাম্বলস</p>
          </div>
        </div>

        {COMPREHENSION_SETS.map((comp) => (
          <div key={comp.id} className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <h3 className="text-base font-black text-[#1E1E1E]">{comp.title}</h3>
            <p className="bengali-text text-xs font-bold text-gray-600">{comp.bengaliTitle}</p>
            <div className="p-4 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-xs font-medium leading-relaxed">
              <p>{comp.passage}</p>
              <p className="bengali-text text-gray-700 mt-2"><strong>বাংলা অনুবাদ:</strong> {comp.passageBengali}</p>
            </div>
            <button
              onClick={onOpenPyqBank}
              className="py-2.5 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E]"
            >
              Start Practice Set &rarr;
            </button>
          </div>
        ))}
      </div>
    );
  }

  if (subTab === 'papers') {
    return (
      <div className="flex flex-col gap-5 p-4 pb-24 max-w-4xl mx-auto w-full text-left">
        <div className="flex items-center gap-3 bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-4 shadow-sm">
          <button onClick={() => setSubTab('main')} className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E]">
            <ArrowLeft className="w-5 h-5 text-[#1E1E1E]" />
          </button>
          <div>
            <h2 className="text-base font-black text-[#1E1E1E]">SSC (2025-26) & WBP/KP Exam Papers</h2>
            <p className="bengali-text text-xs text-gray-600 font-bold">এসএসসি ও ডব্লিউবিপি পূর্ববর্তী বছরের অফিশিয়াল প্রশ্নপত্র</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'SSC CGL 2024 Tier-1 Official Paper', exam: 'SSC CGL', count: '100 Qs' },
            { title: 'WBP SI 2024 Preliminary Official Paper', exam: 'WBP SI', count: '100 Qs' },
            { title: 'SSC CHSL 2024 English PYQ Set', exam: 'SSC CHSL', count: '25 Qs' },
            { title: 'Kolkata Police Constable 2024 Paper', exam: 'KP', count: '85 Qs' }
          ].map((p, idx) => (
            <div key={idx} onClick={onOpenPyqBank} className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm cursor-pointer hover:bg-yellow-50 transition-colors">
              <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-lg bg-amber-100 border border-[#1E1E1E]">{p.exam}</span>
              <h3 className="text-sm font-black text-[#1E1E1E] mt-2">{p.title}</h3>
              <p className="text-xs text-gray-600 mt-1">{p.count} · Complete Bilingual Solutions</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4 pb-24 max-w-4xl mx-auto w-full text-left">
      <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 border-2 border-[#1E1E1E] flex items-center justify-center text-amber-800">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black text-[#1E1E1E]">ExamMaster Blackbook Study Hub</h2>
            <p className="bengali-text text-xs text-gray-600 font-bold">ব্ল্যাকবুক স্টাডি ও কুইজ স্যুট (ইংরেজি ও বাংলা)</p>
          </div>
        </div>
      </div>

      {/* 3 Main Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          onClick={() => setSubTab('blackbook')}
          className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-amber-100 border border-[#1E1E1E]">10 Categories</span>
            <h3 className="text-lg font-black text-[#1E1E1E] mt-3 group-hover:text-blue-600">Blackbook Vocab & Grammar Hub</h3>
            <p className="bengali-text text-xs font-bold text-gray-600 mt-0.5">১. ভোকাবুলারি ও ব্যাকরণ (প্যাক ১-১০)</p>
            <p className="text-xs text-gray-700 mt-2">Packs 1-10, Flashcards, Spelling Practice, and Customizable Pack Quizzes.</p>
          </div>
          <div className="flex items-center justify-between mt-4 pt-3 border-t-2 border-gray-100 text-xs font-bold">
            <span>Open Blackbook Hub</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        <div
          onClick={() => setSubTab('comprehension')}
          className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-purple-100 border border-[#1E1E1E]">RC & Cloze</span>
            <h3 className="text-lg font-black text-[#1E1E1E] mt-3 group-hover:text-blue-600">Comprehension Hub</h3>
            <p className="bengali-text text-xs font-bold text-gray-600 mt-0.5">রিডিং কমপ্রিহেনশন ও ক্লোজ টেস্ট</p>
            <p className="text-xs text-gray-700 mt-2">Interactive practice sets with instant Green/Red option feedback.</p>
          </div>
          <div className="flex items-center justify-between mt-4 pt-3 border-t-2 border-gray-100 text-xs font-bold">
            <span>Open Comprehension</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        <div
          onClick={() => setSubTab('papers')}
          className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-rose-100 border border-[#1E1E1E]">2025-26 PYQs</span>
            <h3 className="text-lg font-black text-[#1E1E1E] mt-3 group-hover:text-blue-600">Exam Papers Hub</h3>
            <p className="bengali-text text-xs font-bold text-gray-600 mt-0.5">এসএসসি ও ডব্লিউবিপি প্রশ্নপত্র</p>
            <p className="text-xs text-gray-700 mt-2">SSC CGL, CHSL, WBP SI & Constable authentic exam papers.</p>
          </div>
          <div className="flex items-center justify-between mt-4 pt-3 border-t-2 border-gray-100 text-xs font-bold">
            <span>Open Exam Papers</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

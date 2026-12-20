import React, { useState } from 'react';
import { 
  Sparkles, Award, FileText, ArrowRight, Play, 
  RotateCcw, Flame, Compass, BookMarked, Layers, Shield, Zap
} from 'lucide-react';
import type { TabType, WordOfTheDay } from '../types';
import { WORD_OF_THE_DAY, EXAM_QUIZZES, STUDY_MODULES } from '../data/pyqData';

interface HomeDashboardProps {
  setActiveTab: (tab: TabType) => void;
  onOpenEditorial: () => void;
  onOpenPdfTools: () => void;
  onOpenPyqBank: () => void;
  lang: 'EN' | 'BN';
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  setActiveTab,
  onOpenEditorial,
  onOpenPdfTools,
  onOpenPyqBank,
  lang
}) => {
  const [wotdMode, setWotdMode] = useState<'word' | 'idiom'>('word');
  const [wotdItem, setWotdItem] = useState<WordOfTheDay>(WORD_OF_THE_DAY);

  const toggleWotdMode = () => {
    if (wotdMode === 'word') {
      setWotdMode('idiom');
      setWotdItem({
        id: 'wotd-2',
        type: 'idiom',
        title: 'Bite the bullet',
        bengali: 'কঠিন পরিস্থিতির মুখোমুখি হওয়া',
        phonetic: '/baɪt ðə ˈbʊlɪt/',
        meaningEn: 'To force yourself to do something hard or unpleasant, or to be brave in a difficult situation.',
        meaningBn: 'কোনো কঠিন বা অপ্রীতিকর পরিস্থিতির সাহসের সাথে মুখোমুখি হওয়া।',
        exampleEn: 'I hate dental visits, but I have to bite the bullet.',
        exampleBn: 'ডাঁত তোলা বা ডেন্টিস্টের কাছে যাওয়া আমি অপছন্দ করি, তবুও সাহসের সাথে যেতে হবে।'
      });
    } else {
      setWotdMode('word');
      setWotdItem(WORD_OF_THE_DAY);
    }
  };

  return (
    <div className="flex flex-col gap-6 p-4 pb-20 max-w-4xl mx-auto w-full text-left">
      
      {/* 1. Quick Top Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={onOpenPyqBank}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFFFFF] border-2 border-[#1E1E1E] text-xs font-bold text-[#1E1E1E] whitespace-nowrap shadow-sm hover:bg-yellow-50 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>A-Z PYQs</span>
        </button>
        <button
          onClick={() => setActiveTab('study')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFFFFF] border-2 border-[#1E1E1E] text-xs font-bold text-[#1E1E1E] whitespace-nowrap shadow-sm hover:bg-yellow-50 transition-colors"
        >
          <BookMarked className="w-3.5 h-3.5 text-blue-600" />
          <span>Vocab Book</span>
        </button>
        <button
          onClick={() => setActiveTab('study')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFFFFF] border-2 border-[#1E1E1E] text-xs font-bold text-[#1E1E1E] whitespace-nowrap shadow-sm hover:bg-yellow-50 transition-colors"
        >
          <Layers className="w-3.5 h-3.5 text-emerald-600" />
          <span>Grammar</span>
        </button>
        <button
          onClick={onOpenEditorial}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFFFFF] border-2 border-[#1E1E1E] text-xs font-bold text-[#1E1E1E] whitespace-nowrap shadow-sm hover:bg-yellow-50 transition-colors"
        >
          <FileText className="w-3.5 h-3.5 text-purple-600" />
          <span>Editorials</span>
        </button>
        <button
          onClick={onOpenPdfTools}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFFFFF] border-2 border-[#1E1E1E] text-xs font-bold text-[#1E1E1E] whitespace-nowrap shadow-sm hover:bg-yellow-50 transition-colors"
        >
          <Shield className="w-3.5 h-3.5 text-rose-600" />
          <span>PDF Tools</span>
        </button>
      </div>

      {/* 2. Dark Navy Banner ("TODAY'S WORK · 1 STEP") */}
      <div className="bg-[#1E1E1E] text-[#FFFFFF] rounded-2xl p-5 border-2 border-[#1E1E1E] shadow-md flex items-center justify-between relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-4 translate-y-4">
          <Zap className="w-40 h-40" />
        </div>
        <div className="z-10 flex flex-col gap-1.5 max-w-[70%]">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-black text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
              TODAY'S WORK
            </span>
            <span className="text-xs text-gray-300 font-medium">· 1 STEP</span>
          </div>
          <h2 className="text-lg font-extrabold text-white tracking-tight">
            {lang === 'EN' ? 'Master Letter A-E PYQs & Vocabulary' : 'এ-ই অক্ষর পর্যন্ত পিওয়াইকিউ ও ভোকাবুলারি'}
          </h2>
          <p className="text-xs text-gray-300">
            {lang === 'EN' ? 'Complete 25 questions to maintain your 7-day streak.' : 'আপনার ৭ দিনের স্ট্রিক বজায় রাখতে ২৫টি প্রশ্ন সমাধান করুন।'}
          </p>
        </div>
        <div className="z-10 flex items-center gap-3">
          <div className="relative w-12 h-12 flex items-center justify-center rounded-full bg-gray-800 border-2 border-amber-400 text-amber-400 font-extrabold text-xs">
            75%
          </div>
          <button
            onClick={() => setActiveTab('study')}
            className="w-12 h-12 rounded-2xl bg-amber-400 text-[#1E1E1E] flex items-center justify-center hover:bg-amber-300 transition-transform active:scale-95 shadow-md"
            title="Start Daily Work"
          >
            <Play className="w-5 h-5 fill-current" />
          </button>
        </div>
      </div>

      {/* 3. "My study" 4-icon grid */}
      <div className="grid grid-cols-4 gap-3">
        <button
          onClick={() => setActiveTab('saved')}
          className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-3 flex flex-col items-center justify-center text-center shadow-sm hover:bg-yellow-50 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-100 border-2 border-[#1E1E1E] flex items-center justify-center mb-1.5 text-purple-700">
            <RotateCcw className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold text-[#1E1E1E]">My Revision</span>
        </button>

        <button
          onClick={() => setActiveTab('quiz')}
          className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-3 flex flex-col items-center justify-center text-center shadow-sm hover:bg-yellow-50 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-100 border-2 border-[#1E1E1E] flex items-center justify-center mb-1.5 text-amber-700">
            <Flame className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold text-[#1E1E1E]">Daily Challenge</span>
        </button>

        <button
          onClick={() => setActiveTab('study')}
          className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-3 flex flex-col items-center justify-center text-center shadow-sm hover:bg-yellow-50 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-100 border-2 border-[#1E1E1E] flex items-center justify-center mb-1.5 text-blue-700">
            <Compass className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold text-[#1E1E1E]">Continue</span>
        </button>

        <button
          onClick={() => setActiveTab('saved')}
          className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-3 flex flex-col items-center justify-center text-center shadow-sm hover:bg-yellow-50 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-100 border-2 border-[#1E1E1E] flex items-center justify-center mb-1.5 text-emerald-700">
            <Award className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold text-[#1E1E1E]">Quiz History</span>
        </button>
      </div>

      {/* 4. "Word of the Day" card with Word/Idioms toggle */}
      <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3 pb-2 border-b-2 border-gray-100">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
            <h3 className="text-sm font-extrabold text-[#1E1E1E] uppercase tracking-wider">
              {wotdMode === 'word' ? 'Word of the Day' : 'Idiom of the Day'}
            </h3>
          </div>
          <button
            onClick={toggleWotdMode}
            className="text-xs font-bold px-3 py-1 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-[#1E1E1E] hover:bg-gray-100 transition-colors"
          >
            Toggle: {wotdMode === 'word' ? 'Idiom' : 'Word'}
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2">
              <h4 className="text-xl font-black text-[#1E1E1E]">{wotdItem.title}</h4>
              <span className="text-xs font-bold text-gray-500">{wotdItem.phonetic}</span>
              <span className="bengali-text text-sm font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
                {wotdItem.bengali}
              </span>
            </div>
            <p className="text-sm text-gray-700 font-medium mt-1">
              {lang === 'EN' ? wotdItem.meaningEn : wotdItem.meaningBn}
            </p>
            <p className="text-xs text-gray-500 italic mt-1 bg-[#F9F8F4] p-2 rounded-xl border border-gray-200">
              "{wotdItem.exampleEn}" — <span className="bengali-text">{wotdItem.exampleBn}</span>
            </p>
          </div>

          <button
            onClick={() => setActiveTab('study')}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1E1E1E] text-[#FFFFFF] text-xs font-bold hover:bg-opacity-95 transition-transform active:scale-95 shrink-0 border-2 border-[#1E1E1E]"
          >
            <span>Tap to learn</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 5. Main "ExamMaster Book" 2x2 grid */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-black text-[#1E1E1E] uppercase tracking-tight">
            {lang === 'EN' ? 'ExamMaster Book & Study Modules' : 'এক্সামমাস্টার বুক ও স্টাডি মডিউল'}
          </h3>
          <button
            onClick={() => setActiveTab('study')}
            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STUDY_MODULES.map((mod) => (
            <div
              key={mod.id}
              onClick={() => {
                setActiveTab('study');
              }}
              className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-xl bg-amber-100 border border-[#1E1E1E] text-[#1E1E1E]">
                    {mod.badge}
                  </span>
                  <span className="text-xs font-bold text-gray-500">{mod.count}</span>
                </div>
                <h4 className="text-base font-black text-[#1E1E1E] group-hover:text-blue-600 transition-colors">
                  {mod.title}
                </h4>
                <p className="bengali-text text-xs font-bold text-gray-600 mt-0.5">
                  {mod.bengaliTitle}
                </p>
                <p className="text-xs text-gray-600 mt-2 line-clamp-2">
                  {mod.description}
                </p>
              </div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t-2 border-gray-100">
                <span className="text-xs font-bold text-[#1E1E1E]">Open Module</span>
                <div className="w-8 h-8 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] flex items-center justify-center group-hover:bg-[#1E1E1E] group-hover:text-[#FFFFFF] transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. "Exam-wise quizzes" grid */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-black text-[#1E1E1E] uppercase tracking-tight">
            {lang === 'EN' ? 'Exam-wise Quizzes & Mock Tests' : 'পরীক্ষাভিত্তিক কুইজ ও মক টেস্ট'}
          </h3>
          <button
            onClick={() => setActiveTab('quiz')}
            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>All Quizzes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {EXAM_QUIZZES.slice(0, 8).map((quiz) => (
            <div
              key={quiz.id}
              onClick={() => setActiveTab('quiz')}
              className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-3.5 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-lg bg-[#F9F8F4] border border-[#1E1E1E] text-[#1E1E1E]">
                  {quiz.exam}
                </span>
                <h4 className="text-xs font-black text-[#1E1E1E] mt-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {quiz.title}
                </h4>
              </div>
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100 text-[11px] font-bold text-gray-600">
                <span>{quiz.questionsCount} Qs</span>
                <span className="text-emerald-700 font-extrabold">{quiz.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

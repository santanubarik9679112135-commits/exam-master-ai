import React, { useState } from 'react';
import { BookmarkCheck, RotateCcw, Trash2 } from 'lucide-react';
import type { Question } from '../types';
import { INITIAL_QUESTIONS } from '../data/pyqData';

interface SavedTabProps {
  mistakes: string[];
  setMistakes: React.Dispatch<React.SetStateAction<string[]>>;
  bookmarks: string[];
  setBookmarks: React.Dispatch<React.SetStateAction<string[]>>;
  lang: 'EN' | 'BN';
}

export const SavedTab: React.FC<SavedTabProps> = ({
  mistakes,
  setMistakes,
  bookmarks,
  setBookmarks,
  lang
}) => {
  const [activeTab, setActiveTab] = useState<'mistakes' | 'bookmarks'>('mistakes');

  const allQuestions: Question[] = (() => {
    const saved = localStorage.getItem('exam_master_pyqs');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return INITIAL_QUESTIONS; }
    }
    return INITIAL_QUESTIONS;
  })();

  const mistakeQuestions = allQuestions.filter(q => mistakes.includes(q.id));
  const bookmarkQuestions = allQuestions.filter(q => bookmarks.includes(q.id));

  const clearMistakes = () => {
    setMistakes([]);
    localStorage.removeItem('exam_master_mistakes');
  };

  const clearBookmarks = () => {
    setBookmarks([]);
    localStorage.removeItem('exam_master_bookmarks');
  };

  const displayList = activeTab === 'mistakes' ? mistakeQuestions : bookmarkQuestions;

  return (
    <div className="flex flex-col gap-5 p-4 pb-24 max-w-4xl mx-auto w-full text-left">
      <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 border-2 border-[#1E1E1E] flex items-center justify-center text-purple-700">
              <BookmarkCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-[#1E1E1E]">
                {lang === 'EN' ? 'Saved · Mistake Bank & Bookmarks' : 'সংরক্ষিত প্রশ্ন ও ভুল ব্যাংক'}
              </h2>
              <p className="bengali-text text-xs text-gray-600 font-bold">
                আপনার ভুল হওয়া প্রশ্ন ও বুকমার্ক করা গুরুত্বপূর্ণ প্রশ্নসমূহ
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('mistakes')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black border-2 transition-colors ${
                activeTab === 'mistakes'
                  ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]'
                  : 'bg-[#F9F8F4] text-[#1E1E1E] border-[#1E1E1E] hover:bg-gray-100'
              }`}
            >
              Mistakes ({mistakeQuestions.length})
            </button>
            <button
              onClick={() => setActiveTab('bookmarks')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black border-2 transition-colors ${
                activeTab === 'bookmarks'
                  ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]'
                  : 'bg-[#F9F8F4] text-[#1E1E1E] border-[#1E1E1E] hover:bg-gray-100'
              }`}
            >
              Bookmarks ({bookmarkQuestions.length})
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-gray-600">
          Showing {displayList.length} saved {activeTab === 'mistakes' ? 'mistake questions' : 'bookmarked questions'}
        </span>
        {displayList.length > 0 && (
          <button
            onClick={activeTab === 'mistakes' ? clearMistakes : clearBookmarks}
            className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All {activeTab === 'mistakes' ? 'Mistakes' : 'Bookmarks'}</span>
          </button>
        )}
      </div>

      <div className="flex flex-col gap-4">
        {displayList.length === 0 ? (
          <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-10 text-center">
            <RotateCcw className="w-10 h-10 mx-auto text-gray-400 mb-3" />
            <h3 className="text-base font-bold text-[#1E1E1E]">
              No {activeTab === 'mistakes' ? 'mistakes recorded yet!' : 'bookmarks added yet!'}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              {activeTab === 'mistakes' 
                ? 'When you tap a wrong option in the A-to-Z PYQ Bank, it is automatically saved here for revision.' 
                : 'Tap the bookmark icon on any question in the PYQ Bank to save it here.'}
            </p>
          </div>
        ) : (
          displayList.map((q, idx) => (
            <div key={q.id} className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="bg-amber-100 text-[#1E1E1E] border border-[#1E1E1E] text-[10px] font-extrabold px-2.5 py-0.5 rounded-lg">
                  {q.examTag}
                </span>
                <span className="bg-[#1E1E1E] text-[#FFFFFF] text-[10px] font-extrabold px-2 py-0.5 rounded-lg">
                  Letter: {q.letter}
                </span>
              </div>
              <h3 className="text-sm md:text-base font-black text-[#1E1E1E]">
                {idx + 1}. {q.questionText}
              </h3>
              <p className="bengali-text text-xs font-bold text-gray-700">
                {q.questionBengali}
              </p>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-600 text-emerald-950 text-xs font-medium">
                <strong>Correct Answer:</strong> Option ({q.correctAnswer}) · <span className="bengali-text">সঠিক উত্তর ({q.correctAnswer})</span>
                <p className="mt-1"><strong>Explanation:</strong> {q.explanationEn}</p>
                <p className="bengali-text mt-0.5 font-bold"><strong>ব্যাখ্যা:</strong> {q.explanationBn}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

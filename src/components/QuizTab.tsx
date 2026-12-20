import React, { useState } from 'react';
import { Award, Play, Clock } from 'lucide-react';
import { EXAM_QUIZZES } from '../data/pyqData';
import type { ExamQuizItem } from '../types';

interface QuizTabProps {
  lang: 'EN' | 'BN';
}

export const QuizTab: React.FC<QuizTabProps> = ({ lang }) => {
  const [activeQuiz, setActiveQuiz] = useState<ExamQuizItem | null>(null);
  const [quizStarted, setQuizStarted] = useState<boolean>(false);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const startQuiz = (quiz: ExamQuizItem) => {
    setActiveQuiz(quiz);
    setQuizStarted(true);
    setCurrentQIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setIsFinished(false);
  };

  const sampleMockQuestions = [
    {
      q: 'Choose the correct synonym of "AMBIGUOUS".',
      options: ['Clear', 'Vague', 'Definite', 'Explicit'],
      answer: 'Vague',
      exp: 'Ambiguous means open to more than one interpretation; having a double meaning (Vague).'
    },
    {
      q: 'Find the correctly spelt word.',
      options: ['Lieutenant', 'Lievtenant', 'Lutenent', 'Leutinent'],
      answer: 'Lieutenant',
      exp: 'Lieutenant spelling is L-I-U-T-E-N-A-N-T.'
    },
    {
      q: 'Identify the passive voice: "The teacher punished the naughty boy."',
      options: [
        'The naughty boy was punished by the teacher.',
        'The naughty boy is punished by the teacher.',
        'The naughty boy has been punished.',
        'The teacher was punished by the boy.'
      ],
      answer: 'The naughty boy was punished by the teacher.',
      exp: 'Past simple active "punished" becomes was/were + punished in passive voice.'
    }
  ];

  if (quizStarted && activeQuiz) {
    const qObj = sampleMockQuestions[currentQIndex % sampleMockQuestions.length];

    return (
      <div className="flex flex-col gap-5 p-4 pb-24 max-w-2xl mx-auto w-full text-left">
        <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3 pb-2 border-b-2 border-gray-100">
            <span className="bg-amber-400 text-black text-xs font-black px-2.5 py-1 rounded-lg">
              {activeQuiz.exam} Mock Test
            </span>
            <span className="text-xs font-bold text-gray-600">
              Question {currentQIndex + 1} of {activeQuiz.questionsCount}
            </span>
          </div>

          <h3 className="text-base font-black text-[#1E1E1E] mb-4">
            {qObj.q}
          </h3>

          <div className="flex flex-col gap-2.5">
            {qObj.options.map((opt, idx) => {
              const isSelected = selectedOpt === opt;
              const isCorrect = opt === qObj.answer;

              let style = 'bg-[#FFFFFF] border-2 border-[#1E1E1E] text-[#1E1E1E] hover:bg-gray-50';
              if (selectedOpt) {
                if (isCorrect) style = 'bg-emerald-100 border-2 border-emerald-600 text-emerald-950 font-bold';
                else if (isSelected) style = 'bg-rose-100 border-2 border-rose-600 text-rose-950 font-bold';
              }

              return (
                <button
                  key={idx}
                  disabled={!!selectedOpt}
                  onClick={() => {
                    setSelectedOpt(opt);
                    if (opt === qObj.answer) setScore(prev => prev + 1);
                  }}
                  className={`p-3.5 rounded-xl text-xs font-bold text-left transition-all ${style}`}
                >
                  {String.fromCharCode(65 + idx)}. {opt}
                </button>
              );
            })}
          </div>

          {selectedOpt && (
            <div className="mt-4 p-4 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E]">
              <p className="text-xs font-bold text-[#1E1E1E]">Explanation: {qObj.exp}</p>
              <button
                onClick={() => {
                  if (currentQIndex + 1 < activeQuiz.questionsCount) {
                    setCurrentQIndex(prev => prev + 1);
                    setSelectedOpt(null);
                  } else {
                    setIsFinished(true);
                  }
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold w-full hover:bg-opacity-90"
              >
                {currentQIndex + 1 < activeQuiz.questionsCount ? 'Next Question ->' : 'View Quiz Result'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (isFinished && activeQuiz) {
    return (
      <div className="flex flex-col gap-5 p-4 pb-24 max-w-xl mx-auto w-full text-center">
        <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-3xl p-8 shadow-md">
          <Award className="w-16 h-16 mx-auto text-amber-500 mb-3" />
          <h2 className="text-2xl font-black text-[#1E1E1E]">Quiz Completed!</h2>
          <p className="text-sm font-medium text-gray-600 mt-1">{activeQuiz.title}</p>
          
          <div className="my-6 p-4 rounded-2xl bg-[#F9F8F4] border-2 border-[#1E1E1E] inline-block">
            <span className="text-3xl font-black text-[#1E1E1E]">{score}</span>
            <span className="text-sm text-gray-500 font-bold"> / {activeQuiz.questionsCount}</span>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setQuizStarted(false)}
              className="px-5 py-2.5 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold hover:bg-opacity-90 border-2 border-[#1E1E1E]"
            >
              Back to Quizzes
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 p-4 pb-24 max-w-4xl mx-auto w-full text-left">
      <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 border-2 border-[#1E1E1E] flex items-center justify-center text-amber-700">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black text-[#1E1E1E]">
              {lang === 'EN' ? 'Exam-wise Quizzes & Mock Tests' : 'পরীক্ষাভিত্তিক কুইজ ও মক টেস্ট'}
            </h2>
            <p className="bengali-text text-xs text-gray-600 font-bold">
              এসএসসি সিজিএল, সিএইচএসএল, ডব্লিউবিপি এসআই ও কনস্টেবল মক টেস্ট
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EXAM_QUIZZES.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold px-3 py-1 rounded-xl bg-[#1E1E1E] text-[#FFFFFF]">
                  {quiz.exam}
                </span>
                <span className="text-xs font-bold text-gray-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {quiz.duration}
                </span>
              </div>
              <h3 className="text-base font-black text-[#1E1E1E]">{quiz.title}</h3>
              <p className="text-xs text-gray-600 mt-2">
                {quiz.questionsCount} Multiple Choice Questions with timer, instant score breakdown, and detailed solutions.
              </p>
            </div>

            <div className="flex items-center justify-between mt-5 pt-3 border-t-2 border-gray-100">
              <span className="text-xs font-extrabold text-emerald-700">Difficulty: {quiz.difficulty}</span>
              <button
                onClick={() => startQuiz(quiz)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E1E1E] text-[#FFFFFF] text-xs font-bold hover:bg-opacity-90 transition-transform active:scale-95 border-2 border-[#1E1E1E]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Quiz</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

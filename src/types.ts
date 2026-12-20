export type ExamType = 'All' | 'SSC' | 'WBP/KP' | 'CHSL' | 'MTS' | 'CPO' | 'Railway';

export interface Option {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  bengali: string;
}

export interface Question {
  id: string;
  letter: string; // 'A' - 'Z'
  examTag: string; // e.g. "SSC CGL 2023 PYQ", "WBP SI 2024 PYQ"
  questionText: string;
  questionBengali: string;
  options: Option[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanationEn: string;
  explanationBn: string;
  isBookmarked?: boolean;
  isMistake?: boolean;
  userAnswer?: 'A' | 'B' | 'C' | 'D';
  aiGenerated?: boolean;
}

export interface WordOfTheDay {
  id: string;
  type: 'word' | 'idiom';
  title: string;
  bengali: string;
  phonetic: string;
  meaningEn: string;
  meaningBn: string;
  exampleEn: string;
  exampleBn: string;
}

export interface StudyModuleItem {
  id: string;
  title: string;
  bengaliTitle: string;
  description: string;
  category: 'pyq' | 'vocab' | 'grammar' | 'comprehension' | 'papers';
  badge: string;
  count: string;
}

export interface ExamQuizItem {
  id: string;
  title: string;
  exam: string;
  questionsCount: number;
  duration: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface VocabCategory {
  id: string;
  title: string;
  bengaliTitle: string;
  count: string;
  iconName: string;
  items: { word: string; meaningEn: string; meaningBn: string; example: string }[];
}

export interface GrammarTopic {
  id: string;
  title: string;
  bengaliTitle: string;
  rules: { rule: string; bengali: string; example: string }[];
}

export interface ComprehensionItem {
  id: string;
  type: 'rc' | 'cloze' | 'paraJumble';
  title: string;
  bengaliTitle: string;
  passage: string;
  passageBengali: string;
  questions: Question[];
}

export interface EditorialItem {
  id: string;
  date: string;
  category: 'National' | 'Economy' | 'International' | 'Editorial';
  title: string;
  bengaliTitle: string;
  content: string;
  vocabList: { word: string; meaning: string }[];
  pills: string[];
}

export interface QuizHistoryRecord {
  id?: number;
  title: string;
  exam: string;
  score: number;
  total: number;
  date: string;
}

export type TabType = 'home' | 'study' | 'quiz' | 'saved' | 'profile';
export type StudySubTab = 'main' | 'vocab' | 'grammar' | 'comprehension' | 'papers' | 'editorial' | 'pdfTools';

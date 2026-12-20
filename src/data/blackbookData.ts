export interface BlackbookItem {
  id: string;
  category: string;
  packId: number;
  word: string;
  bengali: string;
  meaningEn: string;
  meaningBn: string;
  examFrequency: string; // e.g. "35x SSC CGL / WBP SI"
  exampleEn: string;
  exampleBn: string;
  synonyms?: { word: string; bengali: string; examTag: string }[];
  antonyms?: { word: string; bengali: string; examTag: string }[];
  ruleEn?: string;
  ruleBn?: string;
  trickEn?: string;
  trickBn?: string;
  trapEn?: string;
  trapBn?: string;
  spellingOptions?: { id: 'A' | 'B' | 'C' | 'D'; text: string; isCorrect: boolean }[];
}

export interface PackInfo {
  packId: number;
  title: string;
  bengaliTitle: string;
  status: 'Seen' | 'In progress' | 'Mastered';
  itemCount: number;
}

export const CATEGORY_LIST = [
  { id: 'ows', title: 'One-Word Substitution', bengaliTitle: 'এক কথায় প্রকাশ' },
  { id: 'idioms', title: 'Idioms & Phrases', bengaliTitle: 'বাগধারা ও প্রবচন' },
  { id: 'syno-anto', title: 'Synonyms & Antonyms', bengaliTitle: 'সমার্থক ও বিপরীতার্থক শব্দ' },
  { id: 'spelling', title: 'Spelling Rules', bengaliTitle: 'বানান সংশোধন' },
  { id: 'homonyms', title: 'Homonyms & Confusables', bengaliTitle: 'একই উচ্চারণযুক্ত ভিন্নার্থক শব্দ' },
  { id: 'proverbs', title: 'Proverbs', bengaliTitle: 'প্রবাদ-প্রবচন' },
  { id: 'phrasal', title: 'Phrasal Verbs', bengaliTitle: 'ফ্রেজাল ভার্ব' },
  { id: 'roots', title: 'Root Words', bengaliTitle: 'রুট ওয়ার্ড ও প্রিফিক্স' },
  { id: 'foreign', title: 'Foreign Words', bengaliTitle: 'বিদেশী শব্দ (Latin/French)' },
  { id: 'grammar', title: 'Grammar Rules', bengaliTitle: 'ব্যাকরণ নিয়ম ও প্রয়োগ' }
];

export const INITIAL_BLACKBOOK_ITEMS: BlackbookItem[] = [
  // --- OWS Pack 1 ---
  {
    id: 'ows-1-1',
    category: 'ows',
    packId: 1,
    word: 'Bibliophile',
    bengali: 'বইপ্রেমী',
    meaningEn: 'A person who collects or has a great love of books.',
    meaningBn: 'যে ব্যক্তি বই সংগ্রহ করেন বা বই ভালোবাসেন।',
    examFrequency: '42x SSC CGL / WBP SI PYQ',
    exampleEn: 'Being a true bibliophile, his room is filled with thousands of books.',
    exampleBn: 'একজন প্রকৃত বইপ্রেমী হিসেবে তার ঘর হাজার হাজার বইয়ে ভর্তি।',
    synonyms: [{ word: 'Bookworm', bengali: 'পড়ুয়া', examTag: 'SSC 2023' }],
    antonyms: [{ word: 'Philistine', bengali: 'সাহিত্যবিমুখ ব্যক্তি', examTag: 'SSC 2022' }],
    ruleEn: 'Root word "Biblio" means book, "phile" means loving.',
    ruleBn: 'রুট শব্দ "Biblio" মানে বই, এবং "phile" মানে ভালোবাসা।',
    trickEn: 'Biblio (Book) + Phile (Love) = Book lover.',
    trickBn: 'Biblio (বই) + Phile (ভালোবাসা) = বইপ্রেমী।'
  },
  {
    id: 'ows-1-2',
    category: 'ows',
    packId: 1,
    word: 'Panacea',
    bengali: 'সর্বরোগহর ওষুধ',
    meaningEn: 'A solution or remedy for all difficulties or diseases.',
    meaningBn: 'সমস্ত রোগ বা সমস্যার একক সমাধান বা অব্যর্থ ওষুধ।',
    examFrequency: '38x SSC CHSL / WBP Constable',
    exampleEn: 'There is no simple panacea for complex economic inflation.',
    exampleBn: 'জটিল অর্থনৈতিক মুদ্রাস্ফীতির কোনো সহজ অব্যর্থ সমাধান নেই।',
    synonyms: [{ word: 'Cure-all', bengali: 'সর্বনাশক প্রতিষেধক', examTag: 'WBP SI' }],
    antonyms: [{ word: 'Disease', bengali: 'রোগ', examTag: 'MTS' }],
    ruleEn: 'Derived from Greek goddess of healing, Panakeia.',
    ruleBn: 'গ্রিক নিরাময়ের দেবী প্যানাকেইয়া থেকে শব্দটি এসেছে।',
    trickEn: 'Pan (All) + Acea (Cure) = Cures all problems.',
    trickBn: 'Pan (সব) + Acea (নিরাময়) = সব সমস্যার সমাধান।'
  },
  {
    id: 'ows-1-3',
    category: 'ows',
    packId: 1,
    word: 'Omnipotent',
    bengali: 'সর্বশক্তিমান',
    meaningEn: 'Having unlimited power; able to do anything.',
    meaningBn: 'অসীম ক্ষমতার অধিকারী যিনি সবকিছু করতে পারেন।',
    examFrequency: '29x SSC CPO / WBP SI',
    exampleEn: 'Ancient emperors often claimed omnipotent authority over citizens.',
    exampleBn: 'প্রাচীন সম্রাটরা প্রায়শই নাগরিকদের ওপর সর্বশক্তিমান ক্ষমতার দাবি করতেন।',
    synonyms: [{ word: 'Almighty', bengali: 'সর্বশক্তিমান', examTag: 'SSC' }],
    antonyms: [{ word: 'Powerless', bengali: 'ক্ষমতাহীন', examTag: 'MTS' }],
    ruleEn: 'Omni (all) + potent (powerful).',
    ruleBn: 'Omni (সব) + potent (শক্তিশালী)।',
    trickEn: 'Omni = All, Potent = Power.',
    trickBn: 'Omni = সব, Potent = ক্ষমতা।'
  },

  // --- IDIOMS Pack 1 ---
  {
    id: 'idioms-1-1',
    category: 'idioms',
    packId: 1,
    word: 'A Blessing in Disguise',
    bengali: 'অভিশাপের মধ্যে আশীর্বাদ',
    meaningEn: 'A good thing that seemed bad or unlucky at first.',
    meaningBn: 'এমন একটি ভালো ঘটনা যা প্রথমে খারাপ বা দুর্ভাগ্যজনক বলে মনে হয়েছিল।',
    examFrequency: '50x SSC CGL / WBP Constable',
    exampleEn: 'Missing that delayed flight turned out to be a blessing in disguise.',
    exampleBn: 'বিলম্বিত ফ্লাইটটি মিস করা শেষ পর্যন্ত একটি আশীর্বাদ বলে প্রমাণিত হয়েছিল।',
    synonyms: [{ word: 'Hidden blessing', bengali: 'লুকানো আশীর্বাদ', examTag: 'CHSL' }],
    antonyms: [{ word: 'Misfortune', bengali: 'দুর্ভাগ্য', examTag: 'MTS' }],
    ruleEn: 'Used when an apparent setback brings unexpected positive results.',
    ruleBn: 'যখন আপাত ক্ষতি অপ্রত্যাশিত ইতিবাচক ফল বয়ে আনে তখন এটি ব্যবহৃত হয়।',
    trickEn: 'Disguise means hiding; a blessing hidden behind bad luck.',
    trickBn: 'Disguise মানে লুকিয়ে থাকা; খারাপ ভাগ্যের আড়ালে লুকিয়ে থাকা আশীর্বাদ।'
  },

  // --- SPELLING Pack 1 ---
  {
    id: 'spelling-1-1',
    category: 'spelling',
    packId: 1,
    word: 'Lieutenant',
    bengali: 'লেফটেন্যান্ট',
    meaningEn: 'A deputy or substitute officer; military rank.',
    meaningBn: 'সেনাবাহিনীর একটি কমিশনড পদ বা অফিসার।',
    examFrequency: '45x SSC CGL / WBP SI PYQ',
    exampleEn: 'He was promoted to the rank of Lieutenant in the forces.',
    exampleBn: 'তিনি বাহিনীতে লেফটেন্যান্ট পদে উন্নীত হন।',
    spellingOptions: [
      { id: 'A', text: 'Lieutenant', isCorrect: true },
      { id: 'B', text: 'Lievtenant', isCorrect: false },
      { id: 'C', text: 'Lutenent', isCorrect: false },
      { id: 'D', text: 'Leutinent', isCorrect: false }
    ],
    ruleEn: 'Mnemonic trick: "Lieu - tenant" -> In lieu of tenant.',
    ruleBn: 'মনে রাখার ট্রিক: "Lieu - tenant" (ভাড়ার পরিবর্তে)।',
    trickEn: 'L-I-U-T-E-N-A-N-T. Notice the "lieu" prefix.',
    trickBn: 'বানান: L-I-U-T-E-N-A-N-T। "lieu" অংশটি মনে রাখুন।',
    trapEn: 'Students often misspell with "v" instead of "u" (Lievtenant).',
    trapBn: 'ছাত্ররা প্রায়শই "u"-এর জায়গায় "v" লিখে ভুল করে (Lievtenant)।'
  }
];

export const INITIAL_PACKS: PackInfo[] = [
  { packId: 1, title: 'Pack 1: High-Yield Essentials', bengaliTitle: 'প্যাক ১: পরীক্ষামূলক গুরুত্বপূর্ণ প্রশ্ন', status: 'In progress', itemCount: 20 },
  { packId: 2, title: 'Pack 2: Advanced SSC PYQs', bengaliTitle: 'প্যাক ২: অ্যাডভান্সড এসএসসি পিওয়াইকিউ', status: 'Seen', itemCount: 20 },
  { packId: 3, title: 'Pack 3: West Bengal Police Special', bengaliTitle: 'প্যাক ৩: ডব্লিউবিপি স্পেশাল ভোকাবুলারি', status: 'Seen', itemCount: 20 },
  { packId: 4, title: 'Pack 4: Master Marathon Set', bengaliTitle: 'প্যাক ৪: মাস্টার ম্যারাথন সেট', status: 'Seen', itemCount: 20 },
  { packId: 5, title: 'Pack 5: Expert Challenge Pack', bengaliTitle: 'প্যাক ৫: এক্সপার্ট চ্যালেঞ্জ প্যাক', status: 'Seen', itemCount: 20 }
];

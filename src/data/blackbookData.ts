export interface BlackbookItem {
  id: string;
  category: string; // ows, idioms, syno-anto, spelling, phrasal, homonyms
  letter: string; // 'A' to 'Z'
  packId: number;
  word: string;
  bengali: string;
  pos: string; // NOUN, VERB, IDIOM, ADJ
  phonetic: string;
  meaningEn: string;
  meaningBn: string;
  examFrequency: string;
  thumbnailUrl: string;
  exampleEn: string;
  exampleBn: string;
  pictureItUrl: string;
  pictureItStoryBn: string;
  synonyms: { word: string; bengali: string; examTag: string }[];
  antonyms: { word: string; bengali: string; examTag: string }[];
  usageEn: string;
  usageBn: string;
  mnemonicBn: string;
  etymologyEn: string;
  etymologyBn: string;
  trapEn: string;
  trapBn: string;
  status: 'New' | 'Seen' | 'Mastered';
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
  { id: 'phrasal', title: 'Phrasal Verbs', bengaliTitle: 'ফ্রেজাল ভার্ব' },
  { id: 'homonyms', title: 'Homonyms & Confusables', bengaliTitle: 'একই উচ্চারণযুক্ত ভিন্নার্থক শব্দ' }
];

export const AUTHENTIC_VOCAB_ITEMS: BlackbookItem[] = [
  // --- OWS ---
  {
    id: 'ows-b-1',
    category: 'ows',
    letter: 'B',
    packId: 1,
    word: 'Bibliophile',
    bengali: 'বইপ্রেমী',
    pos: 'NOUN',
    phonetic: '/ˈbɪblioʊˌfaɪl/',
    meaningEn: 'A person who collects or has a great love of books.',
    meaningBn: 'যে ব্যক্তি বই সংগ্রহ করেন বা বই ভালোবাসেন।',
    examFrequency: '42x SSC CGL / WBP SI PYQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400',
    exampleEn: 'Being a true bibliophile, his study room is lined with antique books.',
    exampleBn: 'একজন প্রকৃত বইপ্রেমী হিসেবে তার পড়ার ঘর প্রাচীন বইয়ে সাজানো।',
    pictureItUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600',
    pictureItStoryBn: 'দৃশ্যকল্প: একজন মানুষ প্রাচীন লাইব্রেরিতে শত শত বই বুকে জড়িয়ে ধরে আছেন। বাইবলিও (বই) + ফাইল (প্রেম)।',
    synonyms: [
      { word: 'Bookworm', bengali: 'পড়ুয়া', examTag: 'SSC CGL 2023' },
      { word: 'Scholar', bengali: 'পণ্ডিত ব্যক্তি', examTag: 'WBP SI 2022' },
      { word: 'Literary enthusiast', bengali: 'সাহিত্যপ্রেমী', examTag: 'CHSL 2024' }
    ],
    antonyms: [
      { word: 'Philistine', bengali: 'সাহিত্যবিমুখ ব্যক্তি', examTag: 'SSC CGL 2023' },
      { word: 'Illiterate', bengali: 'নিরক্ষর', examTag: 'MTS 2022' },
      { word: 'Ignorant', bengali: 'অজ্ঞ', examTag: 'WBP Constable' }
    ],
    usageEn: 'Used in one-word substitution questions in SSC and state police exams.',
    usageBn: 'এসএসসি এবং রাজ্য পুলিশ পরীক্ষায় এক কথায় প্রকাশের প্রশ্নে ব্যবহৃত হয়।',
    mnemonicBn: 'বই (Biblio) পড়ার ফাইল (Phile) যার আছে সেই তো Bibliophile!',
    etymologyEn: 'From Greek biblion (book) + philein (to love).',
    etymologyBn: 'গ্রিক শব্দ biblion (বই) এবং philein (ভালোবাসা) থেকে আগত।',
    trapEn: 'Do not confuse with bibliography (list of books).',
    trapBn: 'bibliography (গ্রন্থপঞ্জি)-র সাথে গুলিয়ে ফেলবেন না।',
    status: 'Seen'
  },
  {
    id: 'ows-p-1',
    category: 'ows',
    letter: 'P',
    packId: 1,
    word: 'Panacea',
    bengali: 'সর্বরোগহর ওষুধ',
    pos: 'NOUN',
    phonetic: '/ˌpænəˈsiːə/',
    meaningEn: 'A solution or remedy for all difficulties or diseases.',
    meaningBn: 'সমস্ত রোগ বা সমস্যার একক সমাধান বা অব্যর্থ ওষুধ।',
    examFrequency: '38x SSC CHSL / WBP Constable',
    thumbnailUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400',
    exampleEn: 'There is no simple panacea for complex economic inflation.',
    exampleBn: 'জটিল অর্থনৈতিক মুদ্রাস্ফীতির কোনো সহজ অব্যর্থ সমাধান নেই।',
    pictureItUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600',
    pictureItStoryBn: 'দৃশ্যকল্প: একটি জাদুকরি ওষুধের শিশি যার চারপাশ থেকে সোনালী আলো ছড়িয়ে পড়ছে এবং সমস্ত রোগ নিরাময় হচ্ছে।',
    synonyms: [
      { word: 'Cure-all', bengali: 'অব্যর্থ প্রতিষেধক', examTag: 'WBP SI' },
      { word: 'Elixir', bengali: 'অমৃত বা মহৌষধ', examTag: 'SSC 2023' },
      { word: 'Nostrum', bengali: 'হাতুড়ে ওষুধ', examTag: 'CHSL' }
    ],
    antonyms: [
      { word: 'Disease', bengali: 'রোগ বা ব্যাধি', examTag: 'MTS' },
      { word: 'Poison', bengali: 'বিষ', examTag: 'CPO' },
      { word: 'Toxin', bengali: 'টক্সিন', examTag: 'WBP' }
    ],
    usageEn: 'Frequently tested in SSC vocabulary and substitution tests.',
    usageBn: 'এসএসসি ভোকাবুলারি ও সাবস্টিটিউশন পরীক্ষায় বারবার পরীক্ষিত।',
    mnemonicBn: 'Pan (সব) + Ace (সেরা) = সব রোগের সেরা সমাধান।',
    etymologyEn: 'Derived from Greek goddess of healing, Panakeia.',
    etymologyBn: 'গ্রিক নিরাময়ের দেবী প্যানাকেইয়া থেকে আগত।',
    trapEn: 'Spelling trap: watch out for single or double vowels.',
    trapBn: 'বানানের ভুল এড়াতে স্বরবর্ণ ঠিকভাবে খেয়াল রাখুন।',
    status: 'Seen'
  },

  // --- Idioms ---
  {
    id: 'idioms-b-1',
    category: 'idioms',
    letter: 'B',
    packId: 1,
    word: 'A bolt from the blue',
    bengali: 'বজ୍ରাঘাত বা আকস্মিক দুর্ভাগ্য',
    pos: 'IDIOM',
    phonetic: '/ə boʊlt frʌm ðə bluː/',
    meaningEn: 'A sudden and unexpected event or piece of news.',
    meaningBn: 'হঠাৎ ঘটে যাওয়া কোনো অপ্রত্যাশিত ঘটনা বা সংবাদ।',
    examFrequency: '50x SSC CGL / WBP SI PYQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400',
    exampleEn: 'His sudden resignation came like a bolt from the blue.',
    exampleBn: 'তার হঠাৎ পদত্যাগ বজ্রাঘাতের মতো অপ্রত্যাশিত ছিল।',
    pictureItUrl: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=600',
    pictureItStoryBn: 'দৃশ্যকল্প: পরিষ্কার নীল আকাশ থেকে হঠাৎ এক ঝলক মারাত্মক বজ্রপাত।',
    synonyms: [
      { word: 'Surprise', bengali: 'অবাক করা ঘটনা', examTag: 'SSC 2024' },
      { word: 'Shock', bengali: 'ধাক্কা', examTag: 'WBP SI' },
      { word: 'Revelation', bengali: 'অপ্রকাশিত সত্য', examTag: 'CHSL' }
    ],
    antonyms: [
      { word: 'Expected event', bengali: 'প্রত্যাশিত ঘটনা', examTag: 'MTS' },
      { word: 'Predictability', bengali: 'পূর্বাভাসযোগ্যতা', examTag: 'CPO' },
      { word: 'Normality', bengali: 'স্বাভাবিকতা', examTag: 'WBP' }
    ],
    usageEn: 'Used to describe shocking unexpected news in essays and exams.',
    usageBn: 'অপ্রত্যাশিত ও মর্মান্তিক সংবাদ বোঝাতে ব্যবহৃত হয়।',
    mnemonicBn: 'নীল আকাশ (Blue) থেকে বজ্রপাত (Bolt) পড়া মানেই আকস্মিক বিপদ!',
    etymologyEn: 'Refers to lightning striking from a clear blue sky without storm clouds.',
    etymologyBn: 'মেঘহীন পরিষ্কার আকাশ থেকে বজ্রপাত হওয়ার রূপক অর্থ।',
    trapEn: 'Do not confuse with blue blood (aristocracy).',
    trapBn: 'blue blood (অভিজাত বংশ)-র সাথে গুলিয়ে ফেলবেন না।',
    status: 'New'
  },
  {
    id: 'idioms-p-1',
    category: 'idioms',
    letter: 'P',
    packId: 1,
    word: 'Put up with',
    bengali: 'সহ্য করা বা মেনে নেওয়া',
    pos: 'PHRASAL VERB',
    phonetic: '/pʊt ʌp wɪð/',
    meaningEn: 'To tolerate or endure unpleasant circumstances or behavior.',
    meaningBn: 'অপ্রীতিকর পরিস্থিতি বা আচরণ সহ্য করা।',
    examFrequency: '62x SSC CGL / WBP Constable',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400',
    exampleEn: 'I cannot put up with such insolent behavior any longer.',
    exampleBn: 'আমি আর এমন ঔদ্ধত্যপূর্ণ আচরণ সহ্য করতে পারি না।',
    pictureItUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
    pictureItStoryBn: 'দৃশ্যকল্প: ভারী বোঝা মাথায় নিয়ে হাসিমুখে দাঁড়িয়ে থাকা মানুষ। সহ্য করার ক্ষমতা।',
    synonyms: [
      { word: 'Tolerate', bengali: 'সহ্য করা', examTag: 'SSC 2023' },
      { word: 'Endure', bengali: 'ধৈর্য ধরে সহ্য করা', examTag: 'WBP SI' },
      { word: 'Bear', bengali: 'বহন করা / সহ্য করা', examTag: 'CHSL' }
    ],
    antonyms: [
      { word: 'Resist', bengali: 'প্রতিহত করা', examTag: 'MTS' },
      { word: 'Reject', bengali: 'প্রত্যাখ্যান করা', examTag: 'CPO' },
      { word: 'Protest', bengali: 'প্রতিবাদ করা', examTag: 'WBP' }
    ],
    usageEn: 'Extremely common in phrasal verb error-spotting questions.',
    usageBn: 'ফ্রেজাল ভার্ব এরর স্পটিং প্রশ্নে অত্যন্ত গুরুত্বপূর্ণ।',
    mnemonicBn: 'কোনো কিছু ওপরের (Up) দিকে রেখে (Put) চুপচাপ সহ্য করা (Put up with)।',
    etymologyEn: 'Standard English phrasal verb denoting endurance.',
    etymologyBn: 'ধৈর্য ও সহ্যশক্তি বোঝাতে ব্যবহৃত ঐতিহ্যবাহী ফ্রেজাল ভার্ব।',
    trapEn: 'Do not drop "with" when object follows.',
    trapBn: 'পরের অবজেক্টের সময় "with" বাদ দেবেন না।',
    status: 'Seen'
  }
];

export const INITIAL_PACKS: PackInfo[] = [
  { packId: 1, title: 'Pack 1: Authentic Essentials (A-Z)', bengaliTitle: 'প্যাক ১: খাঁটি প্রয়োজনীয় প্রশ্ন ও শব্দ', status: 'In progress', itemCount: 25 },
  { packId: 2, title: 'Pack 2: Advanced SSC PYQs', bengaliTitle: 'প্যাক ২: অ্যাডভান্সড এসএসসি পিওয়াইকিউ', status: 'Seen', itemCount: 25 },
  { packId: 3, title: 'Pack 3: West Bengal Police Special', bengaliTitle: 'প্যাক ৩: ডব্লিউবিপি স্পেশাল ভোকাবুলারি', status: 'Seen', itemCount: 25 },
  { packId: 4, title: 'Pack 4: Master Marathon Set', bengaliTitle: 'প্যাক ৪: মাস্টার ম্যারাথন সেট', status: 'Seen', itemCount: 25 },
  { packId: 5, title: 'Pack 5: Expert Challenge Pack', bengaliTitle: 'প্যাক ৫: এক্সপার্ট চ্যালেঞ্জ প্যাক', status: 'Seen', itemCount: 25 }
];

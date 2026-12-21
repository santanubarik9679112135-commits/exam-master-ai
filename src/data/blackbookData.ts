export interface BlackbookItem {
  id: string;
  category: string; // ows, idioms, syno-anto, spelling, phrasal, homonyms, proverbs, roots, foreign, grammar
  letter: string; // 'A' to 'Z'
  packId: number;
  word: string;
  bengali: string;
  pos: string; // NOUN, VERB, IDIOM, ADJ, etc.
  phonetic: string;
  meaningEn: string;
  meaningBn: string;
  examFrequency: string; // e.g. "42x SSC CGL / WBP SI PYQ"
  thumbnailUrl: string;
  exampleEn: string;
  exampleBn: string;
  pictureItUrl: string;
  pictureItStoryBn: string;
  synonyms?: { word: string; bengali: string; examTag: string }[];
  antonyms?: { word: string; bengali: string; examTag: string }[];
  usageEn?: string;
  usageBn?: string;
  mnemonicBn?: string;
  etymologyEn?: string;
  etymologyBn?: string;
  trapEn?: string;
  trapBn?: string;
  spellingOptions?: { id: 'A' | 'B' | 'C' | 'D'; text: string; isCorrect: boolean }[];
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
  { id: 'homonyms', title: 'Homonyms & Confusables', bengaliTitle: 'একই উচ্চারণযুক্ত ভিন্নার্থক শব্দ' },
  { id: 'proverbs', title: 'Proverbs', bengaliTitle: 'প্রবাদ-প্রবচন' },
  { id: 'roots', title: 'Root Words', bengaliTitle: 'রুট ওয়ার্ড ও প্রিফিক্স' },
  { id: 'foreign', title: 'Foreign Words', bengaliTitle: 'বিদেশী শব্দ (Latin/French)' },
  { id: 'grammar', title: 'Grammar Rules', bengaliTitle: 'ব্যাকরণ নিয়ম ও প্রয়োগ' }
];

export const INITIAL_BLACKBOOK_ITEMS: BlackbookItem[] = [
  {
    id: 'ows-a-1',
    category: 'ows',
    letter: 'A',
    packId: 1,
    word: 'Bibliophile',
    bengali: 'বইপ্রেমী',
    pos: 'NOUN',
    phonetic: '/ˈbɪblioʊˌfaɪl/',
    meaningEn: 'A person who collects or has a great love of books.',
    meaningBn: 'যে ব্যক্তি বই সংগ্রহ করেন বা বই ভালোবাসেন।',
    examFrequency: '42x SSC CGL / WBP SI PYQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400',
    exampleEn: 'Being a true bibliophile, his room is filled with thousands of rare books.',
    exampleBn: 'একজন প্রকৃত বইপ্রেমী হিসেবে তার ঘর হাজার হাজার দুষ্প্রাপ্য বইয়ে ভর্তি।',
    pictureItUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600',
    pictureItStoryBn: 'কল্পনা করুন এক প্রাচীন গ্রন্থাগার যেখানে একজন মানুষ বই বুকে জড়িয়ে ধরে হাসিমুখে দাঁড়িয়ে আছেন। বাইবলিও (বই) + ফাইল (প্রেম)।',
    synonyms: [{ word: 'Bookworm', bengali: 'পড়ুয়া', examTag: 'SSC 2023' }],
    antonyms: [{ word: 'Philistine', bengali: 'সাহিত্যবিমুখ', examTag: 'SSC 2022' }],
    usageEn: 'Used to describe avid readers and book collectors in competitive English tests.',
    usageBn: 'প্রতিযোগিতামূলক পরীক্ষায় যারা প্রচুর বই পড়েন বা সংগ্রহ করেন তাদের বোঝাতে ব্যবহৃত হয়।',
    mnemonicBn: 'বই (Biblio) পড়ার ফাইল (Phile) যার আছে সেই তো Bibliophile!',
    etymologyEn: 'From Greek biblion (book) + philein (to love).',
    etymologyBn: 'গ্রিক শব্দ biblion (বই) এবং philein (ভালোবাসা) থেকে আগত।',
    trapEn: 'Do not confuse with bibliography (list of books).',
    trapBn: 'bibliography (গ্রন্থপঞ্জি)-র সাথে গুলিয়ে ফেলবেন না।',
    status: 'Seen'
  },
  {
    id: 'idioms-b-1',
    category: 'idioms',
    letter: 'B',
    packId: 1,
    word: 'A Blessing in Disguise',
    bengali: 'অভিশাপের মধ্যে আশীর্বাদ',
    pos: 'IDIOM',
    phonetic: '/ə ˈblɛsɪŋ ɪn dɪsˈɡaɪz/',
    meaningEn: 'A good thing that seemed bad or unlucky at first.',
    meaningBn: 'এমন একটি ভালো ঘটনা যা প্রথমে খারাপ বা দুর্ভাগ্যজনক বলে মনে হয়েছিল।',
    examFrequency: '50x SSC CGL / WBP Constable',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400',
    exampleEn: 'Missing that delayed flight turned out to be a blessing in disguise.',
    exampleBn: 'বিলম্বিত ফ্লাইটটি মিস করা শেষ পর্যন্ত একটি আশীর্বাদ বলে প্রমাণিত হয়েছিল।',
    pictureItUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
    pictureItStoryBn: 'মেঘের আড়ালে উজ্জ্বল রোদ উঁকি দিচ্ছে—প্রথমে বৃষ্টি দেখে মন খারাপ হলেও পরে ফসলের জন্য আশীর্বাদ হয়ে দেখা দেয়।',
    synonyms: [{ word: 'Hidden blessing', bengali: 'লুকানো আশীর্বাদ', examTag: 'CHSL' }],
    antonyms: [{ word: 'Misfortune', bengali: 'দুর্ভাগ্য', examTag: 'MTS' }],
    usageEn: 'Used when an apparent setback brings unexpected positive results.',
    usageBn: 'যখন আপাত ক্ষতি অপ্রত্যাশিত ইতিবাচক ফল বয়ে আনে তখন এটি ব্যবহৃত হয়।',
    mnemonicBn: 'ছদ্মবেশে (Disguise) লুকিয়ে থাকা আশীর্বাদ (Blessing)।',
    etymologyEn: 'Originates from traditional English folklore about masked fortunes.',
    etymologyBn: 'ঐতিহ্যবাহী ইংরেজি প্রবাদ ও লোককথা থেকে উদ্ভূত।',
    trapEn: 'Remember it means a positive outcome after initial bad luck.',
    trapBn: 'মনে রাখবেন এর অর্থ প্রথমে খারাপ মনে হলেও পরে ভালো ফল।',
    status: 'New'
  },
  {
    id: 'syno-p-1',
    category: 'syno-anto',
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
    pictureItStoryBn: 'একটি জাদুকরি ওষুধের শিশি যার চারপাশ থেকে সোনালী আলো ছড়িয়ে পড়ছে এবং সমস্ত রোগ দূর হয়ে যাচ্ছে।',
    synonyms: [{ word: 'Cure-all', bengali: 'সর্বনাশক প্রতিষেধক', examTag: 'WBP SI' }],
    antonyms: [{ word: 'Disease', bengali: 'রোগ', examTag: 'MTS' }],
    usageEn: 'Frequently asked in SSC word substitution and synonym questions.',
    usageBn: 'এসএসসি এক কথায় প্রকাশ ও সমার্থক শব্দ প্রশ্নে বারবার আসে।',
    mnemonicBn: 'Pan (সব) + Ace (সেরা) = সব রোগের সেরা সমাধান।',
    etymologyEn: 'Derived from Greek goddess of healing, Panakeia.',
    etymologyBn: 'গ্রিক নিরাময়ের দেবী প্যানাকেইয়া থেকে আগত।',
    trapEn: 'Spelling trap: watch out for single or double vowels.',
    trapBn: 'বানানের ভুল এড়াতে vowels ঠিকভাবে খেয়াল রাখুন।',
    status: 'Seen'
  },
  {
    id: 'spelling-l-1',
    category: 'spelling',
    letter: 'L',
    packId: 1,
    word: 'Lieutenant',
    bengali: 'লেফটেন্যান্ট',
    pos: 'NOUN',
    phonetic: '/lɛfˈtɛnənt/',
    meaningEn: 'A deputy or substitute officer; military rank.',
    meaningBn: 'সেনাবাহিনীর একটি কমিশনড পদ বা অফিসার।',
    examFrequency: '45x SSC CGL / WBP SI PYQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=400',
    exampleEn: 'He was promoted to the rank of Lieutenant in the forces.',
    exampleBn: 'তিনি বাহিনীতে লেফটেন্যান্ট পদে উন্নীত হন।',
    pictureItUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=600',
    pictureItStoryBn: 'একজন সামরিক অফিসার স্যালুট করছেন। বানান মনে রাখুন: Lieu (জায়গায়) + tenant (ভাড়াটে)।',
    spellingOptions: [
      { id: 'A', text: 'Lieutenant', isCorrect: true },
      { id: 'B', text: 'Lievtenant', isCorrect: false },
      { id: 'C', text: 'Lutenent', isCorrect: false },
      { id: 'D', text: 'Leutinent', isCorrect: false }
    ],
    usageEn: 'One of the most frequently misspelled words in SSC exams.',
    usageBn: 'এসএসসি পরীক্ষায় সর্বাধিক ভুল বানানগুলোর মধ্যে এটি অন্যতম।',
    mnemonicBn: 'Lieu - tenant (ভাড়ার জায়গায় যে থাকে)।',
    etymologyEn: 'From French lieu (place) + tenant (holding).',
    etymologyBn: 'ফরাসি শব্দ lieu (স্থান) এবং tenant (ধারণকারী) থেকে।',
    trapEn: 'Never use "v" instead of "u".',
    trapBn: 'কখনও "u"-এর পরিবর্তে "v" ব্যবহার করবেন না।',
    status: 'New'
  }
];

export const INITIAL_PACKS: PackInfo[] = [
  { packId: 1, title: 'Pack 1: High-Yield Essentials (A-Z)', bengaliTitle: 'প্যাক ১: গুরুত্বপূর্ণ এ-জেড প্যাক', status: 'In progress', itemCount: 25 },
  { packId: 2, title: 'Pack 2: Advanced SSC PYQs', bengaliTitle: 'প্যাক ২: অ্যাডভান্সড এসএসসি পিওয়াইকিউ', status: 'Seen', itemCount: 25 },
  { packId: 3, title: 'Pack 3: West Bengal Police Special', bengaliTitle: 'প্যাক ৩: ডব্লিউবিপি স্পেশাল ভোকাবুলারি', status: 'Seen', itemCount: 25 },
  { packId: 4, title: 'Pack 4: Master Marathon Set', bengaliTitle: 'প্যাক ৪: মাস্টার ম্যারাথন সেট', status: 'Seen', itemCount: 25 },
  { packId: 5, title: 'Pack 5: Expert Challenge Pack', bengaliTitle: 'প্যাক ৫: এক্সপার্ট চ্যালেঞ্জ প্যাক', status: 'Seen', itemCount: 25 }
];

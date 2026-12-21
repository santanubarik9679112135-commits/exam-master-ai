import type { VocabCategory, GrammarTopic, ComprehensionItem, EditorialItem } from '../types';

export const VOCAB_CATEGORIES: VocabCategory[] = [
  {
    id: 'ows',
    title: 'One-Word Substitutions',
    bengaliTitle: 'এক কথায় প্রকাশ (OWS)',
    count: '500+ Words',
    iconName: 'Sparkles',
    items: [
      { word: 'Bibliophile', meaningEn: 'A lover of books', meaningBn: 'বইপ্রেমী', example: 'Being a bibliophile, she spends all her weekends in bookstores.' },
      { word: 'Panacea', meaningEn: 'A remedy for all diseases', meaningBn: 'সর্বরোগহর ঔষুধ', example: 'There is no simple panacea for economic inflation.' },
      { word: 'Omnipotent', meaningEn: 'One who has unlimited power', meaningBn: 'সর্বশক্তিমান', example: 'Ancient rulers often believed they were omnipotent.' },
      { word: 'Philanthropist', meaningEn: 'A lover of mankind', meaningBn: 'মানবহিতৈষী', example: 'The philanthropist donated millions to build hospitals.' }
    ]
  },
  {
    id: 'idioms',
    title: 'Idioms & Phrases',
    bengaliTitle: 'বাগধারা ও প্রবচন (Idioms)',
    count: '600+ Phrases',
    iconName: 'Award',
    items: [
      { word: 'A Blessing in Disguise', meaningEn: 'A good thing that seemed bad at first', meaningBn: 'অভিশাপের মধ্যে আশীর্বাদ', example: 'Missing that train was a blessing in disguise as it saved me from an accident.' },
      { word: 'Burn the Midnight Oil', meaningEn: 'Work or study late into the night', meaningBn: 'রাত জেগে পড়াশোনা বা কাজ করা', example: 'Students burn the midnight oil before SSC exams.' },
      { word: 'Spill the Beans', meaningEn: 'Reveal a secret', meaningBn: 'গোপন কথা ফাঁস করে দেওয়া', example: 'He accidentally spilled the beans about the surprise party.' }
    ]
  },
  {
    id: 'syno-anto',
    title: 'Synonyms & Antonyms',
    bengaliTitle: 'সমার্থক ও বিপরীতার্থক শব্দ',
    count: '800+ Pairs',
    iconName: 'Layers',
    items: [
      { word: 'Audacious', meaningEn: 'Bold, daring (Synonym: Fearless, Antonym: Timid)', meaningBn: 'সাহসী (বিপরীত: ভীরু)', example: 'His audacious plan surprised everyone.' },
      { word: 'Candid', meaningEn: 'Truthful, frank (Synonym: Honest, Antonym: Deceitful)', meaningBn: 'স্বচ্ছ / স্পষ্টবাদী', example: 'She gave a candid interview about her career.' }
    ]
  },
  {
    id: 'spelling',
    title: 'Spelling Rules',
    bengaliTitle: 'বানান সংশোধন (Spelling)',
    count: '350+ Words',
    iconName: 'CheckCircle',
    items: [
      { word: 'Lieutenant', meaningEn: 'Correct spelling: L-I-U-T-E-N-A-N-T', meaningBn: 'লেফটেন্যান্ট (সঠিক বানান)', example: 'He was promoted to Lieutenant in WBP.' },
      { word: 'Millennium', meaningEn: 'Correct spelling: M-I-L-L-E-N-N-I-U-M', meaningBn: 'সহস্রাব্দ', example: 'We entered the new millennium in 2000.' }
    ]
  },
  {
    id: 'homonyms',
    title: 'Homonyms & Confusables',
    bengaliTitle: 'একই উচ্চারণযুক্ত ভিন্নার্থক শব্দ',
    count: '200+ Words',
    iconName: 'BookOpen',
    items: [
      { word: 'Accept / Except', meaningEn: 'Accept (to receive), Except (excluding)', meaningBn: 'Accept (গ্রহণ করা), Except (ব্যতীত)', example: 'I accept all gifts except this one.' }
    ]
  },
  {
    id: 'proverbs',
    title: 'Proverbs',
    bengaliTitle: 'প্রবাদ-প্রবচন',
    count: '150+ Proverbs',
    iconName: 'Bookmark',
    items: [
      { word: 'A barking dog seldom bites', meaningEn: 'Those who threaten the most are least dangerous', meaningBn: 'গর্জায় কিন্তু বর্ষায় না', example: 'Don’t fear his threats; a barking dog seldom bites.' }
    ]
  },
  {
    id: 'phrasal',
    title: 'Phrasal Verbs',
    bengaliTitle: 'ফ্রেজাল ভার্ব',
    count: '400+ Verbs',
    iconName: 'Zap',
    items: [
      { word: 'Bring up', meaningEn: 'To raise a child or topic', meaningBn: 'লালন-পালন করা বা প্রসঙ্গ তোলা', example: 'She was brought up in Kolkata.' }
    ]
  },
  {
    id: 'roots',
    title: 'Root Words',
    bengaliTitle: 'রুট ওয়ার্ড ও প্রিফিক্স',
    count: '300+ Roots',
    iconName: 'Sparkles',
    items: [
      { word: 'Bio (Life)', meaningEn: 'Related to life (Biology, Biography)', meaningBn: 'জীবন সম্পর্কিত (বায়োলজি)', example: 'Biology is the study of living organisms.' }
    ]
  },
  {
    id: 'foreign',
    title: 'Foreign Words',
    bengaliTitle: 'বিদেশী শব্দ (Latin/French)',
    count: '150+ Words',
    iconName: 'FileText',
    items: [
      { word: 'Bonafide', meaningEn: 'Genuine, real, in good faith', meaningBn: 'খাঁটি বা সদিচ্ছাকৃত', example: 'He is a bonafide candidate for SSC CGL.' }
    ]
  }
];

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'foundations',
    title: 'Grammar Foundations',
    bengaliTitle: 'ব্যাকরণের ভিত্তি (Parts of Speech)',
    rules: [
      { rule: 'Noun & Pronoun Agreement', bengali: 'নাউন ও প্রোনাউনের সঠিক মিল', example: 'Every student must bring his/her ID card.' },
      { rule: 'Subject-Verb Agreement', bengali: 'কর্তা ও ক্রিয়ার মিল', example: 'The quality of these mangoes is good.' }
    ]
  },
  {
    id: 'golden-rules',
    title: '100 Golden Rules',
    bengaliTitle: '১০০টি সোনালী ব্যাকরণ নিয়ম',
    rules: [
      { rule: 'Rule 1: Scarcely / Hardly is followed by "when"', bengali: 'Scarcely-এর পর when বসে', example: 'Hardly had I reached the station when the train left.' },
      { rule: 'Rule 2: No sooner is followed by "than"', bengali: 'No-sooner-এর পর than বসে', example: 'No sooner did I open the door than the bird flew out.' }
    ]
  },
  {
    id: 'active-passive',
    title: 'Active & Passive Voice',
    bengaliTitle: 'অ্যাক্টিভ ও প্যাসিভ ভয়েস',
    rules: [
      { rule: 'Present Indefinite Passive: am/is/are + V3', bengali: 'am/is/are + V3', example: 'Cricket is played by Sachin.' }
    ]
  },
  {
    id: 'direct-indirect',
    title: 'Direct & Indirect Speech',
    bengaliTitle: 'ডাইরেক্ট ও ইনডাইরেক্ট স্পিচ',
    rules: [
      { rule: 'Past tense reporting verb changes inner tense to past', bengali: 'রিপোর্টিং ভার্ব পাস্ট টেন্স হলে ভেতরের টেন্স পরিবর্তিত হয়', example: 'He said, "I am happy" -> He said that he was happy.' }
    ]
  },
  {
    id: 'prepositions',
    title: 'Fixed Prepositions',
    bengaliTitle: 'নির্দিষ্ট প্রিপোজিশন',
    rules: [
      { rule: 'Accustomed to, Aware of, Afraid of', bengali: 'Accustomed-এর পর to বসে', example: 'He is accustomed to hard work.' }
    ]
  },
  {
    id: 'confusables',
    title: 'Confusing Grammar Rules',
    bengaliTitle: 'বিভ্রান্তিকর ব্যাকরণ নিয়ম',
    rules: [
      { rule: 'Affect (verb) vs Effect (noun)', bengali: 'Affect হলো ভার্ব, Effect হলো নাউন', example: 'Pollution affects health. The effect is visible.' }
    ]
  }
];

export const COMPREHENSION_SETS: ComprehensionItem[] = [
  {
    id: 'rc-1',
    type: 'rc',
    title: 'Reading Comprehension: Indian Economy & Agriculture',
    bengaliTitle: 'রিডিং কমপ্রিহেনশন: ভারতীয় অর্থনীতি ও কৃষি',
    passage: 'Agriculture remains the backbone of the Indian rural economy, employing nearly half of the workforce. Sustainable farming practices, technological integration, and irrigation reforms are vital for doubling farmer incomes and ensuring food security across states like West Bengal and Punjab.',
    passageBengali: 'কৃষি ভারতের গ্রামীণ অর্থনীতির মেরুদণ্ড হিসেবে রয়ে গেছে, যা প্রায় অর্ধেক কর্মীবাহিনীকে নিযুক্ত করে। টেকসই চাষাবাদ, প্রযুক্তির সংযুক্তি এবং সেচ সংস্কার কৃষকদের আয় দ্বিগুণ করতে এবং খাদ্য নিরাপত্তা নিশ্চিত করতে অত্যন্ত জরুরি।',
    questions: [
      {
        id: 'rc-q1',
        letter: 'A',
        examTag: 'SSC CGL RC PYQ',
        questionText: 'What is described as the backbone of the Indian rural economy?',
        questionBengali: 'ভারতীয় গ্রামীণ অর্থনীতির মেরুদণ্ড হিসেবে কোনটিকে বর্ণনা করা হয়েছে?',
        options: [
          { id: 'A', text: 'Agriculture', bengali: 'কৃষি' },
          { id: 'B', text: 'IT Industry', bengali: 'আইটি শিল্প' },
          { id: 'C', text: 'Tourism', bengali: 'পর্যটন' },
          { id: 'D', text: 'Banking sector', bengali: 'ব্যাংকিং খাত' }
        ],
        correctAnswer: 'A',
        explanationEn: 'The passage explicitly states that agriculture remains the backbone of the Indian rural economy.',
        explanationBn: 'অনুচ্ছেদে স্পষ্টভাবে বলা হয়েছে যে কৃষি ভারতের গ্রামীণ অর্থনীতির মেরুদণ্ড।'
      }
    ]
  }
];

export const EDITORIALS_DATA: EditorialItem[] = [
  {
    id: 'ed-1',
    date: 'Dec 20, 2026',
    category: 'National',
    title: 'Bridging the Digital Divide in Public Education',
    bengaliTitle: 'জনশিক্ষা ক্ষেত্রে ডিজিটাল বৈষম্য দূরীকরণ',
    content: 'Digital literacy in modern India has transitioned from a luxury to a fundamental necessity. As government schools integrate smart classrooms, bridging the digital gap between urban and rural students becomes paramount for inclusive growth and competitive exam equity.',
    vocabList: [
      { word: 'Transitioned', meaning: 'Changed or converted (রূপান্তরিত হয়েছে)' },
      { word: 'Paramount', meaning: 'Supreme, most important (সর্বোচ্চ গুরুত্বপূর্ণ)' }
    ],
    pills: ['Vocab', 'Spell', 'RC', 'Cloze']
  },
  {
    id: 'ed-2',
    date: 'Dec 19, 2026',
    category: 'Economy',
    title: 'Reforming Fiscal Policies for Sustainable Employment',
    bengaliTitle: 'টেকসই কর্মসংস্থানের জন্য আর্থিক নীতি সংস্কার',
    content: 'Economic resilience depends on robust manufacturing growth and employment generation for youth. Policymakers must focus on skill development and MSME backing to sustain momentum across states.',
    vocabList: [
      { word: 'Resilience', meaning: 'The capacity to recover quickly (সহনশীলতা)' },
      { word: 'Robust', meaning: 'Strong and healthy (শক্তিশালী)' }
    ],
    pills: ['Vocab', 'PJ', 'RC']
  }
];

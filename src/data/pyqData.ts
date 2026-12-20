import type { Question, WordOfTheDay, StudyModuleItem, ExamQuizItem } from '../types';

export const INITIAL_QUESTIONS: Question[] = [
  // --- LETTER A ---
  {
    id: 'a-1',
    letter: 'A',
    examTag: 'SSC CGL 2023 PYQ',
    questionText: 'Select the synonym of the given word: ABANDON',
    questionBengali: 'প্রদত্ত শব্দের সমার্থক শব্দ নির্বাচন করুন: ABANDON (ত্যাগ করা)',
    options: [
      { id: 'A', text: 'Forsake', bengali: 'ত্যাগ করা / পরিত্যাগ করা' },
      { id: 'B', text: 'Keep', bengali: 'রেখে দেওয়া' },
      { id: 'C', text: 'Support', bengali: 'সমর্থন করা' },
      { id: 'D', text: 'Continue', bengali: 'চালিয়ে যাওয়া' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Abandon means to completely give up a course of action or a person. Forsake is its direct synonym.',
    explanationBn: 'সঠিক উত্তর (A)। Abandon মানে কোনো কাজ, অভ্যাস বা ব্যক্তিকে সম্পূর্ণভাবে ত্যাগ করা। Forsake হলো এর সরাসরি সমার্থক শব্দ। বাকী অপশনগুলি বিপরীত অর্থ প্রকাশ করে।'
  },
  {
    id: 'a-2',
    letter: 'A',
    examTag: 'WBP SI 2022 PYQ',
    questionText: 'Choose the correct one-word substitution: A person who cannot make mistakes.',
    questionBengali: 'সঠিক এক কথায় প্রকাশ চয়ন করুন: এমন ব্যক্তি যিনি ভুল করতে পারেন না।',
    options: [
      { id: 'A', text: 'Infallible', bengali: 'অভ্রান্ত / নির্ভুল' },
      { id: 'B', text: 'Ineligible', bengali: 'অযোগ্য' },
      { id: 'C', text: 'Incredible', bengali: 'অবিশ্বাস্য' },
      { id: 'D', text: 'Ignorant', bengali: 'অজ্ঞ' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Infallible refers to incapable of making mistakes or being wrong.',
    explanationBn: 'সঠিক উত্তর (A)। Infallible এমন কাউকে বোঝায় যিনি কখনো ভুল করেন না বা অভ্রান্ত। Ineligible মানে অযোগ্য, Incredible মানে অবিশ্বাস্য।'
  },
  {
    id: 'a-3',
    letter: 'A',
    examTag: 'SSC CHSL 2023 PYQ',
    questionText: 'Select the antonym of the given word: ACCELERATE',
    questionBengali: 'প্রদত্ত শব্দের বিপরীতার্থক শব্দ নির্বাচন করুন: ACCELERATE (গতি বৃদ্ধি করা)',
    options: [
      { id: 'A', text: 'Decelerate / Slow down', bengali: 'গতি কমানো / মন্থর করা' },
      { id: 'B', text: 'Speed up', bengali: 'গতি বাড়ানো' },
      { id: 'C', text: 'Hasten', bengali: 'ত্বরান্বিত করা' },
      { id: 'D', text: 'Quickening', bengali: 'দ্রুততর করা' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Accelerate means to increase speed. Its antonym is Decelerate or slow down.',
    explanationBn: 'সঠিক উত্তর (A)। Accelerate মানে গতি বৃদ্ধি করা। এর বিপরীত শব্দ হলো Decelerate বা গতি কমানো।'
  },

  // --- LETTER B ---
  {
    id: 'b-1',
    letter: 'B',
    examTag: 'SSC CHSL 2023 PYQ',
    questionText: 'Select the antonym of the given word: BENEVOLENT',
    questionBengali: 'প্রদত্ত শব্দের বিপরীতার্থক শব্দ নির্বাচন করুন: BENEVOLENT (দয়ালু)',
    options: [
      { id: 'A', text: 'Kind', bengali: 'দয়ালু' },
      { id: 'B', text: 'Malevolent', bengali: 'ক্ষতিকর / বিদ্বেষপরায়ণ' },
      { id: 'C', text: 'Generous', bengali: 'উদার' },
      { id: 'D', text: 'Friendly', bengali: 'বন্ধুভাবাপন্ন' }
    ],
    correctAnswer: 'B',
    explanationEn: 'Benevolent means well-meaning and kindly. Its antonym is Malevolent, meaning having a wish to do evil.',
    explanationBn: 'সঠিক উত্তর (B)। Benevolent মানে দয়ালু ও হিতৈষী। এর বিপরীত শব্দ Malevolent, যার অর্থ বিদ্বেষপরায়ণ বা ক্ষতিকর।'
  },
  {
    id: 'b-2',
    letter: 'B',
    examTag: 'WBP Constable 2023 PYQ',
    questionText: 'Fill in the blank with the correct preposition: He is blind ___ his son\'s faults.',
    questionBengali: 'সঠিক প্রিপোজিশন দিয়ে শূন্যস্থান পূরণ করুন: He is blind ___ his son\'s faults.',
    options: [
      { id: 'A', text: 'to', bengali: 'প্রতি (উপেক্ষা করা)' },
      { id: 'B', text: 'in', bengali: 'মধ্যে' },
      { id: 'C', text: 'with', bengali: 'সাথে' },
      { id: 'D', text: 'from', bengali: 'হতে' }
    ],
    correctAnswer: 'A',
    explanationEn: '"Blind to" is a fixed preposition meaning to ignore or refuse to notice faults.',
    explanationBn: 'সঠিক উত্তর (A)। "Blind to" হলো একটি ফিক্সড প্রিপোজিশন যার অর্থ কোনো ত্রুটি বা দোষ উপেক্ষা করা বা দেখতে না পাওয়ার ভান করা।'
  },

  // --- LETTER C ---
  {
    id: 'c-1',
    letter: 'C',
    examTag: 'SSC MTS 2023 PYQ',
    questionText: 'Select the correct meaning of the idiom: "Cry over spilt milk"',
    questionBengali: 'Idiom-টির সঠিক অর্থ নির্বাচন করুন: "Cry over spilt milk"',
    options: [
      { id: 'A', text: 'To cry for help', bengali: 'সাহায্যের জন্য চিৎকার করা' },
      { id: 'B', text: 'To complain about something that cannot be undone', bengali: 'যা আর বদলানো যাবে না তার জন্য আফসোস করা' },
      { id: 'C', text: 'To waste milk in cooking', bengali: 'রান্নায় দুধ নষ্ট করা' },
      { id: 'D', text: 'To be extremely happy', bengali: 'অত্যন্ত আনন্দিত হওয়া' }
    ],
    correctAnswer: 'B',
    explanationEn: '"Cry over spilt milk" means to regret uselessly over something that has already happened and cannot be changed.',
    explanationBn: 'সঠিক উত্তর (B)। "Cry over spilt milk" অর্থ ঘটে যাওয়া অপরিবর্তনীয় ঘটনার জন্য বৃথা অনুতাপ করা বা কাঁদা।'
  },
  {
    id: 'c-2',
    letter: 'C',
    examTag: 'WBP SI 2021 PYQ',
    questionText: 'Find the correctly spelt word among the following options.',
    questionBengali: 'নিম্নলিখিত বিকল্পগুলির মধ্যে সঠিক বানানযুক্ত শব্দটি খুঁজুন।',
    options: [
      { id: 'A', text: 'Committee', bengali: 'কমিটি (সঠিক বানান)' },
      { id: 'B', text: 'Comittee', bengali: 'ভুল বানান' },
      { id: 'C', text: 'Comitte', bengali: 'ভুল বানান' },
      { id: 'D', text: 'Committe', bengali: 'ভুল বানান' }
    ],
    correctAnswer: 'A',
    explanationEn: 'The correct spelling is Committee (C-O-M-M-I-T-T-E-E). It has double m, double t, and double e.',
    explanationBn: 'সঠিক উত্তর (A)। সঠিক বানান হলো Committee (যাতে দুটি m, দুটি t এবং দুটি e থাকে)।'
  },

  // --- LETTER D ---
  {
    id: 'd-1',
    letter: 'D',
    examTag: 'SSC CGL 2022 PYQ',
    questionText: 'Select the synonym of: DILIGENT',
    questionBengali: 'সমার্থক শব্দ নির্বাচন করুন: DILIGENT (পরিশ্রমী)',
    options: [
      { id: 'A', text: 'Lazy', bengali: 'অলস' },
      { id: 'B', text: 'Hardworking', bengali: 'পরিশ্রমী / যত্নবান' },
      { id: 'C', text: 'Careless', bengali: 'অমনোযোগী' },
      { id: 'D', text: 'Timid', bengali: 'ভীতু' }
    ],
    correctAnswer: 'B',
    explanationEn: 'Diligent means showing care and conscientiousness in one\'s work (Hardworking).',
    explanationBn: 'সঠিক উত্তর (B)। Diligent মানে অত্যন্ত পরিশ্রমী ও যত্নবান (Hardworking)। Lazy মানে অলস।'
  },

  // --- LETTER E ---
  {
    id: 'e-1',
    letter: 'E',
    examTag: 'SSC CHSL 2022 PYQ',
    questionText: 'Select the antonym of: EFFEMINATE',
    questionBengali: 'বিপরীতার্থক শব্দ নির্বাচন করুন: EFFEMINATE',
    options: [
      { id: 'A', text: 'Manly / Virile', bengali: 'পুরুষালী / বীরত্বপূর্ণ' },
      { id: 'B', text: 'Weak', bengali: 'দুর্বল' },
      { id: 'C', text: 'Gentle', bengali: 'নম্র' },
      { id: 'D', text: 'Soft', bengali: 'নরম' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Effeminate describes a man having characteristics associated with women. Its antonym is Manly.',
    explanationBn: 'সঠিক উত্তর (A)। Effeminate এমন পুরুষকে বোঝায় যার আচরণে নারীসুলভ বৈশিষ্ট্য থাকে। এর বিপরীত শব্দ পুরুষালী বা Manly।'
  },

  // --- LETTER F ---
  {
    id: 'f-1',
    letter: 'F',
    examTag: 'WBP Constable 2022 PYQ',
    questionText: 'Choose the correct passive voice: "The police caught the thief."',
    questionBengali: 'সঠিক প্যাসিভ ভয়েস নির্বাচন করুন: "The police caught the thief."',
    options: [
      { id: 'A', text: 'The thief is caught by the police.', bengali: 'চোরটিকে ধরা হয়' },
      { id: 'B', text: 'The thief was caught by the police.', bengali: 'চোরটিকে পুলিশ ধরেছিল (সঠিক)' },
      { id: 'C', text: 'The thief has been caught.', bengali: 'চোরটিকে ধরা হয়েছে' },
      { id: 'D', text: 'The thief caught the police.', bengali: 'চোর পুলিশকে ধরেছিল' }
    ],
    correctAnswer: 'B',
    explanationEn: 'Active voice is in Past Simple ("caught"). In passive voice, it becomes was/were + V3 -> "The thief was caught by the police."',
    explanationBn: 'সঠিক উত্তর (B)। Active বাক্যটি Past Indefinite Tense-এ আছে ("caught")। তাই Passive করার সময় was/were + V3 (was caught) হবে।'
  },

  // --- LETTER G ---
  {
    id: 'g-1',
    letter: 'G',
    examTag: 'SSC CPO 2023 PYQ',
    questionText: 'Select the most appropriate meaning of the idiom: "Gift of the gab"',
    questionBengali: 'Idiom-টির সঠিক অর্থ নির্বাচন করুন: "Gift of the gab"',
    options: [
      { id: 'A', text: 'Ability to speak eloquently and persuasively', bengali: 'সাবলীল ও চমৎকারভাবে কথা বলার ক্ষমতা' },
      { id: 'B', text: 'Getting a free gift', bengali: 'বিনামূল্যে উপহার পাওয়া' },
      { id: 'C', text: 'Being silent in a meeting', bengali: 'সভায় চুপ থাকা' },
      { id: 'D', text: 'Talking nonsense', bengali: 'বাজে বকা' }
    ],
    correctAnswer: 'A',
    explanationEn: '"Gift of the gab" refers to fluency of speech and the ability to talk with persuasiveness.',
    explanationBn: 'সঠিক উত্তর (A)। "Gift of the gab" অর্থ অনর্গল, চিত্তাকর্ষক ও বিশ্বাসযোগ্যভাবে কথা বলার বিশেষ প্রতিভা।'
  },

  // --- LETTER H ---
  {
    id: 'h-1',
    letter: 'H',
    examTag: 'SSC MTS 2022 PYQ',
    questionText: 'Select the synonym of: HINDRANCE',
    questionBengali: 'সমার্থক শব্দ নির্বাচন করুন: HINDRANCE (বাধা)',
    options: [
      { id: 'A', text: 'Assistance', bengali: 'সাহায্য' },
      { id: 'B', text: 'Obstacle / Impediment', bengali: 'বাধা / প্রতিবন্ধকতা' },
      { id: 'C', text: 'Advantage', bengali: 'সুবিধা' },
      { id: 'D', text: 'Promotion', bengali: 'পদোন্নতি' }
    ],
    correctAnswer: 'B',
    explanationEn: 'Hindrance means a thing that provides resistance, delay, or obstruction (Obstacle).',
    explanationBn: 'সঠিক উত্তর (B)। Hindrance মানে কোনো কিছুতে বাধা বা প্রতিবন্ধকতা সৃষ্টি করা (Obstacle)। Assistance মানে সাহায্য।'
  },

  // --- LETTER I ---
  {
    id: 'i-1',
    letter: 'I',
    examTag: 'WBP SI 2023 PYQ',
    questionText: 'Fill in the blank: Neither the teacher nor the students ___ present in the class.',
    questionBengali: 'শূন্যস্থান পূরণ করুন: Neither the teacher nor the students ___ present in the class.',
    options: [
      { id: 'A', text: 'were', bengali: 'ছিলে / ছিল (Plural Verb)' },
      { id: 'B', text: 'was', bengali: 'ছিল (Singular Verb)' },
      { id: 'C', text: 'is', bengali: 'হয়' },
      { id: 'D', text: 'has', bengali: 'আছে' }
    ],
    correctAnswer: 'A',
    explanationEn: 'When subjects are joined by "neither...nor", the verb agrees with the closer subject ("students" -> "were").',
    explanationBn: 'সঠিক উত্তর (A)। "neither...nor" দিয়ে দুটি সাবজেক্ট যুক্ত থাকলে শেষের সাবজেক্ট (students) অনুযায়ী ভার্ব প্লুরাল (were) হবে।'
  },

  // --- LETTER J ---
  {
    id: 'j-1',
    letter: 'J',
    examTag: 'SSC CGL 2021 PYQ',
    questionText: 'Select the antonym of: JUVENILE',
    questionBengali: 'বিপরীতার্থক শব্দ নির্বাচন করুন: JUVENILE (কিশোরসুলভ)',
    options: [
      { id: 'A', text: 'Childish', bengali: 'শিশুসুলভ' },
      { id: 'B', text: 'Mature / Adult', bengali: 'পরিণত / প্রাপ্তবয়স্ক' },
      { id: 'C', text: 'Young', bengali: 'তরুণ' },
      { id: 'D', text: 'Fresh', bengali: 'তাজা' }
    ],
    correctAnswer: 'B',
    explanationEn: 'Juvenile means youthful or characteristic of a child. Its antonym is Mature.',
    explanationBn: 'সঠিক উত্তর (B)। Juvenile মানে কিশোর বা অপ্রাপ্তবয়স্ক। এর বিপরীত শব্দ হলো Mature বা পরিণত।'
  },

  // --- LETTER K ---
  {
    id: 'k-1',
    letter: 'K',
    examTag: 'SSC CHSL 2021 PYQ',
    questionText: 'Choose the correct meaning of the idiom: "Keep at bay"',
    questionBengali: 'Idiom-টির অর্থ বলুন: "Keep at bay"',
    options: [
      { id: 'A', text: 'To keep someone at a distance or prevent attack', bengali: 'কাউকে দূরে রাখা বা প্রতিহত করা' },
      { id: 'B', text: 'To anchor a ship in the bay', bengali: 'উপসাগরে জাহাজ নোঙর করা' },
      { id: 'C', text: 'To buy a coastal property', bengali: 'সমুদ্রের ধারে সম্পত্তি কেনা' },
      { id: 'D', text: 'To swim in deep water', bengali: 'গভীর জলে সাঁতার কাটা' }
    ],
    correctAnswer: 'A',
    explanationEn: '"Keep at bay" means to prevent someone or something unpleasant from coming closer.',
    explanationBn: 'সঠিক উত্তর (A)। "Keep at bay" অর্থ কোনো বিপদ বা শত্রুকে নিজের থেকে দূরে রাখা বা প্রতিহত করা।'
  },

  // --- LETTER L ---
  {
    id: 'l-1',
    letter: 'L',
    examTag: 'WBP Constable 2021 PYQ',
    questionText: 'Select the synonym of: LACONIC',
    questionBengali: 'সমার্থক শব্দ নির্বাচন করুন: LACONIC (অল্পভাষী)',
    options: [
      { id: 'A', text: 'Concise / Brief in speech', bengali: 'সংক্ষিপ্ত / অল্পকথায় প্রকাশ' },
      { id: 'B', text: 'Talkative', bengali: 'বাচাল' },
      { id: 'C', text: 'Vague', bengali: 'অস্পষ্ট' },
      { id: 'D', text: 'Prolix', bengali: 'শব্দবহুল' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Laconic means using very few words to express much (Concise).',
    explanationBn: 'সঠিক উত্তর (A)। Laconic মানে অল্প কথায় মনের ভাব প্রকাশ করা বা সংক্ষিপ্ত (Concise)। Talkative মানে বাচাল।'
  },

  // --- LETTER M ---
  {
    id: 'm-1',
    letter: 'M',
    examTag: 'SSC CGL 2023 PYQ',
    questionText: 'Select the correct one-word substitution: A place where clothes are kept.',
    questionBengali: 'সঠিক এক কথায় প্রকাশ: যে স্থানে জামাকাপড় রাখা হয়।',
    options: [
      { id: 'A', text: 'Wardrobe', bengali: 'পোশাক রাখার আলমারি / ওয়ারড্রোব' },
      { id: 'B', text: 'Pantry', bengali: 'খাবার ঘরের স্টোররুম' },
      { id: 'C', text: 'Garage', bengali: 'গাড়ি রাখার ঘর' },
      { id: 'D', text: 'Arsenal', bengali: 'অস্ত্রাগার' }
    ],
    correctAnswer: 'A',
    explanationEn: 'A wardrobe is a large, tall cupboard in which clothes may be hung or stored.',
    explanationBn: 'সঠিক উত্তর (A)। Wardrobe হলো এমন একটি আলমারি যেখানে পোশাক বা জামাকাপড় ঝুলিয়ে বা গুছিয়ে রাখা হয়।'
  },

  // --- LETTER N ---
  {
    id: 'n-1',
    letter: 'N',
    examTag: 'SSC MTS 2023 PYQ',
    questionText: 'Select the antonym of: NADIR',
    questionBengali: 'বিপরীতার্থক শব্দ নির্বাচন করুন: NADIR (সর্বনিম্ন বিন্দু)',
    options: [
      { id: 'A', text: 'Zenith / Peak', bengali: 'চূড়া / সর্বোচ্চ বিন্দু' },
      { id: 'B', text: 'Bottom', bengali: 'তলা' },
      { id: 'C', text: 'Depth', bengali: 'গভীরতা' },
      { id: 'D', text: 'Base', bengali: 'ভিত্তিক' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Nadir means the lowest point of something. Its exact antonym is Zenith (highest point).',
    explanationBn: 'সঠিক উত্তর (A)। Nadir হলো কোনো কিছুর সর্বনিম্ন বিন্দু। এর বিপরীত শব্দ Zenith বা সর্বোচ্চ চূড়া।'
  },

  // --- LETTER O ---
  {
    id: 'o-1',
    letter: 'O',
    examTag: 'WBP SI 2024 PYQ',
    questionText: 'Choose the correct indirect speech: He said, "I am going to Kolkata today."',
    questionBengali: 'সঠিক ইনডাইরেক্ট স্পিচ নির্বাচন করুন: He said, "I am going to Kolkata today."',
    options: [
      { id: 'A', text: 'He said that he was going to Kolkata that day.', bengali: 'তিনি বলেছিলেন যে তিনি সেদিন কোলকাতায় যাচ্ছেন (সঠিক)' },
      { id: 'B', text: 'He said that he is going to Kolkata today.', bengali: 'ভুল টেন্স পরিবর্তন' },
      { id: 'C', text: 'He said he will go to Kolkata.', bengali: 'ভুল ভবিষ্যৎ রূপ' },
      { id: 'D', text: 'He told that he was going.', bengali: 'told-এর পর অবজেক্ট নেই' }
    ],
    correctAnswer: 'A',
    explanationEn: 'In indirect speech, present continuous "am going" changes to past continuous "was going", and "today" changes to "that day".',
    explanationBn: 'সঠিক উত্তর (A)। ইনডাইরেক্ট স্পিচে am going হয়ে যায় was going এবং today পরিবর্তিত হয়ে that day হয়।'
  },

  // --- LETTER P ---
  {
    id: 'p-1',
    letter: 'P',
    examTag: 'SSC CGL 2023 PYQ',
    questionText: 'Select the synonym of: PACIFY',
    questionBengali: 'সমার্থক শব্দ নির্বাচন করুন: PACIFY (শান্ত করা)',
    options: [
      { id: 'A', text: 'Calm / Appease', bengali: 'শান্ত করা / প্রবোধ দেওয়া' },
      { id: 'B', text: 'Enrage', bengali: 'ক্রোধিত করা' },
      { id: 'C', text: 'Provoke', bengali: 'উত্তেজিত করা' },
      { id: 'D', text: 'Disturb', bengali: 'বিরক্ত করা' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Pacify means to quell anger or agitation (Calm).',
    explanationBn: 'সঠিক উত্তর (A)। Pacify মানে কাউকে শান্ত করা বা তার রাগ প্রশমিত করা (Calm / Appease)।'
  },

  // --- LETTER Q ---
  {
    id: 'q-1',
    letter: 'Q',
    examTag: 'SSC CHSL 2022 PYQ',
    questionText: 'Select the correctly spelt word among the following options.',
    questionBengali: 'সঠিক বানানযুক্ত শব্দটি বাছুন: QUARANTINE',
    options: [
      { id: 'A', text: 'Quarantine', bengali: 'কোয়ারেন্টাইন (সঠিক বানান)' },
      { id: 'B', text: 'Quarantyne', bengali: 'ভুল বানান' },
      { id: 'C', text: 'Quarantain', bengali: 'ভুল বানান' },
      { id: 'D', text: 'Quaranten', bengali: 'ভুল বানান' }
    ],
    correctAnswer: 'A',
    explanationEn: 'The correct spelling is Quarantine (Q-U-A-R-A-N-T-I-N-E).',
    explanationBn: 'সঠিক উত্তর (A)। সঠিক বানান হলো Quarantine (কোয়ারেন্টাইন)।'
  },

  // --- LETTER R ---
  {
    id: 'r-1',
    letter: 'R',
    examTag: 'WBP Constable 2023 PYQ',
    questionText: 'Choose the correct antonym of: RETICENT',
    questionBengali: 'বিপরীতার্থক শব্দ নির্বাচন করুন: RETICENT (স্বল্পভাষী)',
    options: [
      { id: 'A', text: 'Talkative / Loquacious', bengali: 'বাচাল / মুখর' },
      { id: 'B', text: 'Silent', bengali: 'নীরব' },
      { id: 'C', text: 'Reserved', bengali: 'সংরক্ষিত' },
      { id: 'D', text: 'Quiet', bengali: 'শান্ত' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Reticent means not revealing thoughts readily. Its antonym is Talkative.',
    explanationBn: 'সঠিক উত্তর (A)। Reticent মানে কম কথা বলেন যিনি। এর বিপরীত শব্দ Talkative বা বাচাল।'
  },

  // --- LETTER S ---
  {
    id: 's-1',
    letter: 'S',
    examTag: 'SSC CGL 2023 PYQ',
    questionText: 'Select the synonym of: SPORADIC',
    questionBengali: 'সমার্থক শব্দ নির্বাচন করুন: SPORADIC (বিক্ষিপ্ত / অনিয়মিত)',
    options: [
      { id: 'A', text: 'Occasional / Irregular', bengali: 'মাঝে মাঝে / অনিয়মিত' },
      { id: 'B', text: 'Frequent', bengali: 'ঘনঘন' },
      { id: 'C', text: 'Continuous', bengali: 'নিরবিচ্ছিন্ন' },
      { id: 'D', text: 'Constant', bengali: 'ধ্রুবক' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Sporadic means occurring at irregular intervals (Occasional).',
    explanationBn: 'সঠিক উত্তর (A)। Sporadic মানে যা নিয়মিত নয়, মাঝে মাঝে বা বিক্ষিপ্তভাবে ঘটে (Occasional)।'
  },

  // --- LETTER T ---
  {
    id: 't-1',
    letter: 'T',
    examTag: 'SSC MTS 2023 PYQ',
    questionText: 'Select the meaning of the idiom: "Through thick and thin"',
    questionBengali: 'Idiom-টির অর্থ বলুন: "Through thick and thin"',
    options: [
      { id: 'A', text: 'Under all conditions, no matter how difficult', bengali: 'যেকোনো কঠিন পরিস্থিতিতেও সাথে থাকা' },
      { id: 'B', text: 'Only in good times', bengali: 'শুধুমাত্র সুদিনে' },
      { id: 'C', text: 'Traveling through forests', bengali: 'বনের মধ্য দিয়ে ভ্রমণ' },
      { id: 'D', text: 'Growing fat and thin', bengali: 'মোটা ও রোগা হওয়া' }
    ],
    correctAnswer: 'A',
    explanationEn: '"Through thick and thin" means supporting someone through all good and bad times.',
    explanationBn: 'সঠিক উত্তর (A)। "Through thick and thin" অর্থ ভালো ও খারাপ সমস্ত অবস্থাতেই পাশে থাকা।'
  },

  // --- LETTER U ---
  {
    id: 'u-1',
    letter: 'U',
    examTag: 'WBP SI 2022 PYQ',
    questionText: 'Select the synonym of: UBIQUITOUS',
    questionBengali: 'সমার্থক শব্দ নির্বাচন করুন: UBIQUITOUS (সর্বব্যাপী)',
    options: [
      { id: 'A', text: 'Omnipresent / Found everywhere', bengali: 'সর্বত্র বিদ্যমান' },
      { id: 'B', text: 'Rare', bengali: 'দুর্লভ' },
      { id: 'C', text: 'Hidden', bengali: 'লুকানো' },
      { id: 'D', text: 'Scarce', bengali: 'অল্প' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Ubiquitous means present or found everywhere.',
    explanationBn: 'সঠিক উত্তর (A)। Ubiquitous মানে যা সব জায়গায় বা সর্বত্র বিদ্যমান (Omnipresent)।'
  },

  // --- LETTER V ---
  {
    id: 'v-1',
    letter: 'V',
    examTag: 'SSC CGL 2022 PYQ',
    questionText: 'Select the antonym of: VANQUISH',
    questionBengali: 'বিপরীতার্থক শব্দ নির্বাচন করুন: VANQUISH (পরাজিত করা)',
    options: [
      { id: 'A', text: 'Surrender / Yield', bengali: 'আত্মসমর্পণ করা' },
      { id: 'B', text: 'Conquer', bengali: 'জয় করা' },
      { id: 'C', text: 'Defeat', bengali: 'হারানো' },
      { id: 'D', text: 'Overcome', bengali: 'জয় করা' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Vanquish means to defeat thoroughly. Its antonym is Surrender.',
    explanationBn: 'সঠিক উত্তর (A)। Vanquish মানে সম্পূর্ণ পরাজিত করা। এর বিপরীত শব্দ Surrender বা আত্মসমর্পণ করা।'
  },

  // --- LETTER W ---
  {
    id: 'w-1',
    letter: 'W',
    examTag: 'WBP Constable 2023 PYQ',
    questionText: 'Choose the correct one-word substitution: A place where wild animals are kept.',
    questionBengali: 'সঠিক এক কথায় প্রকাশ: যেখানে বন্যপ্রাণী রাখা হয়।',
    options: [
      { id: 'A', text: 'Zoo / Sanctuary', bengali: 'চিড়িয়াখানা / অভয়ারণ্য' },
      { id: 'B', text: 'Apiary', bengali: 'মৌমাছির খামার' },
      { id: 'C', text: 'Aviary', bengali: 'পাখিরশালা' },
      { id: 'D', text: 'Aquarium', bengali: 'মীনালয়' }
    ],
    correctAnswer: 'A',
    explanationEn: 'A zoo is an establishment which maintains a collection of wild animals.',
    explanationBn: 'সঠিক উত্তর (A)। Zoo হলো এমন একটি স্থান যেখানে বন্যপ্রাণী প্রদর্শন ও সুরক্ষার জন্য রাখা হয়।'
  },

  // --- LETTER X ---
  {
    id: 'x-1',
    letter: 'X',
    examTag: 'SSC CGL Advanced PYQ',
    questionText: 'Select the synonym of: XENOPHOBIA',
    questionBengali: 'সমার্থক শব্দ নির্বাচন করুন: XENOPHOBIA (বিদেশী ভীতি)',
    options: [
      { id: 'A', text: 'Fear or hatred of foreigners', bengali: 'বিদেশী মানুষদের প্রতি ভয় বা ঘৃণা' },
      { id: 'B', text: 'Fear of animals', bengali: 'প্রাণীর প্রতি ভয়' },
      { id: 'C', text: 'Love for strangers', bengali: 'অপরিচিতদের প্রতি ভালোবাসা' },
      { id: 'D', text: 'Fear of heights', bengali: 'উচ্চতাভীতি' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Xenophobia is dislike of or prejudice against people from other countries.',
    explanationBn: 'সঠিক উত্তর (A)। Xenophobia হলো বিদেশী বা অন্য দেশের মানুষের প্রতি অকারণে ভয় বা বিদ্বেষ।'
  },

  // --- LETTER Y ---
  {
    id: 'y-1',
    letter: 'Y',
    examTag: 'SSC CHSL 2022 PYQ',
    questionText: 'Select the antonym of: YIELD',
    questionBengali: 'বিপরীতার্থক শব্দ নির্বাচন করুন: YIELD (ফলন বা আত্মসমর্পণ)',
    options: [
      { id: 'A', text: 'Resist / Defy', bengali: 'প্রতিরোধ করা / অস্বীকার করা' },
      { id: 'B', text: 'Submit', bengali: 'নতি স্বীকার করা' },
      { id: 'C', text: 'Surrender', bengali: 'আত্মসমর্পণ' },
      { id: 'D', text: 'Produce', bengali: 'উৎপাদন করা' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Yield means to give way or surrender. Its antonym is Resist or Defy.',
    explanationBn: 'সঠিক উত্তর (A)। Yield মানে নতি স্বীকার করা বা মেনে নেওয়া। এর বিপরীত শব্দ Resist বা প্রতিরোধ করা।'
  },

  // --- LETTER Z ---
  {
    id: 'z-1',
    letter: 'Z',
    examTag: 'SSC CPO 2023 PYQ',
    questionText: 'Select the synonym of: ZEALOUS',
    questionBengali: 'সমার্থক শব্দ নির্বাচন করুন: ZEALOUS (উৎসর্গীকৃত / উৎসাহী)',
    options: [
      { id: 'A', text: 'Enthusiastic / Passionate', bengali: 'উদ্যমী / প্রবল উৎসাহী' },
      { id: 'B', text: 'Apathetic', bengali: 'উদাসীন' },
      { id: 'C', text: 'Indifferent', bengali: 'নিরুত্তাপ' },
      { id: 'D', text: 'Lazy', bengali: 'অলস' }
    ],
    correctAnswer: 'A',
    explanationEn: 'Zealous means showing great energy or enthusiasm for a cause (Enthusiastic).',
    explanationBn: 'সঠিক উত্তর (A)। Zealous মানে কোনো কাজের প্রতি অত্যন্ত উৎসাহী ও নিবেদিতপ্রাণ (Enthusiastic)।'
  }
];

export const WORD_OF_THE_DAY: WordOfTheDay = {
  id: 'wotd-1',
  type: 'word',
  title: 'Ephemeral',
  bengali: 'ক্ষণস্থায়ী',
  phonetic: '/ɪˈfɛmərəl/',
  meaningEn: 'Lasting for a very short time; transient.',
  meaningBn: 'যা খুব অল্প সময় স্থায়ী হয় বা ক্ষণস্থায়ী।',
  exampleEn: 'Fame in the world of social media is often ephemeral.',
  exampleBn: 'সোশ্যাল মিডিয়ার জগতে খ্যাতি প্রায়শই ক্ষণস্থায়ী হয়।'
};

export const STUDY_MODULES: StudyModuleItem[] = [
  {
    id: 'm-1',
    title: 'A-Z PYQ Bank',
    bengaliTitle: 'এ-জেড পিওয়াইকিউ ব্যাংক',
    description: 'SSC & WBP previous year questions from A to Z with detailed Bengali explanations and option meanings.',
    category: 'pyq',
    badge: 'Popular',
    count: '1,200+ Qs'
  },
  {
    id: 'm-2',
    title: 'Vocabulary Book',
    bengaliTitle: 'শব্দার্থ ও ভোকাবুলারি',
    description: 'One-Word Substitutions, Idioms, Syno-Anto, Spelling rules with full Bengali explanations.',
    category: 'vocab',
    badge: 'High Yield',
    count: '2,500+ Words'
  },
  {
    id: 'm-3',
    title: 'Grammar 100 Rules',
    bengaliTitle: '১০০টি সোনালী ব্যাকরণ নিয়ম',
    description: 'Master English Grammar rules tested in SSC CGL, CHSL, MTS & WBP SI with Bengali rules.',
    category: 'grammar',
    badge: 'Essential',
    count: '100 Rules & PYQs'
  },
  {
    id: 'm-4',
    title: 'PDF Tools & Editorials',
    bengaliTitle: 'পিডিএফ টুলস ও সম্পাদকীয়',
    description: 'Daily English editorials with Bengali vocabulary notes & PDF notes export.',
    category: 'comprehension',
    badge: 'Daily',
    count: 'Free Notes'
  }
];

export const EXAM_QUIZZES: ExamQuizItem[] = [
  { id: 'q-1', title: 'SSC CGL Tier-1 Full Mock', exam: 'SSC CGL', questionsCount: 25, duration: '15 Mins', category: 'SSC', difficulty: 'Medium' },
  { id: 'q-2', title: 'WBP SI Preliminary Practice Set', exam: 'WBP SI', questionsCount: 30, duration: '20 Mins', category: 'WBP/KP', difficulty: 'Medium' },
  { id: 'q-3', title: 'SSC CHSL English Booster', exam: 'SSC CHSL', questionsCount: 25, duration: '15 Mins', category: 'SSC', difficulty: 'Easy' },
  { id: 'q-4', title: 'WBP Constable General Awareness & English', exam: 'WBP Constable', questionsCount: 20, duration: '12 Mins', category: 'WBP/KP', difficulty: 'Easy' },
  { id: 'q-5', title: 'SSC MTS Vocabulary & Grammar Test', exam: 'SSC MTS', questionsCount: 25, duration: '15 Mins', category: 'SSC', difficulty: 'Medium' },
  { id: 'q-6', title: 'Kolkata Police (KP) Special Mock', exam: 'KP', questionsCount: 25, duration: '15 Mins', category: 'WBP/KP', difficulty: 'Medium' },
  { id: 'q-7', title: 'Railway NTPC & Group D English', exam: 'Railway', questionsCount: 20, duration: '12 Mins', category: 'Railway', difficulty: 'Easy' },
  { id: 'q-8', title: 'SSC CPO English PYQ Marathon', exam: 'SSC CPO', questionsCount: 30, duration: '20 Mins', category: 'SSC', difficulty: 'Hard' }
];

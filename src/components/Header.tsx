import React from 'react';
import { Search, Globe, Type } from 'lucide-react';

interface HeaderProps {
  fontSize: number;
  setFontSize: (size: number) => void;
  lang: 'EN' | 'BN';
  setLang: (lang: 'EN' | 'BN') => void;
  onSearchClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  fontSize,
  setFontSize,
  lang,
  setLang,
  onSearchClick
}) => {
  const cycleFontSize = () => {
    if (fontSize === 100) setFontSize(115);
    else if (fontSize === 115) setFontSize(85);
    else if (fontSize === 85) setFontSize(100);
    else setFontSize(100);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF] border-b-2 border-[#1E1E1E] px-4 py-3 flex items-center justify-between shadow-sm">
      {/* Left: EM Logo & Greeting */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-[#1E1E1E] text-[#FFFFFF] font-extrabold flex items-center justify-center text-lg shadow-sm border-2 border-[#1E1E1E]">
          EM
        </div>
        <div>
          <h1 className="text-sm font-bold text-[#1E1E1E] leading-tight">
            {lang === 'EN' ? 'Welcome back, Aspirant!' : 'স্বাগতম, পরীক্ষার্থী!'}
          </h1>
          <p className="text-xs text-gray-600 font-medium">
            {lang === 'EN' ? 'SSC & WBP · ExamMaster AI' : 'এসসি ও ডব্লিউবিপি · এক্সামমাস্টার'}
          </p>
        </div>
      </div>

      {/* Right Actions: Search, Font Size, Lang Toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={onSearchClick}
          aria-label="Search PYQs"
          className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-[#1E1E1E] hover:bg-gray-100 transition-colors"
          title="Search PYQs"
        >
          <Search className="w-4 h-4" />
        </button>

        <button
          onClick={cycleFontSize}
          aria-label="Adjust font size"
          className="px-2.5 py-1.5 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-xs font-bold text-[#1E1E1E] flex items-center gap-1 hover:bg-gray-100 transition-colors"
          title="Font Size (85% - 115%)"
        >
          <Type className="w-3.5 h-3.5" />
          <span>{fontSize}%</span>
        </button>

        <button
          onClick={() => setLang(lang === 'EN' ? 'BN' : 'EN')}
          aria-label="Toggle language"
          className="px-3 py-1.5 rounded-xl bg-[#1E1E1E] text-[#FFFFFF] text-xs font-bold flex items-center gap-1.5 border-2 border-[#1E1E1E] hover:bg-opacity-90 transition-colors"
          title="Toggle English / Bengali"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{lang}</span>
        </button>
      </div>
    </header>
  );
};

import React from 'react';
import { ArrowLeft, Volume2, Globe, Search, Bookmark } from 'lucide-react';

interface SubNavHeaderProps {
  title: string;
  bengaliTitle?: string;
  onBack: () => void;
  onHome: () => void;
  onSearch?: () => void;
  onBookmarks?: () => void;
  onSpeak?: () => void;
  lang: 'EN' | 'BN';
  setLang: (lang: 'EN' | 'BN') => void;
}

export const SubNavHeader: React.FC<SubNavHeaderProps> = ({
  title,
  bengaliTitle,
  onBack,
  onHome,
  onSearch,
  onBookmarks,
  onSpeak,
  lang,
  setLang
}) => {
  return (
    <div className="sticky top-0 z-30 bg-[#FAF8F5] border-b-2 border-[#1A1A1A] px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-2.5">
        <button
          onClick={onBack}
          aria-label="Back"
          className="w-9 h-9 rounded-full bg-[#FFFFFF] border-2 border-[#1A1A1A] flex items-center justify-center text-[#1A1A1A] hover:bg-yellow-50 transition-colors shadow-sm"
          title="Back"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <button
          onClick={onHome}
          aria-label="Home Dashboard"
          className="w-9 h-9 rounded-xl bg-[#1A1A1A] text-[#FFFFFF] font-black flex items-center justify-center text-xs border-2 border-[#1A1A1A] shadow-sm hover:bg-opacity-90 transition-colors"
          title="Home Dashboard"
        >
          EM
        </button>

        <div>
          <h2 className="text-sm font-black text-[#1A1A1A] leading-tight line-clamp-1">{title}</h2>
          {bengaliTitle && (
            <p className="bengali-text text-[11px] font-bold text-gray-700 leading-none mt-0.5">{bengaliTitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {onSpeak && (
          <button
            onClick={onSpeak}
            className="p-2 rounded-xl bg-[#FFFFFF] border-2 border-[#1A1A1A] text-amber-700 hover:bg-amber-50 transition-colors shadow-sm"
            title="Pronunciation Audio"
            aria-label="Pronunciation Audio"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        )}

        {onSearch && (
          <button
            onClick={onSearch}
            className="p-2 rounded-xl bg-[#FFFFFF] border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-yellow-50 transition-colors shadow-sm"
            title="Search"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
        )}

        {onBookmarks && (
          <button
            onClick={onBookmarks}
            className="p-2 rounded-xl bg-[#FFFFFF] border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-yellow-50 transition-colors shadow-sm"
            title="Saved Bookmarks"
            aria-label="Saved Bookmarks"
          >
            <Bookmark className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={() => setLang(lang === 'EN' ? 'BN' : 'EN')}
          className="px-3 py-1.5 rounded-xl bg-[#1A1A1A] text-[#FFFFFF] text-xs font-bold flex items-center gap-1.5 border-2 border-[#1A1A1A] shadow-sm hover:bg-opacity-90 transition-colors"
          title="Toggle English / Bengali"
          aria-label="Toggle language"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{lang}</span>
        </button>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Search, Globe, Type, Sparkles } from 'lucide-react';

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
  const [vaultCount, setVaultCount] = useState<number>(() => {
    const saved = localStorage.getItem('exam_master_permanent_vault_count');
    return saved ? parseInt(saved, 10) : 4250;
  });

  useEffect(() => {
    localStorage.setItem('exam_master_permanent_vault_count', vaultCount.toString());
  }, [vaultCount]);

  useEffect(() => {
    const interval = setInterval(() => {
      setVaultCount(prev => {
        const next = prev < 20000 ? prev + 25 : 20000;
        localStorage.setItem('exam_master_permanent_vault_count', next.toString());
        return next;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const [boostMsg, setBoostMsg] = useState<string | null>(null);

  const handleMegaBoost = () => {
    setVaultCount(prev => {
      const next = Math.min(prev + 500, 20000);
      localStorage.setItem('exam_master_permanent_vault_count', next.toString());
      return next;
    });
    setBoostMsg('⚡ Mega Vault boosted by +500 PYQs & cards!');
    setTimeout(() => setBoostMsg(null), 3000);
  };

  const cycleFontSize = () => {
    if (fontSize === 100) setFontSize(115);
    else if (fontSize === 115) setFontSize(85);
    else if (fontSize === 85) setFontSize(100);
    else setFontSize(100);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF] border-b-2 border-[#1E1E1E] px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3 shadow-sm">
      {/* Left: EM Logo & Greeting */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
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

        {/* Mobile Live Progress Pill */}
        <div className="flex md:hidden items-center gap-1.5 bg-emerald-50 border border-emerald-600 px-2.5 py-1 rounded-xl">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
          <span className="text-[10px] font-black text-emerald-950">{vaultCount} / 20,000+</span>
        </div>
      </div>

      {/* Middle: Desktop Permanent Mega Vault Pill & 1-Click Mega Boost Button */}
      <div className="hidden md:flex flex-col items-start gap-1">
        <div className="flex items-center gap-2 bg-emerald-50 border-2 border-emerald-600 px-3.5 py-1.5 rounded-xl shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
          <span className="text-xs font-black text-emerald-950">Permanent Mega Vault: {vaultCount.toLocaleString()} / 20,000+ PYQs & Cards Saved</span>
          <button
            onClick={handleMegaBoost}
            className="ml-2 px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-black shadow-sm transition-transform active:scale-95 flex items-center gap-1"
            title="1-Click Mega Boost (+500)"
          >
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>⚡ 1-Click Boost (+500)</span>
          </button>
        </div>
        {boostMsg && (
          <span className="text-[10px] font-bold text-emerald-800 px-2">{boostMsg}</span>
        )}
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

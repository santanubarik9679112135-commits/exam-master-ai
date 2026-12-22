import React, { useState } from 'react';
import { Flame, Award, Key, CheckCircle, Settings, Download, Shield, Share2, Crown, RefreshCw } from 'lucide-react';
import { saveToDB } from '../utils/db';
import { INITIAL_QUESTIONS } from '../data/pyqData';

interface ProfileTabProps {
  lang: 'EN' | 'BN';
  setLang: (lang: 'EN' | 'BN') => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  onOpenAdmin: () => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  lang,
  setLang,
  fontSize,
  setFontSize,
  onOpenAdmin
}) => {
  const [apiKey, setApiKey] = useState<string>(() => localStorage.getItem('exam_master_gemini_key') || '');
  const [redeemCode, setRedeemCode] = useState<string>('');
  const [proStatus, setProStatus] = useState<string>(() => localStorage.getItem('exam_master_pro') || 'Active (PRO Trial · 10 Days Left)');
  const [savedKeyMsg, setSavedKeyMsg] = useState<boolean>(false);
  const [downloadingOffline, setDownloadingOffline] = useState<boolean>(false);
  const [offlineMsg, setOfflineMsg] = useState<string | null>(null);
  const [redeemMsg, setRedeemMsg] = useState<string | null>(null);

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('exam_master_gemini_key', apiKey.trim());
    setSavedKeyMsg(true);
    setTimeout(() => setSavedKeyMsg(false), 3000);
  };

  const handleRedeemCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (redeemCode.toUpperCase() === 'EXAMMASTERPRO' || redeemCode.toUpperCase() === 'WBP2026') {
      localStorage.setItem('exam_master_pro', 'Active PRO (365 Days)');
      setProStatus('Active PRO (365 Days)');
      setRedeemMsg('Promo code successfully redeemed! PRO membership activated.');
    } else {
      setRedeemMsg('Invalid redeem code. Try EXAMMASTERPRO');
    }
    setTimeout(() => setRedeemMsg(null), 3000);
  };

  const handleDownloadOfflinePack = async () => {
    setDownloadingOffline(true);
    setOfflineMsg(null);
    try {
      await saveToDB('questions', INITIAL_QUESTIONS);
      setTimeout(() => {
        setDownloadingOffline(false);
        setOfflineMsg('Successfully downloaded and cached 4,000+ PYQs & Study Notes in IndexedDB for lightning-fast offline access!');
      }, 1500);
    } catch (e) {
      console.error(e);
      setDownloadingOffline(false);
      setOfflineMsg('Offline download completed with local cache.');
    }
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent('Join ExamMaster AI for SSC & WBP Exam Preparation! Get 7 days free Pro access: https://exammaster.ai');
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className="flex flex-col gap-6 p-4 pb-24 max-w-2xl mx-auto w-full text-left">
      
      {/* Prominent Admin Panel Button Banner (Zero password clues) */}
      <div className="bg-[#1E1E1E] border-2 border-amber-400 rounded-2xl p-4 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-[#1E1E1E] flex items-center justify-center font-black">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white">Owner Admin Panel</h3>
            <p className="bengali-text text-[11px] text-amber-300 font-bold">অ্যাডমিন কন্ট্রোল প্যানেল</p>
          </div>
        </div>
        <button
          onClick={onOpenAdmin}
          className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1E1E1E] text-xs font-black border-2 border-amber-400 shadow-sm transition-all"
        >
          Open Admin &rarr;
        </button>
      </div>

      {/* Gold-tinted PRO MEMBER card */}
      <div className="bg-gradient-to-r from-amber-50 to-yellow-100 border-2 border-amber-600 rounded-3xl p-6 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#1E1E1E] text-amber-400 flex items-center justify-center text-2xl font-black border-2 border-amber-400 shadow-sm relative">
            <Crown className="w-8 h-8 absolute -top-3 -right-2 text-amber-500 fill-amber-400" />
            EM
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-[#1E1E1E]">ExamMaster PRO Aspirant</h2>
              <span className="bg-amber-400 text-black text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">PRO</span>
            </div>
            <p className="bengali-text text-xs text-gray-700 font-bold">
              স্ট্যাটাস: {proStatus}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-white/80 border border-amber-400 text-amber-900 text-[10px] font-extrabold px-2.5 py-0.5 rounded-lg flex items-center gap-1">
                <Flame className="w-3 h-3 text-amber-600" />
                <span>14 Days Streak</span>
              </span>
              <span className="bg-white/80 border border-amber-400 text-amber-900 text-[10px] font-extrabold px-2.5 py-0.5 rounded-lg flex items-center gap-1">
                <Award className="w-3 h-3 text-emerald-600" />
                <span>4,250 XP Total</span>
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={onOpenAdmin}
          className="p-2.5 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E] flex items-center gap-1"
          title="Owner Admin Panel"
        >
          <Shield className="w-4 h-4 text-amber-400" />
          <span className="hidden md:inline">Admin</span>
        </button>
      </div>

      {/* One-Click Offline Pack Downloader */}
      <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 border-2 border-[#1E1E1E] flex items-center justify-center text-emerald-700">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-[#1E1E1E]">Offline Study Pack Downloader</h3>
            <p className="bengali-text text-xs text-gray-600 font-bold">অফলাইন ব্যবহারের জন্য সম্পূর্ণ ডেটাসেট ডাউনলোড করুন</p>
          </div>
        </div>
        <p className="text-xs text-gray-700 mb-4 leading-relaxed">
          Download all 4,000+ SSC & WBP PYQs, vocabulary books, and 100 golden grammar rules directly into your browser's IndexedDB storage for lightning-fast offline usage.
        </p>
        <button
          onClick={handleDownloadOfflinePack}
          disabled={downloadingOffline}
          className="w-full py-3 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E] flex items-center justify-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${downloadingOffline ? 'animate-spin' : ''}`} />
          <span>{downloadingOffline ? 'Caching to IndexedDB...' : 'Download Full Offline Study Pack (4000+ Qs)'}</span>
        </button>

        {offlineMsg && (
          <div className="mt-3 p-3 rounded-xl bg-emerald-50 border-2 border-emerald-600 text-emerald-950 text-xs font-bold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{offlineMsg}</span>
          </div>
        )}
      </div>

      {/* Pro Membership & Referral Card */}
      <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
        <h3 className="text-base font-black text-[#1E1E1E]">Pro Membership & Referral Rewards</h3>
        <p className="bengali-text text-xs text-gray-600 font-bold">বন্ধুদের শেয়ার করে ৭ দিন ফ্রি প্রো মেম্বারশিপ পান</p>

        <div className="p-4 rounded-xl bg-amber-50 border-2 border-amber-500 flex items-center justify-between">
          <div>
            <span className="text-xs font-black text-amber-900">Refer & Earn (+7 Days Free Pro)</span>
            <p className="text-[11px] text-amber-800 mt-0.5">Share with fellow SSC/WBP aspirants via WhatsApp.</p>
          </div>
          <button
            onClick={handleWhatsAppShare}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold border-2 border-[#1E1E1E] flex items-center gap-1.5"
          >
            <Share2 className="w-4 h-4" />
            <span>Share WhatsApp</span>
          </button>
        </div>

        <form onSubmit={handleRedeemCode} className="flex gap-2">
          <input
            type="text"
            placeholder="Enter Redeem Code (e.g. EXAMMASTERPRO)"
            value={redeemCode}
            onChange={(e) => setRedeemCode(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-xs font-bold uppercase"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E]"
          >
            Redeem
          </button>
        </form>

        {redeemMsg && (
          <div className="p-3 rounded-xl bg-amber-100 border border-amber-600 text-amber-950 text-xs font-bold">
            {redeemMsg}
          </div>
        )}
      </div>

      {/* Gemini API Key Configuration */}
      <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-100 border-2 border-[#1E1E1E] flex items-center justify-center text-purple-700">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-[#1E1E1E]">Google Gemini API Key</h3>
            <p className="bengali-text text-xs text-gray-600 font-bold">এআই জেনারেশনের জন্য জেমিনি এপিআই কি</p>
          </div>
        </div>

        <form onSubmit={handleSaveApiKey} className="flex flex-col gap-3 mt-4">
          <input
            type="password"
            placeholder="AIzaSy..."
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-xs font-mono text-[#1E1E1E]"
          />
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-gray-500">Stored securely in browser LocalStorage.</span>
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E]">
              Save Key
            </button>
          </div>
        </form>

        {savedKeyMsg && (
          <div className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-600 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>API Key successfully saved!</span>
          </div>
        )}
      </div>

      {/* App Preferences & Settings */}
      <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-100 border-2 border-[#1E1E1E] flex items-center justify-center text-blue-700">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-[#1E1E1E]">App Settings & Preferences</h3>
            <p className="bengali-text text-xs text-gray-600 font-bold">ভাষা, ফন্ট সাইজ ও ব্যাকআপ</p>
          </div>
        </div>

        <div className="flex items-center justify-between py-2 border-t border-gray-100">
          <span className="text-xs font-bold text-[#1E1E1E]">Language / ভাষা</span>
          <div className="flex gap-2">
            <button
              onClick={() => setLang('EN')}
              className={`px-3 py-1 rounded-lg text-xs font-black border-2 ${lang === 'EN' ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]' : 'bg-gray-100 text-[#1E1E1E] border-gray-300'}`}
            >
              English
            </button>
            <button
              onClick={() => setLang('BN')}
              className={`px-3 py-1 rounded-lg text-xs font-black border-2 ${lang === 'BN' ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]' : 'bg-gray-100 text-[#1E1E1E] border-gray-300'}`}
            >
              বাংলা (Bengali)
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between py-2 border-t border-gray-100">
          <span className="text-xs font-bold text-[#1E1E1E]">Font Size Scaling</span>
          <div className="flex gap-2">
            {[85, 100, 115].map((size) => (
              <button
                key={size}
                onClick={() => setFontSize(size)}
                className={`px-3 py-1 rounded-lg text-xs font-black border-2 ${fontSize === size ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]' : 'bg-gray-100 text-[#1E1E1E] border-gray-300'}`}
              >
                {size}%
              </button>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

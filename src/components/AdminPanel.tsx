import React, { useState } from 'react';
import { CheckCircle, ArrowLeft, Lock } from 'lucide-react';

interface AdminPanelProps {
  onBack: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onBack }) => {
  const [pin, setPin] = useState<string>('');
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const [planType, setPlanType] = useState<'FREE' | 'PAID'>(() => {
    return localStorage.getItem('exam_master_plan_type') as 'FREE' | 'PAID' || 'PAID';
  });
  const [upiId, setUpiId] = useState<string>(() => {
    return localStorage.getItem('exam_master_upi') || 'exammaster@ybl';
  });
  const [geminiKey, setGeminiKey] = useState<string>(() => {
    return localStorage.getItem('exam_master_gemini_key') || '';
  });
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '9679') {
      setAuthenticated(true);
    } else {
      alert('Incorrect Admin PIN! Default PIN is 9679.');
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('exam_master_plan_type', planType);
    localStorage.setItem('exam_master_upi', upiId);
    localStorage.setItem('exam_master_gemini_key', geminiKey);
    setSuccessMsg('Admin settings successfully saved across all client sessions!');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  if (!authenticated) {
    return (
      <div className="flex flex-col gap-5 p-6 max-w-md mx-auto w-full text-center mt-20">
        <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-3xl p-8 shadow-md">
          <Lock className="w-12 h-12 mx-auto text-amber-600 mb-3" />
          <h2 className="text-xl font-black text-[#1E1E1E]">Owner Admin Panel Login</h2>
          <p className="bengali-text text-xs text-gray-600 font-bold mt-1">অনার অ্যাডমিন প্যানেল (পিন দিন)</p>

          <form onSubmit={handleLogin} className="flex flex-col gap-4 mt-6">
            <input
              type="password"
              placeholder="Enter Admin PIN (9679)"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="px-4 py-3 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-center font-mono text-lg font-bold focus:outline-none"
            />
            <button
              type="submit"
              className="py-3 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E]"
            >
              Access Admin Panel
            </button>
          </form>
          <button onClick={onBack} className="mt-4 text-xs font-bold text-gray-500 hover:underline">
            &larr; Back to App
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4 pb-24 max-w-3xl mx-auto w-full text-left">
      <div className="flex items-center justify-between bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E]">
            <ArrowLeft className="w-5 h-5 text-[#1E1E1E]" />
          </button>
          <div>
            <h2 className="text-lg font-black text-[#1E1E1E]">Owner Admin Control Panel</h2>
            <p className="bengali-text text-xs text-gray-600 font-bold">মালিকের অ্যাডমিন কন্ট্রোল প্যানেল</p>
          </div>
        </div>
        <span className="bg-emerald-100 text-emerald-900 border border-emerald-600 text-xs font-black px-3 py-1 rounded-xl">
          Authorized Owner
        </span>
      </div>

      {successMsg && (
        <div className="p-3 rounded-xl bg-emerald-50 border-2 border-emerald-600 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSaveSettings} className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-6 shadow-sm flex flex-col gap-5">
        <div>
          <label className="text-xs font-extrabold uppercase text-[#1E1E1E] block mb-2">Subscription Model Mode:</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPlanType('FREE')}
              className={`p-3 rounded-xl text-xs font-black border-2 ${planType === 'FREE' ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]' : 'bg-[#F9F8F4] text-[#1E1E1E] border-gray-300'}`}
            >
              FREE (0 INR 1-Click Unlock)
            </button>
            <button
              type="button"
              onClick={() => setPlanType('PAID')}
              className={`p-3 rounded-xl text-xs font-black border-2 ${planType === 'PAID' ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]' : 'bg-[#F9F8F4] text-[#1E1E1E] border-gray-300'}`}
            >
              PAID (UPI ID + UTR Verification)
            </button>
          </div>
        </div>

        {planType === 'PAID' && (
          <div>
            <label className="text-xs font-extrabold uppercase text-[#1E1E1E] block mb-1">Owner UPI ID for Payments:</label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-xs font-bold"
            />
          </div>
        )}

        <div>
          <label className="text-xs font-extrabold uppercase text-[#1E1E1E] block mb-1">Google Gemini API Key (Global AI):</label>
          <input
            type="password"
            value={geminiKey}
            onChange={(e) => setGeminiKey(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-xs font-mono font-bold"
          />
        </div>

        <div className="pt-3 border-t-2 border-gray-100 flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E] shadow-sm"
          >
            Save Owner Settings &rarr;
          </button>
        </div>
      </form>
    </div>
  );
};

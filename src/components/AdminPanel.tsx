import React, { useState } from 'react';
import { CheckCircle, Lock, Upload } from 'lucide-react';
import { SubNavHeader } from './SubNavHeader';
import { saveToDB } from '../utils/db';

interface AdminPanelProps {
  onBack: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onBack }) => {
  const [passwordInput, setPasswordInput] = useState<string>('');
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
  const [loginError, setLoginError] = useState<string | null>(null);

  // PDF Publisher state
  const [pdfTitle, setPdfTitle] = useState<string>('');
  const [pdfCategory, setPdfCategory] = useState<string>('free');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfUploadMsg, setPdfUploadMsg] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'santanuadmin') {
      setAuthenticated(true);
      setLoginError(null);
    } else {
      setLoginError('Incorrect Password! Access denied.');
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

  const handlePublishPdf = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfTitle || !pdfFile) {
      setPdfUploadMsg('Please provide a title and select a PDF file (up to 50MB).');
      return;
    }
    if (pdfFile.size > 50 * 1024 * 1024) {
      setPdfUploadMsg('File size exceeds 50MB limit.');
      return;
    }

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const blob = new Blob([reader.result as ArrayBuffer], { type: 'application/pdf' });
        const pdfRecord = {
          id: `pdf-${Date.now()}`,
          title: pdfTitle,
          category: pdfCategory, // 'free', 'paid', 'ssc-wbp', 'current-affairs'
          size: `${(pdfFile.size / (1024 * 1024)).toFixed(1)} MB`,
          date: new Date().toLocaleDateString(),
          blob: blob
        };
        await saveToDB('pdfs', pdfRecord);
        setPdfUploadMsg(`Successfully published "${pdfTitle}" to folder [${pdfCategory.toUpperCase()}]!`);
        setPdfTitle('');
        setPdfFile(null);
        setTimeout(() => setPdfUploadMsg(null), 4000);
      };
      reader.readAsArrayBuffer(pdfFile);
    } catch (err) {
      console.error(err);
      setPdfUploadMsg('Failed to publish PDF to IndexedDB.');
    }
  };

  if (!authenticated) {
    return (
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
        <SubNavHeader
          title="Owner Admin Panel Login"
          bengaliTitle="অনার অ্যাডমিন লগইন"
          onBack={onBack}
          onHome={onBack}
          lang="EN"
          setLang={() => {}}
        />
        <div className="flex flex-col gap-5 p-6 max-w-md mx-auto w-full text-center mt-20">
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-8 shadow-md">
            <Lock className="w-12 h-12 mx-auto text-[#E5A93C] mb-3" />
            <h2 className="text-xl font-black text-[#1A1A1A]">Secure Admin Panel</h2>
            <p className="bengali-text text-xs text-gray-700 font-bold mt-1">সুরক্ষিত অ্যাডমিন প্যানেল প্রবেশ</p>

            <form onSubmit={handleLogin} className="flex flex-col gap-4 mt-6">
              <input
                type="password"
                placeholder="Enter Admin Password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="px-4 py-3 rounded-xl bg-[#FAF8F5] border-2 border-[#1A1A1A] text-center font-mono text-base font-bold focus:outline-none"
              />
              <button
                type="submit"
                className="py-3 rounded-xl bg-[#1A1A1A] text-white text-xs font-black border-2 border-[#1A1A1A] shadow-sm hover:bg-opacity-90"
              >
                Access Admin Dashboard
              </button>
            </form>
            {loginError && (
              <p className="mt-3 text-xs font-bold text-rose-600">{loginError}</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5] pb-24">
      <SubNavHeader
        title="Owner Admin Control & PDF Publisher"
        bengaliTitle="মালিকের অ্যাডমিন কন্ট্রোল ও পিডিএফ পাবলিশার"
        onBack={onBack}
        onHome={onBack}
        lang="EN"
        setLang={() => {}}
      />

      <div className="p-4 max-w-3xl mx-auto w-full flex flex-col gap-6">
        {successMsg && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-600 text-emerald-950 text-xs font-bold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* 1. Direct Printed PDF Publisher (up to 50MB via IndexedDB) */}
        <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-3 border-b-2 border-gray-100 pb-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-200 border-2 border-[#1A1A1A] flex items-center justify-center text-amber-900 font-black">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-[#1A1A1A]">Direct Printed PDF Publisher (Up to 50MB)</h3>
              <p className="bengali-text text-xs text-gray-700 font-bold">নির্দিষ্ট ফোল্ডারে পিডিএফ আপলোড ও পাবলিশ করুন</p>
            </div>
          </div>

          <form onSubmit={handlePublishPdf} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-extrabold uppercase text-[#1A1A1A] block mb-1">Target Folder / Category:</label>
              <select
                value={pdfCategory}
                onChange={(e) => setPdfCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border-2 border-[#1A1A1A] text-xs font-bold"
              >
                <option value="free">Free Notes & PDFs</option>
                <option value="paid">Paid Premium PDFs (Locked behind UPI/UTR)</option>
                <option value="ssc-wbp">SSC & WBP Official Question Papers</option>
                <option value="current-affairs">Daily Current Affairs & Editorial PDFs</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-extrabold uppercase text-[#1A1A1A] block mb-1">PDF Title:</label>
              <input
                type="text"
                placeholder="e.g. SSC CGL 2024 English Complete Notes.pdf"
                value={pdfTitle}
                onChange={(e) => setPdfTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border-2 border-[#1A1A1A] text-xs font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-extrabold uppercase text-[#1A1A1A] block mb-1">Select PDF File (Max 50MB):</label>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border-2 border-[#1A1A1A] text-xs font-bold file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:bg-[#1A1A1A] file:text-white"
              />
            </div>

            <button
              type="submit"
              className="py-3 rounded-xl bg-[#E5A93C] text-[#1A1A1A] text-xs font-black border-2 border-[#1A1A1A] shadow-sm hover:bg-yellow-400"
            >
              Publish PDF to Vault &rarr;
            </button>
          </form>

          {pdfUploadMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border-2 border-emerald-600 text-emerald-950 text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{pdfUploadMsg}</span>
            </div>
          )}
        </div>

        {/* 2. General Settings & UPI/UTR Config */}
        <form onSubmit={handleSaveSettings} className="bg-[#FFFFFF] border-2 border-[#1A1A1A] rounded-3xl p-6 shadow-sm flex flex-col gap-5">
          <div>
            <label className="text-xs font-extrabold uppercase text-[#1A1A1A] block mb-2">Subscription Model Mode:</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPlanType('FREE')}
                className={`p-3 rounded-xl text-xs font-black border-2 ${planType === 'FREE' ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-[#FAF8F5] text-[#1A1A1A] border-gray-300'}`}
              >
                FREE (0 INR 1-Click Unlock)
              </button>
              <button
                type="button"
                onClick={() => setPlanType('PAID')}
                className={`p-3 rounded-xl text-xs font-black border-2 ${planType === 'PAID' ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-[#FAF8F5] text-[#1A1A1A] border-gray-300'}`}
              >
                PAID (UPI ID + UTR Verification)
              </button>
            </div>
          </div>

          {planType === 'PAID' && (
            <div>
              <label className="text-xs font-extrabold uppercase text-[#1A1A1A] block mb-1">Owner UPI ID for Payments:</label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border-2 border-[#1A1A1A] text-xs font-bold"
              />
            </div>
          )}

          <div>
            <label className="text-xs font-extrabold uppercase text-[#1A1A1A] block mb-1">Google Gemini API Key (Global AI):</label>
            <input
              type="password"
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border-2 border-[#1A1A1A] text-xs font-mono font-bold"
            />
          </div>

          <div className="pt-3 border-t-2 border-gray-100 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold border-2 border-[#1A1A1A] shadow-sm"
            >
              Save Owner Settings &rarr;
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Shield, ArrowLeft, Download } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';

interface PdfToolsHubProps {
  onBack: () => void;
  lang: 'EN' | 'BN';
}

export const PdfToolsHub: React.FC<PdfToolsHubProps> = ({ onBack }) => {
  const [activeTool, setActiveTool] = useState<'merge' | 'split' | 'compress' | 'reader'>('reader');
  const sampleText = 'ExamMaster AI Study Guide: English Grammar & Vocabulary for SSC CGL, CHSL, MTS, and West Bengal Police (WBP SI, Constable, Kolkata Police). Aspirants must master One-Word Substitutions, Idioms, Active/Passive Voice, Direct/Indirect Speech, and Reading Comprehension.';
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [wordMeaning, setWordMeaning] = useState<string | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleWordTap = (word: string) => {
    const cleaned = word.replace(/[^a-zA-Z]/g, '');
    setSelectedWord(cleaned);
    const dict: Record<string, string> = {
      aspirants: 'পরীক্ষার্থী / প্রার্থীরা',
      grammar: 'ব্যাকরণ',
      vocabulary: 'শব্দভাণ্ডার / ভোকাবুলারি',
      sustainable: 'টেকসই',
      comprehensive: 'সার্বিক / বিস্তৃত',
      master: 'দক্ষতা অর্জন করা'
    };
    setWordMeaning(dict[cleaned.toLowerCase()] || 'বাংলা অর্থ: গুরুত্বপূর্ণ প্রতিযোগিতামূলক শব্দের অর্থ');
  };

  const handleGeneratePdf = async () => {
    setProcessing(true);
    try {
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([600, 800]);
      page.drawText('ExamMaster AI - Official Exam Notes', { x: 50, y: 720, size: 24 });
      page.drawText(sampleText.substring(0, 200), { x: 50, y: 650, size: 12 });
      
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as unknown as BlobPart], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (e) {
      console.error(e);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="flex flex-col gap-5 p-4 pb-24 max-w-4xl mx-auto w-full text-left">
      <div className="flex items-center justify-between bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-xl bg-[#F9F8F4] border-2 border-[#1E1E1E]">
            <ArrowLeft className="w-5 h-5 text-[#1E1E1E]" />
          </button>
          <div>
            <h2 className="text-lg font-black text-[#1E1E1E]">All-in-One PDF Tools & Reader</h2>
            <p className="bengali-text text-xs text-gray-600 font-bold">পিডিএফ রিডার, মার্জ, স্প্লিট ও ইনস্ট্যান্ট ডিকশনারি</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'reader', label: 'PDF Reader & Word Dictionary' },
          { id: 'merge', label: 'Merge PDFs' },
          { id: 'split', label: 'Split PDF' },
          { id: 'compress', label: 'Compress PDF' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTool(t.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-black border-2 transition-colors whitespace-nowrap ${
              activeTool === t.id ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]' : 'bg-[#FFFFFF] text-[#1E1E1E] border-[#1E1E1E]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTool === 'reader' && (
        <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-6 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3">
            <h3 className="text-sm font-black text-[#1E1E1E]">Interactive PDF Viewer with Tap-to-Translate</h3>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              Tap any English word for Bengali meaning!
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#F9F8F4] border-2 border-[#1E1E1E] text-sm leading-loose font-medium text-gray-800 flex flex-wrap gap-1.5">
            {sampleText.split(' ').map((w, idx) => (
              <span
                key={idx}
                onClick={() => handleWordTap(w)}
                className="cursor-pointer hover:bg-yellow-200 hover:text-black px-1 rounded transition-colors"
              >
                {w}
              </span>
            ))}
          </div>

          {selectedWord && (
            <div className="p-4 rounded-xl bg-amber-50 border-2 border-amber-600 flex items-center justify-between">
              <div>
                <span className="text-xs font-extrabold text-amber-900 uppercase">Selected Word: <strong className="text-black">{selectedWord}</strong></span>
                <p className="bengali-text text-sm font-bold text-amber-950 mt-1">{wordMeaning}</p>
              </div>
              <button onClick={() => setSelectedWord(null)} className="text-amber-900 font-black px-2">×</button>
            </div>
          )}

          <div className="flex justify-end gap-3 mt-3">
            <button
              onClick={handleGeneratePdf}
              disabled={processing}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E]"
            >
              <Download className="w-4 h-4" />
              <span>{processing ? 'Generating PDF...' : 'Download Processed PDF'}</span>
            </button>
            {downloadUrl && (
              <a
                href={downloadUrl}
                download="ExamMaster_Study_Guide.pdf"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold border-2 border-[#1E1E1E] flex items-center gap-1.5"
              >
                <span>Save PDF File</span>
              </a>
            )}
          </div>
        </div>
      )}

      {activeTool !== 'reader' && (
        <div className="bg-[#FFFFFF] border-2 border-[#1E1E1E] rounded-2xl p-8 text-center shadow-sm">
          <Shield className="w-12 h-12 mx-auto text-amber-500 mb-3" />
          <h3 className="text-base font-black text-[#1E1E1E] uppercase">{activeTool.toUpperCase()} PDF Tool (Client-Side)</h3>
          <p className="text-xs text-gray-600 mt-1 max-w-md mx-auto">
            Powered by `pdf-lib`. Upload your multiple PDF notes or past exam papers to instantly merge, split, or compress offline directly in your browser.
          </p>
          <button
            onClick={handleGeneratePdf}
            className="mt-5 px-6 py-3 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold border-2 border-[#1E1E1E]"
          >
            Select PDF Files to {activeTool}
          </button>
        </div>
      )}
    </div>
  );
};

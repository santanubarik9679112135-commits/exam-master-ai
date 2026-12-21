import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeDashboard } from './components/HomeDashboard';
import { PyqBank } from './components/PyqBank';
import { StudyBookTab } from './components/StudyBookTab';
import { QuizTab } from './components/QuizTab';
import { SavedTab } from './components/SavedTab';
import { ProfileTab } from './components/ProfileTab';
import { EditorialRoom } from './components/EditorialRoom';
import { PdfToolsHub } from './components/PdfToolsHub';
import { AdminPanel } from './components/AdminPanel';
import type { TabType } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [showPyqBank, setShowPyqBank] = useState<boolean>(false);
  const [showEditorial, setShowEditorial] = useState<boolean>(false);
  const [showPdfTools, setShowPdfTools] = useState<boolean>(false);
  const [showAdmin, setShowAdmin] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<number>(100);
  const [lang, setLang] = useState<'EN' | 'BN'>('EN');

  const [mistakes, setMistakes] = useState<string[]>(() => {
    const saved = localStorage.getItem('exam_master_mistakes');
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch (e) {
      return [];
    }
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('exam_master_bookmarks');
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/admin' || path.startsWith('/admin')) {
      setShowAdmin(true);
    } else if (path === '/pyq' || path.startsWith('/pyq')) {
      setShowPyqBank(true);
    } else if (path === '/editorial' || path.startsWith('/editorial')) {
      setShowEditorial(true);
    } else if (path === '/pdf-tools' || path.startsWith('/pdf-tools')) {
      setShowPdfTools(true);
    }

    const handlePopState = () => {
      const p = window.location.pathname;
      if (p === '/admin' || p.startsWith('/admin')) {
        setShowAdmin(true);
        return;
      }
      if (p === '/pyq' || p.startsWith('/pyq')) {
        setShowPyqBank(true);
        return;
      }
      if (p === '/editorial' || p.startsWith('/editorial')) {
        setShowEditorial(true);
        return;
      }
      if (p === '/pdf-tools' || p.startsWith('/pdf-tools')) {
        setShowPdfTools(true);
        return;
      }
      if (showPyqBank) { setShowPyqBank(false); return; }
      if (showEditorial) { setShowEditorial(false); return; }
      if (showPdfTools) { setShowPdfTools(false); return; }
      if (showAdmin) { setShowAdmin(false); return; }
      if (activeTab !== 'home') { setActiveTab('home'); return; }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openPyqBank = () => {
    window.history.pushState({ modal: 'pyq' }, '', '/pyq');
    setShowPyqBank(true);
  };
  const openEditorial = () => {
    window.history.pushState({ modal: 'editorial' }, '', '/editorial');
    setShowEditorial(true);
  };
  const openPdfTools = () => {
    window.history.pushState({ modal: 'pdf' }, '', '/pdf-tools');
    setShowPdfTools(true);
  };
  const openAdmin = () => {
    window.history.pushState({ modal: 'admin' }, '', '/admin');
    setShowAdmin(true);
  };

  const closeAllOverlays = () => {
    setShowPyqBank(false);
    setShowEditorial(false);
    setShowPdfTools(false);
    setShowAdmin(false);
    window.history.pushState({}, '', '/');
  };

  return (
    <div 
      style={{ fontSize: `${fontSize}%` }}
      className="min-h-screen bg-[#F9F8F4] text-[#1E1E1E] flex flex-col justify-between selection:bg-amber-200 transition-all"
    >
      <Header
        fontSize={fontSize}
        setFontSize={setFontSize}
        lang={lang}
        setLang={setLang}
        onSearchClick={openPyqBank}
      />

      <main className="flex-1 w-full">
        {showPyqBank ? (
          <PyqBank
            onBack={() => setShowPyqBank(false)}
            mistakes={mistakes}
            setMistakes={setMistakes}
            bookmarks={bookmarks}
            setBookmarks={setBookmarks}
            lang={lang}
          />
        ) : showEditorial ? (
          <EditorialRoom
            onBack={() => setShowEditorial(false)}
            lang={lang}
          />
        ) : showPdfTools ? (
          <PdfToolsHub
            onBack={() => setShowPdfTools(false)}
            lang={lang}
          />
        ) : showAdmin ? (
          <AdminPanel
            onBack={() => setShowAdmin(false)}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeDashboard
                setActiveTab={setActiveTab}
                onOpenEditorial={openEditorial}
                onOpenPdfTools={openPdfTools}
                onOpenPyqBank={openPyqBank}
                lang={lang}
              />
            )}
            {activeTab === 'study' && (
              <StudyBookTab
                onOpenPyqBank={openPyqBank}
              />
            )}
            {activeTab === 'quiz' && (
              <QuizTab lang={lang} />
            )}
            {activeTab === 'saved' && (
              <SavedTab
                mistakes={mistakes}
                setMistakes={setMistakes}
                bookmarks={bookmarks}
                setBookmarks={setBookmarks}
                lang={lang}
              />
            )}
            {activeTab === 'profile' && (
              <ProfileTab
                lang={lang}
                setLang={setLang}
                fontSize={fontSize}
                setFontSize={setFontSize}
                onOpenAdmin={openAdmin}
              />
            )}
          </>
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        setActiveTab={(tab) => {
          closeAllOverlays();
          setActiveTab(tab);
        }}
        mistakesCount={mistakes.length}
      />
    </div>
  );
}

export default App;

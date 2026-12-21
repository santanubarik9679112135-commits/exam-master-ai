import React from 'react';
import { Home, BookOpen, Award, BookmarkCheck, User } from 'lucide-react';
import type { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  mistakesCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  mistakesCount
}) => {
  const tabs = [
    { id: 'home' as TabType, label: 'Home', icon: Home },
    { id: 'study' as TabType, label: 'Study Book', icon: BookOpen },
    { id: 'quiz' as TabType, label: 'Quiz', icon: Award },
    { id: 'saved' as TabType, label: 'Saved', icon: BookmarkCheck, badge: mistakesCount > 0 ? mistakesCount : undefined },
    { id: 'profile' as TabType, label: 'Profile', icon: User },
  ];

  return (
    <nav aria-label="Bottom Navigation" className="sticky bottom-0 z-40 bg-[#FFFFFF] border-t-2 border-[#1E1E1E] px-2 py-2 flex items-center justify-around shadow-lg">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
              isActive
                ? 'bg-[#1E1E1E] text-[#FFFFFF] shadow-sm'
                : 'text-[#1E1E1E] hover:bg-gray-100'
            }`}
          >
            <div className="relative">
              <Icon className="w-5 h-5" />
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full border border-white">
                  {tab.badge}
                </span>
              )}
            </div>
            <span className="text-[11px] font-bold mt-1 tracking-tight">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

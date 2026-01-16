
import React, { useState } from 'react';
import { Section } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeSection: Section;
  onSectionChange: (section: Section) => void;
  userId: string;
}

const Layout: React.FC<LayoutProps> = ({ children, activeSection, onSectionChange, userId }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems: { id: Section; label: string }[] = [
    { id: 'video-lessons', label: 'Видео-уроки' },
    { id: 'neuro-prompts', label: 'Промпты для нейроагентов' },
    { id: 'documentation', label: 'Документация' },
    { id: 'voice-prompts', label: 'Промпты для голосовых ассистентов' },
    { id: 'sales-emails', label: 'Шаблоны продающих писем' },
    { id: 'client-gen', label: 'Генерация клиентов (скрипты)' },
  ];

  const handleNav = (id: Section) => {
    onSectionChange(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed md:relative z-50 w-72 h-full bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h1 className="text-xl font-bold text-indigo-600 tracking-tight">Expert Cabinet</h1>
          <button className="md:hidden text-gray-400" onClick={() => setIsMobileMenuOpen(false)}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-gray-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-100 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Student Access</div>
            <div className="text-xs font-mono text-gray-500 truncate w-40">{userId}</div>
          </div>
          <a href="#/admin" className="p-2 text-gray-300 hover:text-indigo-600 transition-colors" title="Панель администратора">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </a>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <button className="md:hidden p-2 text-gray-500" onClick={() => setIsMobileMenuOpen(true)}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
            <div className="text-sm text-gray-500 font-medium">
              {menuItems.find(m => m.id === activeSection)?.label}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="hidden sm:inline text-xs font-semibold text-slate-500 uppercase tracking-wide">Secure Session</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-20 relative hide-scrollbar">
          {children}
        </div>

        {/* Watermark */}
        <div className="absolute bottom-4 left-0 right-0 pointer-events-none flex justify-center">
          <div className="bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full border border-gray-200 text-[10px] text-gray-400 font-medium shadow-sm">
            Доступ предоставлен пользователю ID: <span className="font-mono text-gray-600">{userId}</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;

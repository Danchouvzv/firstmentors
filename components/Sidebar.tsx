import React from 'react';
import { ViewState, Language } from '../types';
import { LayoutDashboard, BookOpen, Library, LifeBuoy, LogOut, Hexagon, Shield, Sun, Moon, Globe, Code2 } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
  lang: Language;
  setLang: (l: Language) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
    currentView, onChangeView, onLogout,
    theme, setTheme, lang, setLang
}) => {
    
  const t = TRANSLATIONS.sidebar;

  const navItems: { id: ViewState; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'dashboard', label: t.dashboard[lang], icon: <LayoutDashboard size={18} /> },
    { id: 'courses', label: t.courses[lang], icon: <BookOpen size={18} />, badge: '8' },
    { id: 'resources', label: t.resources[lang], icon: <Library size={18} /> },
    { id: 'vault', label: 'Code Vault', icon: <Code2 size={18} /> },
    { id: 'support', label: t.support[lang], icon: <LifeBuoy size={18} /> },
  ];

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const cycleLang = () => {
      if (lang === 'en') setLang('ru');
      else if (lang === 'ru') setLang('kz');
      else setLang('en');
  };

  return (
    <div className="w-64 bg-white/95 dark:bg-black/95 backdrop-blur-xl text-neutral-600 dark:text-neutral-400 flex flex-col h-screen fixed left-0 top-0 border-r border-neutral-200 dark:border-white/10 z-40 transition-all duration-300">
      
      {/* HEADER LOGO */}
      <div className="p-6 pb-8 border-b border-neutral-200 dark:border-white/5 relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-pink-500/10 dark:from-pink-900/20 to-transparent pointer-events-none"></div>
        
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-white/10 flex items-center justify-center text-white shadow-[0_0_15px_rgba(236,72,153,0.1)] group cursor-pointer hover:border-pink-500/50 transition-colors">
            <Hexagon className="text-pink-500 fill-pink-500/10" size={20} />
          </div>
          <div>
            <h1 className="text-neutral-900 dark:text-white font-bold text-base tracking-tight leading-none">USTEM</h1>
            <div className="flex items-center gap-1.5 mt-1">
               <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_#22c55e]"></span>
               <span className="text-[10px] text-green-500 font-mono uppercase tracking-widest">Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        <div className="px-3 mb-2 text-[10px] font-mono text-neutral-500 dark:text-neutral-600 uppercase tracking-widest">{t.interface[lang]}</div>
        {navItems.map((item) => {
           const isActive = currentView === item.id;
           return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`w-full flex items-center justify-between px-3 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                isActive
                  ? 'bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-white/10 shadow-inner'
                  : 'hover:bg-neutral-100/50 dark:hover:bg-white/5 hover:text-neutral-900 dark:hover:text-white border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3 relative z-10">
                <span className={`${isActive ? 'text-pink-500' : 'text-neutral-400 dark:text-neutral-500 group-hover:text-pink-500 transition-colors'}`}>
                    {item.icon}
                </span>
                <span className="font-medium text-sm tracking-wide">{item.label}</span>
              </div>
              
              {item.badge && (
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                      isActive ? 'bg-pink-500/20 border-pink-500/30 text-pink-500' : 'bg-neutral-200 dark:bg-neutral-800 border-neutral-300 dark:border-neutral-700 text-neutral-500'
                  }`}>
                      {item.badge}
                  </span>
              )}

              {/* Active Indicator Bar */}
              {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-0.5 bg-pink-500 rounded-r-full shadow-[0_0_8px_#ec4899]"></div>
              )}
            </button>
           );
        })}

        {/* SETTINGS / CONTROLS SECTION */}
        <div className="px-3 mb-2 mt-8 text-[10px] font-mono text-neutral-500 dark:text-neutral-600 uppercase tracking-widest">{t.settings[lang]}</div>
        
        {/* Language Toggle */}
        <button 
            onClick={cycleLang}
            className="w-full flex items-center justify-between px-3 py-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-white/5 transition-all text-sm group"
        >
            <div className="flex items-center gap-3">
                <Globe size={18} className="text-neutral-400 group-hover:text-blue-400 transition-colors"/>
                <span>Language</span>
            </div>
            <span className="text-[10px] font-bold font-mono uppercase bg-neutral-200 dark:bg-white/10 px-2 py-1 rounded text-neutral-600 dark:text-white">
                {lang}
            </span>
        </button>

        {/* Theme Toggle */}
        <button 
            onClick={toggleTheme}
            className="w-full flex items-center justify-between px-3 py-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-white/5 transition-all text-sm group"
        >
            <div className="flex items-center gap-3">
                {theme === 'light' ? <Sun size={18} className="text-neutral-400 group-hover:text-yellow-500"/> : <Moon size={18} className="text-neutral-400 group-hover:text-blue-400"/>}
                <span>Theme</span>
            </div>
            <span className="text-[10px] font-bold font-mono uppercase bg-neutral-200 dark:bg-white/10 px-2 py-1 rounded text-neutral-600 dark:text-white">
                {theme}
            </span>
        </button>

      </nav>

      {/* FOOTER / USER STATS */}
      <div className="p-4 border-t border-neutral-200 dark:border-white/5 bg-neutral-50 dark:bg-neutral-900/20">
        
        {/* Mini Progress - Clickable */}
        <div 
          onClick={() => onChangeView('profile')}
          className="bg-white dark:bg-black/40 rounded-xl p-3 mb-3 border border-neutral-200 dark:border-white/5 cursor-pointer hover:border-pink-500/30 hover:shadow-md transition-all group"
        >
            <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-1.5">
                    <Shield size={12} className="text-yellow-500" />
                    <span className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">Level 04</span>
                </div>
                <span className="text-[10px] font-mono text-pink-500">85%</span>
            </div>
            <div className="w-full h-1 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-yellow-600 to-pink-600 w-[85%]"></div>
            </div>
        </div>

        <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-neutral-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-all group"
        >
          <LogOut size={16} />
          <span className="font-medium text-xs uppercase tracking-wider group-hover:translate-x-1 transition-transform">{t.logout[lang]}</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
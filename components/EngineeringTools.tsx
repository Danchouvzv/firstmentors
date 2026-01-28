import React, { useState } from 'react';
import { Timer, FileText, Wrench, Terminal, X, Play, Pause, RotateCcw, Copy, Check, Zap } from 'lucide-react';
import { Language } from '../types';

interface EngineeringToolsProps {
  lang: Language;
  theme?: 'light' | 'dark';
}

const EngineeringTools: React.FC<EngineeringToolsProps> = ({ lang, theme = 'dark' }) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [copiedGitCommand, setCopiedGitCommand] = useState(false);
  const [checklist, setChecklist] = useState<boolean[]>([false, false, false, false, false]);

  // Match Timer
  React.useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setTimerSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const toggleChecklistItem = (index: number) => {
    const newChecklist = [...checklist];
    newChecklist[index] = !newChecklist[index];
    setChecklist(newChecklist);
  };

  const completionPercentage = Math.round((checklist.filter(Boolean).length / checklist.length) * 100);

  const tools = [
    {
      id: 'timer',
      icon: Timer,
      label: { en: 'Match Timer', ru: 'Таймер матча', kz: 'Матчтың таймері' },
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      bgGradient: theme === 'light' 
        ? 'from-blue-50 to-cyan-50' 
        : 'from-blue-950/50 via-cyan-950/30 to-teal-950/50',
      shadow: 'shadow-blue-500/20',
      glow: 'group-hover:shadow-blue-500/40'
    },
    {
      id: 'manual',
      icon: FileText,
      label: { en: 'Game Manual', ru: 'Игровое руководство', kz: 'Ойын нұсқаулығы' },
      gradient: 'from-orange-500 via-amber-500 to-yellow-500',
      bgGradient: theme === 'light' 
        ? 'from-orange-50 to-amber-50' 
        : 'from-orange-950/50 via-amber-950/30 to-yellow-950/50',
      shadow: 'shadow-orange-500/20',
      glow: 'group-hover:shadow-orange-500/40'
    },
    {
      id: 'inspection',
      icon: Wrench,
      label: { en: 'Inspection', ru: 'Инспекция', kz: 'Тексеру' },
      gradient: 'from-purple-500 via-pink-500 to-rose-500',
      bgGradient: theme === 'light' 
        ? 'from-purple-50 to-pink-50' 
        : 'from-purple-950/50 via-pink-950/30 to-rose-950/50',
      shadow: 'shadow-purple-500/20',
      glow: 'group-hover:shadow-purple-500/40'
    },
    {
      id: 'git',
      icon: Terminal,
      label: { en: 'Git Helper', ru: 'Git помощник', kz: 'Git көмектеші' },
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      bgGradient: theme === 'light' 
        ? 'from-green-50 to-emerald-50' 
        : 'from-green-950/50 via-emerald-950/30 to-teal-950/50',
      shadow: 'shadow-green-500/20',
      glow: 'group-hover:shadow-green-500/40'
    }
  ];

  return (
    <>
      {/* Toolkit Grid */}
      <div className="relative">
        <div className="flex items-center justify-between px-2 mb-4">
          <div className="flex items-center gap-2">
            <Zap size={16} className={`${theme === 'light' ? 'text-pink-600' : 'text-pink-400'}`} />
            <span className={`text-xs font-bold uppercase tracking-widest ${
              theme === 'light' ? 'text-neutral-700' : 'text-neutral-300'
            }`}>
              Engineering Tools
            </span>
          </div>
          <div className={`w-2 h-2 rounded-full animate-pulse ${
            theme === 'light' ? 'bg-pink-500' : 'bg-pink-400'
          }`} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => setActiveModal(tool.id)}
                className={`group relative overflow-hidden flex flex-col items-center justify-center gap-4 p-6 rounded-2xl border transition-all duration-500 ${tool.shadow} hover:${tool.glow} hover:-translate-y-1 ${
                  theme === 'light'
                    ? 'bg-white border-neutral-200 hover:border-neutral-300 shadow-lg hover:shadow-xl'
                    : 'bg-gradient-to-br from-neutral-900 to-neutral-950 border-white/10 hover:border-white/30 shadow-xl'
                }`}
              >
                {/* Animated gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tool.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Animated orb effect */}
                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${tool.gradient} rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-all duration-700 group-hover:scale-150`} />
                
                <div className="relative z-10">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${tool.gradient} group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <Icon size={28} className="text-white" />
                  </div>
                </div>
                
                <span className={`relative z-10 text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 ${
                  theme === 'light'
                    ? 'text-neutral-700 group-hover:text-neutral-900'
                    : 'text-neutral-300 group-hover:text-white'
                }`}>
                  {tool.label[lang]}
                </span>

                {/* Corner accent */}
                <div className={`absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${tool.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Match Timer Modal */}
      {activeModal === 'timer' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
          <div className={`rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl border animate-in zoom-in-95 duration-300 ${
            theme === 'light' 
              ? 'bg-white border-neutral-200' 
              : 'bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950 border-white/10'
          }`}>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
                  <Timer size={24} className="text-white" />
                </div>
                <h2 className={`text-2xl font-bold ${theme === 'light' ? 'text-neutral-900' : 'text-white'}`}>
                  {lang === 'ru' ? 'Таймер матча' : lang === 'kz' ? 'Матчтың таймері' : 'Match Timer'}
                </h2>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className={`p-2 rounded-xl transition-all hover:scale-110 ${
                  theme === 'light'
                    ? 'bg-neutral-100 hover:bg-neutral-200'
                    : 'bg-neutral-800 hover:bg-neutral-700'
                }`}
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative mb-8">
              <div className={`text-7xl font-mono font-bold text-center p-8 rounded-2xl backdrop-blur-xl border-2 ${
                timerRunning 
                  ? theme === 'light'
                    ? 'bg-gradient-to-br from-blue-100 to-cyan-100 border-blue-300 text-blue-600 shadow-lg shadow-blue-500/20'
                    : 'bg-gradient-to-br from-blue-950/50 to-cyan-950/50 border-blue-500/30 text-blue-400 shadow-lg shadow-blue-500/30'
                  : theme === 'light'
                  ? 'bg-gradient-to-br from-neutral-100 to-neutral-200 border-neutral-300 text-neutral-700'
                  : 'bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 border-neutral-700 text-neutral-300'
              } ${timerRunning ? 'animate-pulse' : ''}`}>
                {formatTime(timerSeconds)}
              </div>
              {timerRunning && (
                <div className="absolute -top-1 -right-1">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                </div>
              )}
            </div>

            <div className="flex gap-3 mb-6">
              <button
                onClick={() => setTimerRunning(!timerRunning)}
                className={`flex-1 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg hover:scale-105 ${
                  timerRunning
                    ? theme === 'light'
                      ? 'bg-gradient-to-r from-red-500 to-rose-500 text-white hover:from-red-600 hover:to-rose-600 shadow-red-500/30'
                      : 'bg-gradient-to-r from-red-600 to-rose-600 text-white hover:from-red-700 hover:to-rose-700 shadow-red-600/40'
                    : theme === 'light'
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 shadow-blue-500/30'
                    : 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 shadow-blue-600/40'
                }`}
              >
                {timerRunning ? (
                  <>
                    <Pause size={20} /> {lang === 'ru' ? 'Пауза' : lang === 'kz' ? 'Аялдату' : 'Pause'}
                  </>
                ) : (
                  <>
                    <Play size={20} /> {lang === 'ru' ? 'Начать' : lang === 'kz' ? 'Бастау' : 'Start'}
                  </>
                )}
              </button>
              <button
                onClick={() => { setTimerSeconds(0); setTimerRunning(false); }}
                className={`flex-1 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 hover:scale-105 ${
                  theme === 'light'
                    ? 'bg-gradient-to-r from-neutral-200 to-neutral-300 text-neutral-900 hover:from-neutral-300 hover:to-neutral-400'
                    : 'bg-gradient-to-r from-neutral-800 to-neutral-700 text-white hover:from-neutral-700 hover:to-neutral-600'
                }`}
              >
                <RotateCcw size={20} /> {lang === 'ru' ? 'Сброс' : lang === 'kz' ? 'Қайтару' : 'Reset'}
              </button>
            </div>

            <p className={`text-sm text-center ${
              theme === 'light' ? 'text-neutral-600' : 'text-neutral-400'
            }`}>
              {lang === 'ru' ? 'Отслеживайте время матча в реальном времени' : lang === 'kz' ? 'Матч уақытын нақты уақытта бақылаңыз' : 'Track match time in real-time'}
            </p>
          </div>
        </div>
      )}

      {/* Game Manual Modal */}
      {activeModal === 'manual' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
          <div className={`rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl border animate-in zoom-in-95 duration-300 ${
            theme === 'light' 
              ? 'bg-white border-neutral-200' 
              : 'bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950 border-white/10'
          }`}>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500">
                  <FileText size={24} className="text-white" />
                </div>
                <h2 className={`text-2xl font-bold ${theme === 'light' ? 'text-neutral-900' : 'text-white'}`}>
                  {lang === 'ru' ? 'Игровое руководство' : lang === 'kz' ? 'Ойын нұсқаулығы' : 'Game Manual'}
                </h2>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className={`p-2 rounded-xl transition-all hover:scale-110 ${
                  theme === 'light'
                    ? 'bg-neutral-100 hover:bg-neutral-200'
                    : 'bg-neutral-800 hover:bg-neutral-700'
                }`}
              >
                <X size={20} />
              </button>
            </div>

            <div className={`relative p-6 rounded-2xl mb-6 space-y-5 border-2 overflow-hidden ${
              theme === 'light' 
                ? 'bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200' 
                : 'bg-gradient-to-br from-orange-950/30 to-amber-950/30 border-orange-500/20'
            }`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full blur-3xl opacity-20" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-orange-500 to-amber-500 rounded-full" />
                  <h3 className={`font-bold text-lg ${theme === 'light' ? 'text-orange-900' : 'text-orange-300'}`}>
                    CRESCENDO™ 2024-2025
                  </h3>
                </div>
                <p className={`text-sm leading-relaxed ${theme === 'light' ? 'text-orange-800' : 'text-orange-200'}`}>
                  {lang === 'ru'
                    ? 'FTC игра на сезон 2024-2025 года. Команды должны собрать ноты и разместить их в одноименных локациях для максимального количества очков.'
                    : lang === 'kz'
                    ? '2024-2025 сезоны үшін FTC ойыны. Командалар ең көп ұпай алу үшін белгілерді жинап, олардың орнына орналастыруы керек.'
                    : 'FTC game for the 2024-2025 season. Teams must collect notes and place them in corresponding locations for maximum points.'}
                </p>
              </div>

              <div className={`relative z-10 p-4 rounded-xl border-2 backdrop-blur-sm ${
                theme === 'light'
                  ? 'bg-white/80 border-orange-300'
                  : 'bg-neutral-900/80 border-orange-500/30'
              }`}>
                <p className={`text-sm font-semibold mb-2 ${theme === 'light' ? 'text-orange-900' : 'text-orange-300'}`}>
                  {lang === 'ru' ? '📥 Скачайте полное руководство:' : lang === 'kz' ? '📥 Толық нұсқаулықты жүктеңіз:' : '📥 Download full manual:'}
                </p>
                <a
                  href="https://www.firstinspires.org/sites/default/files/uploads/resource_library/ftc/team-manual-en.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-sm transition-all hover:scale-105 ${
                    theme === 'light'
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-600/40'
                  }`}
                >
                  <FileText size={16} />
                  FIRST Game Manual PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inspection Modal */}
      {activeModal === 'inspection' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
          <div className={`rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl border animate-in zoom-in-95 duration-300 ${
            theme === 'light' 
              ? 'bg-white border-neutral-200' 
              : 'bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950 border-white/10'
          }`}>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
                  <Wrench size={24} className="text-white" />
                </div>
                <h2 className={`text-2xl font-bold ${theme === 'light' ? 'text-neutral-900' : 'text-white'}`}>
                  {lang === 'ru' ? 'Инспекция' : lang === 'kz' ? 'Тексеру' : 'Inspection'}
                </h2>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className={`p-2 rounded-xl transition-all hover:scale-110 ${
                  theme === 'light'
                    ? 'bg-neutral-100 hover:bg-neutral-200'
                    : 'bg-neutral-800 hover:bg-neutral-700'
                }`}
              >
                <X size={20} />
              </button>
            </div>

            {/* Progress Bar */}
            <div className={`mb-6 p-4 rounded-xl ${
              theme === 'light' ? 'bg-neutral-50' : 'bg-neutral-800/50'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-bold ${theme === 'light' ? 'text-neutral-700' : 'text-neutral-300'}`}>
                  {lang === 'ru' ? 'Прогресс' : lang === 'kz' ? 'Прогресс' : 'Progress'}
                </span>
                <span className={`text-sm font-bold ${theme === 'light' ? 'text-purple-600' : 'text-purple-400'}`}>
                  {completionPercentage}%
                </span>
              </div>
              <div className={`w-full h-3 rounded-full overflow-hidden ${
                theme === 'light' ? 'bg-neutral-200' : 'bg-neutral-700'
              }`}>
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 transition-all duration-500 rounded-full"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>

            <div className={`space-y-3 p-5 rounded-2xl border-2 ${
              theme === 'light' 
                ? 'bg-gradient-to-br from-neutral-50 to-purple-50/30 border-neutral-200' 
                : 'bg-gradient-to-br from-neutral-800/30 to-purple-950/20 border-neutral-700/50'
            }`}>
              {[
                { ru: 'Проверка размеров', kz: 'Өлшемдерді тексеру', en: 'Verify dimensions' },
                { ru: 'Проверка веса', kz: 'Салмағын тексеру', en: 'Weight verification' },
                { ru: 'Контроль безопасности', kz: 'Қауіпсіздік тексеру', en: 'Safety check' },
                { ru: 'Легальность детали', kz: 'Бөлік заңдылығы', en: 'Part legality' },
                { ru: 'Проверка программы', kz: 'Бағдарламаны тексеру', en: 'Code inspection' }
              ].map((item, idx) => (
                <label 
                  key={idx}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all group ${
                    checklist[idx]
                      ? theme === 'light'
                        ? 'bg-gradient-to-r from-purple-100 to-pink-100 border-purple-300'
                        : 'bg-gradient-to-r from-purple-950/50 to-pink-950/50 border-purple-500/50'
                      : theme === 'light'
                      ? 'bg-white border-neutral-200 hover:border-purple-300'
                      : 'bg-neutral-900/50 border-neutral-700 hover:border-purple-500/30'
                  }`}
                >
                  <input 
                    type="checkbox" 
                    checked={checklist[idx]}
                    onChange={() => toggleChecklistItem(idx)}
                    className="w-6 h-6 rounded-lg accent-purple-500 cursor-pointer"
                  />
                  <span className={`flex-1 font-medium transition-all ${
                    checklist[idx]
                      ? theme === 'light'
                        ? 'text-purple-900 line-through'
                        : 'text-purple-300 line-through'
                      : theme === 'light'
                      ? 'text-neutral-800 group-hover:text-purple-900'
                      : 'text-neutral-200 group-hover:text-purple-300'
                  }`}>
                    {item[lang]}
                  </span>
                  {checklist[idx] && (
                    <Check size={20} className={theme === 'light' ? 'text-purple-600' : 'text-purple-400'} />
                  )}
                </label>
              ))}
            </div>

            <p className={`text-xs mt-6 text-center ${
              theme === 'light' ? 'text-neutral-600' : 'text-neutral-400'
            }`}>
              {lang === 'ru'
                ? 'Используйте этот чек-лист для подготовки робота к инспекции'
                : lang === 'kz'
                ? 'Робот інспекциясына дайындау үшін осы тіркеме тізімін пайдаланыңыз'
                : 'Use this checklist to prepare your robot for inspection'}
            </p>
          </div>
        </div>
      )}

      {/* Git Helper Modal */}
      {activeModal === 'git' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
          <div className={`rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl border animate-in zoom-in-95 duration-300 ${
            theme === 'light' 
              ? 'bg-white border-neutral-200' 
              : 'bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950 border-white/10'
          }`}>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500">
                  <Terminal size={24} className="text-white" />
                </div>
                <h2 className={`text-2xl font-bold ${theme === 'light' ? 'text-neutral-900' : 'text-white'}`}>
                  {lang === 'ru' ? 'Git помощник' : lang === 'kz' ? 'Git көмектеші' : 'Git Helper'}
                </h2>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className={`p-2 rounded-xl transition-all hover:scale-110 ${
                  theme === 'light'
                    ? 'bg-neutral-100 hover:bg-neutral-200'
                    : 'bg-neutral-800 hover:bg-neutral-700'
                }`}
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3">
              {[
                { cmd: 'git clone <url>', label: { ru: 'Клонировать репо', kz: 'Репо клондау', en: 'Clone repo' }, icon: '📦' },
                { cmd: 'git add .', label: { ru: 'Добавить файлы', kz: 'Файлдарды қосу', en: 'Stage files' }, icon: '➕' },
                { cmd: 'git commit -m "message"', label: { ru: 'Фиксировать изменения', kz: 'Өзгерістерді тіркеу', en: 'Commit changes' }, icon: '💾' },
                { cmd: 'git push origin main', label: { ru: 'Отправить в облако', kz: 'Бұлтқа жіберу', en: 'Push to cloud' }, icon: '☁️' },
              ].map((item, idx) => (
                <div key={idx} className={`group relative overflow-hidden p-4 rounded-xl border-2 flex items-center justify-between transition-all hover:scale-[1.02] ${
                  theme === 'light' 
                    ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 hover:border-green-300' 
                    : 'bg-gradient-to-r from-green-950/30 to-emerald-950/30 border-green-500/30 hover:border-green-500/50'
                }`}>
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                  
                  <div className="flex items-center gap-3 flex-1">
                    <div className="text-2xl">{item.icon}</div>
                    <div>
                      <p className={`text-xs font-bold mb-1 ${
                        theme === 'light' ? 'text-green-900' : 'text-green-300'
                      }`}>
                        {item.label[lang]}
                      </p>
                      <code className={`text-xs font-mono ${
                        theme === 'light' ? 'text-green-800' : 'text-green-200'
                      }`}>
                        {item.cmd}
                      </code>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(item.cmd);
                      setCopiedGitCommand(true);
                      setTimeout(() => setCopiedGitCommand(false), 2000);
                    }}
                    className={`p-3 rounded-lg transition-all hover:scale-110 ${
                      theme === 'light'
                        ? 'bg-green-200 hover:bg-green-300'
                        : 'bg-green-900/50 hover:bg-green-900'
                    }`}
                  >
                    {copiedGitCommand ? <Check size={18} className="text-green-600" /> : <Copy size={18} />}
                  </button>
                </div>
              ))}
            </div>

            <div className={`mt-6 p-4 rounded-xl border ${
              theme === 'light'
                ? 'bg-blue-50 border-blue-200'
                : 'bg-blue-950/20 border-blue-500/30'
            }`}>
              <p className={`text-xs ${theme === 'light' ? 'text-blue-900' : 'text-blue-300'}`}>
                💡 {lang === 'ru' 
                  ? 'Нажмите на команду чтобы скопировать её в буфер обмена' 
                  : lang === 'kz'
                  ? 'Командаға басып, оны буферге көшіріңіз'
                  : 'Click on a command to copy it to clipboard'}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EngineeringTools;

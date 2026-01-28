import React, { useEffect, useState } from 'react';
import { User, Language, ViewState } from '../types';
import {
  Play, Target, Calendar, Zap,
  Wrench, FileText, Timer, Trophy,
  ArrowRight, Activity, Cpu, Database,
  ChevronRight, Terminal, BarChart3, Loader2, BookOpen
} from 'lucide-react';
import { TRANSLATIONS, MOCK_COURSES } from '../constants';
import { databaseService } from '../services/databaseService';
import type { Course } from '../services/databaseService';
import EngineeringTools from '../components/EngineeringTools';
import CentralAsiaTeams from '../components/CentralAsiaTeams';

interface DashboardProps {
  user: User;
  lang: Language;
  onNavigate: (view: ViewState, courseId?: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, lang, onNavigate }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [courseProgress, setCourseProgress] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userStats, setUserStats] = useState({ level: 4, totalXp: 1240, rank: 1, regionalRank: [] });
  const [showCentralAsiaModal, setShowCentralAsiaModal] = useState(false);
  const [daysRemaining, setDaysRemaining] = useState(0);
  const t = TRANSLATIONS.dashboard;

  // Calculate real-time days remaining until February 10, 2026
  useEffect(() => {
    const calculateDaysRemaining = () => {
      const today = new Date();
      const eventDate = new Date(2026, 1, 10); // February 10, 2026
      const diffTime = eventDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return Math.max(0, diffDays);
    };
    setDaysRemaining(calculateDaysRemaining());
    const interval = setInterval(() => {
      setDaysRemaining(calculateDaysRemaining());
    }, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch courses and progress
        const courseData = await databaseService.getCourses();
        // Use mock courses as fallback if database is empty
        setCourses(courseData && courseData.length > 0 ? courseData : MOCK_COURSES);
        
        if (user.role === 'Mentor') {
          const progressData = await databaseService.getUserCourseProgress(user.id);
          setCourseProgress(progressData);
          
          // Fetch mentor stats for telemetry
          const mentorStats = await databaseService.getMentorStats(user.id);
          if (mentorStats) {
            // Calculate level based on mentor level
            const calculatedLevel = mentorStats.level || 4;
            const xpAmount = mentorStats.xp || 1240;
            setUserStats({
              level: calculatedLevel,
              totalXp: xpAmount,
              rank: 1,
              regionalRank: 1
            });
          }
        }
      } catch (error) {
        console.error('Error loading dashboard data:', error);
        // Fallback to mock courses on error
        setCourses(MOCK_COURSES);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [user.role, user.id]);

  const activeCourse = courses.length > 0 ? courses[0] : null;
  const activeCourseProgress = activeCourse ? 
    courseProgress.find(p => p.course_id === activeCourse.id)?.progress || activeCourse.progress || 65 : 0;

  if (isLoading) {
    return (
      <div className="p-6 md:p-10 max-w-7xl mx-auto flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 size={32} className="animate-spin text-pink-500" />
          <p className="text-neutral-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!activeCourse) {
    return (
      <div className="p-6 md:p-10 max-w-7xl mx-auto min-h-[60vh] flex flex-col items-center justify-center">
        <div className="text-center">
          <BookOpen size={48} className="mx-auto mb-4 text-neutral-400" />
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">No Courses Available</h2>
          <p className="text-neutral-500">Check back soon for new courses!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* 1. TOP BAR / HUD HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b border-neutral-200 dark:border-white/10 pb-6 gap-4">
        <div>
           <div className="flex items-center gap-2 mb-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-[10px] font-mono text-green-500 uppercase tracking-widest">{t.system_operational[lang]}</span>
           </div>
           <h1 className="text-3xl md:text-4xl font-medium text-neutral-900 dark:text-white tracking-tight">
             {TRANSLATIONS.sidebar.dashboard[lang]}
           </h1>
           <p className="text-neutral-500 text-sm mt-1 font-mono">
             User: <span className="text-neutral-900 dark:text-white">{user.name}</span> | Region: <span className="text-neutral-900 dark:text-white">{user.region}</span>
           </p>
        </div>
        
        {/* Season Status Widget */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 px-5 py-3 rounded-xl flex items-center gap-4 shadow-sm">
            <div className="text-right">
                <div className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">{t.current_phase[lang]}</div>
                <div className="text-sm font-bold text-neutral-900 dark:text-white">Active Course</div>
            </div>
            <div className="h-8 w-px bg-neutral-200 dark:bg-white/10"></div>
            <div className="text-pink-500 font-mono text-xl font-bold">{activeCourseProgress}%</div>
        </div>
      </div>

      {/* 2. MAIN GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* LEFT COLUMN (Main Mission) - Span 8 */}
        <div className="lg:col-span-8 space-y-6">
            
            {/* HERO CARD - ACTIVE MISSION */}
            <div 
                onClick={() => onNavigate('course-detail', activeCourse.id)}
                className="group relative bg-white dark:bg-neutral-900 rounded-3xl p-8 border border-neutral-200 dark:border-white/10 overflow-hidden cursor-pointer hover:border-pink-500/50 transition-all duration-300 shadow-sm"
            >
                {/* Tech Background Pattern */}
                <div className="absolute inset-0 opacity-10 dark:opacity-20 pointer-events-none" 
                     style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(128,128,128,0.15) 1px, transparent 0)', backgroundSize: '24px 24px' }}>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/5 dark:bg-pink-600/10 rounded-full blur-[80px] group-hover:bg-pink-500/10 dark:group-hover:bg-pink-600/20 transition-all"></div>

                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-pink-500/10 border border-pink-500/20 rounded-lg text-pink-500 text-xs font-mono uppercase tracking-wider">
                            <Activity size={12} /> {t.priority_objective[lang]}
                        </div>
                        <div className="w-10 h-10 rounded-full border border-neutral-200 dark:border-white/10 flex items-center justify-center group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors text-neutral-500 dark:text-neutral-400">
                            <ArrowRight size={18} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                        </div>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-4 tracking-tighter leading-[0.95] max-w-lg">
                        {activeCourse.title}
                    </h2>
                    <p className="text-neutral-500 dark:text-neutral-400 max-w-lg text-sm leading-relaxed mb-10">
                        {activeCourse.description}
                    </p>

                    <div className="flex items-center gap-6">
                        <button className="bg-neutral-900 dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform">
                            <Play size={16} fill="currentColor" /> {t.resume_module[lang]}
                        </button>
                        <div className="flex-1 max-w-[200px] flex flex-col gap-2">
                            <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase">
                                <span>{t.progress[lang]}</span>
                                <span className="text-neutral-900 dark:text-white">{activeCourse.progress}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                                <div className="h-full bg-pink-500 w-[65%] rounded-full shadow-[0_0_10px_#ec4899]"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SECONDARY CARDS ROW */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Quick Stats / Telemetry */}
                <div className="bg-white/50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-white/5 p-6 rounded-3xl hover:bg-white dark:hover:bg-neutral-900 transition-colors group">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                            <Database size={20} />
                        </div>
                        <span className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wide">{t.telemetry[lang]}</span>
                    </div>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-neutral-100 dark:bg-black/40 rounded-xl border border-neutral-200 dark:border-white/5">
                            <span className="text-xs text-neutral-500 font-mono">MENTOR_RANK</span>
                            <span className="text-sm font-bold text-neutral-900 dark:text-white">LEVEL {userStats.level.toString().padStart(2, '0')}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-neutral-100 dark:bg-black/40 rounded-xl border border-neutral-200 dark:border-white/5">
                             <span className="text-xs text-neutral-500 font-mono">TOTAL_XP</span>
                             <span className="text-sm font-bold text-green-500 dark:text-green-400">{userStats.totalXp.toLocaleString()} XP</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-neutral-100 dark:bg-black/40 rounded-xl border border-neutral-200 dark:border-white/5">
                             <span className="text-xs text-neutral-500 font-mono">REGIONAL_RANK</span>
                             <span className="text-sm font-bold text-yellow-500 dark:text-yellow-400">#{userStats.rank}</span>
                        </div>
                    </div>
                </div>

                {/* Next Up Recommendation */}
                <div 
                    onClick={() => onNavigate('course-detail', 'c2')}
                    className="bg-white/50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-white/5 p-6 rounded-3xl hover:bg-white dark:hover:bg-neutral-900 transition-colors cursor-pointer group"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                                <Zap size={20} />
                            </div>
                            <span className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wide">{t.next_up[lang]}</span>
                        </div>
                        <ChevronRight size={16} className="text-neutral-400 dark:text-neutral-600 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors"/>
                    </div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white leading-tight mb-2 group-hover:text-purple-500 dark:group-hover:text-purple-400 transition-colors">
                        {MOCK_COURSES[1].title}
                    </h3>
                    <p className="text-xs text-neutral-500 line-clamp-2">
                        {MOCK_COURSES[1].description}
                    </p>
                </div>
            </div>
        </div>

        {/* RIGHT COLUMN (Tools & Deadline) - Span 4 */}
        <div className="lg:col-span-4 space-y-6">
            
            {/* DEADLINE CARD */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 p-8 rounded-3xl border-2 border-orange-200 dark:border-orange-900/50 text-center relative overflow-hidden shadow-lg">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-red-600"></div>
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-orange-400/10 rounded-full blur-2xl"></div>
                
                <h3 className="text-xs font-mono text-orange-600 dark:text-orange-400 uppercase tracking-widest mb-4 relative z-10">Central Asia Competition</h3>
                <div className="text-7xl font-black text-orange-600 dark:text-orange-400 mb-2 tracking-tighter relative z-10">{daysRemaining}</div>
                <div className="text-sm font-bold text-orange-700 dark:text-orange-300 uppercase tracking-wide mb-6 relative z-10">Days Remaining</div>
                
                <div className="inline-block bg-white dark:bg-black/40 border-2 border-orange-300 dark:border-orange-700/50 px-5 py-3 rounded-lg text-sm text-orange-900 dark:text-orange-200 font-bold relative z-10 shadow-md">
                    LEAGUE MEET 2: February 10, 2026
                </div>
                
                <p className="text-xs text-orange-700 dark:text-orange-300 mt-4 font-mono relative z-10">
                    Central Asia Regional Championship
                </p>
            </div>

            {/* TOOLKIT GRID */}
            <EngineeringTools lang={lang} theme={user.settings?.theme || 'dark'} />
            
            {/* CENTRAL ASIA TEAMS MODAL TRIGGER */}
            <button
              onClick={() => setShowCentralAsiaModal(true)}
              className="w-full bg-white/50 dark:bg-neutral-900/50 hover:bg-white/70 dark:hover:bg-neutral-900/70 p-6 rounded-3xl border border-neutral-200 dark:border-white/5 transition-all text-left"
            >
              <div className="flex items-center gap-2 mb-4 text-neutral-500 dark:text-neutral-400 text-xs font-bold uppercase tracking-widest">
                <Trophy size={14} className="text-yellow-500" /> {lang === 'en' ? 'Central Asia Teams' : lang === 'ru' ? 'Команды Центральной Азии' : 'Орталық Азия командалары'}
              </div>
              <div className="text-sm text-neutral-700 dark:text-neutral-300">
                <p className="font-medium mb-2">{lang === 'en' ? '67 Qualified Teams' : lang === 'ru' ? '67 квалифицированных команд' : '67 сайланған команда'}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">{lang === 'en' ? 'Filter by region • Search teams • Sort results' : lang === 'ru' ? 'Фильтр по регионам • Поиск команд • Сортировка' : 'Аймақ бойынша сүзгі • Команда іздеу • Сортировка'}</p>
              </div>
              <div className="mt-4 flex items-center justify-end text-pink-600 dark:text-pink-400 text-xs font-bold">
                {lang === 'en' ? 'View All Teams' : lang === 'ru' ? 'Посмотреть все команды' : 'Барлық командаларды қарау'} <ArrowRight size={12} className="ml-2" />
              </div>
            </button>

        </div>

      </div>
      
      {/* 3. BOTTOM: SEASON TIMELINE */}
      <div className="pt-6 border-t border-neutral-200 dark:border-white/5">
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest">{t.season_trajectory[lang]}</h3>
          </div>
          <div className="relative h-1 bg-neutral-200 dark:bg-neutral-800 rounded-full w-full mb-8">
               {/* Progress Bar */}
               <div className="absolute top-0 left-0 h-full bg-pink-500 rounded-full w-[37%] shadow-[0_0_10px_#ec4899]"></div>
               
               {/* Milestones */}
               {[0, 25, 50, 75, 100].map((pct, i) => (
                   <div key={i} className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white dark:bg-neutral-900 border-2 border-neutral-300 dark:border-neutral-700 rounded-full group cursor-pointer hover:border-pink-500 hover:scale-125 transition-all" style={{left: `${pct}%`}}>
                       <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-mono text-neutral-400 opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity">
                           Phase {i+1}
                       </div>
                   </div>
               ))}
          </div>
      </div>

      {/* CENTRAL ASIA TEAMS MODAL */}
      <CentralAsiaTeams 
        isOpen={showCentralAsiaModal} 
        onClose={() => setShowCentralAsiaModal(false)} 
        lang={lang}
        theme={user.settings?.theme || 'dark'}
      />
    </div>
  );
};

export default Dashboard;
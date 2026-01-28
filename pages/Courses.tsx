import React, { useEffect, useState } from 'react';
import { TRANSLATIONS, MOCK_COURSES } from '../constants';
import { BookOpen, Play, CheckCircle, Lock, Clock, BarChart, ChevronRight, Hash, Terminal, Cpu, Loader2 } from 'lucide-react';
import { ViewState, Language } from '../types';
import { databaseService } from '../services/databaseService';
import type { Course } from '../services/databaseService';

interface CoursesProps {
    lang: Language;
    onNavigate?: (view: ViewState, courseId?: string) => void;
}

const Courses: React.FC<CoursesProps> = ({ lang, onNavigate }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const t = TRANSLATIONS.courses;

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await databaseService.getCourses();
        // Use mock courses as fallback if database is empty
        setCourses(data && data.length > 0 ? data : MOCK_COURSES);
      } catch (error) {
        console.error('Error loading courses:', error);
        // Fallback to mock courses on error
        setCourses(MOCK_COURSES);
      } finally {
        setIsLoading(false);
      }
    };

    loadCourses();
  }, []);

  if (isLoading) {
    return (
      <div className="p-6 md:p-10 max-w-7xl mx-auto flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 size={32} className="animate-spin text-pink-500" />
          <p className="text-neutral-500">Loading courses...</p>
        </div>
      </div>
    );
  }

  const activeCourse = courses.length > 0 ? courses[0] : null;
  const otherCourses = courses.slice(1);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'text-green-500 dark:text-green-400 bg-green-500/10 border-green-500/20';
      case 'Intermediate': return 'text-yellow-500 dark:text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'Advanced': return 'text-pink-600 dark:text-pink-500 bg-pink-500/10 border-pink-500/20';
      default: return 'text-neutral-400 bg-neutral-200 dark:bg-neutral-800 border-neutral-300 dark:border-neutral-700';
    }
  };

  const handleContinue = () => {
      if (onNavigate && activeCourse) {
          onNavigate('course-detail', activeCourse.id);
      }
  };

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
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500">
      
      {/* HEADER & STATS */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b border-neutral-200 dark:border-white/10 pb-6 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2 text-pink-500 font-mono text-xs uppercase tracking-widest">
             <Terminal size={14} />
             <span>System Training // Curriculum</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-medium text-neutral-900 dark:text-white tracking-tight">{t.header_title[lang]}</h1>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-xl text-sm mt-2">
             {t.header_desc[lang]}
          </p>
        </div>
        
        {/* Course Stats */}
        <div className="flex gap-4">
             <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 px-5 py-3 rounded-xl flex flex-col items-center min-w-[100px]">
                <span className="text-[10px] text-neutral-500 font-mono uppercase mb-1">{t.total_time[lang]}</span>
                <span className="text-neutral-900 dark:text-white font-bold text-lg font-mono">14h 30m</span>
             </div>
             <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 px-5 py-3 rounded-xl flex flex-col items-center min-w-[100px]">
                <span className="text-[10px] text-neutral-500 font-mono uppercase mb-1">{t.modules[lang]}</span>
                <span className="text-neutral-900 dark:text-white font-bold text-lg font-mono">2 / 8</span>
             </div>
        </div>
      </div>

      {/* CURRENT OBJECTIVE (Active Course) */}
      <section>
          <div className="flex items-center gap-2 mb-4">
             <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
             <h2 className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">{t.current_obj[lang]}</h2>
          </div>
          
          <div className="group relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-3xl p-0 overflow-hidden hover:border-pink-500/30 transition-all duration-300 shadow-sm">
             <div className="absolute inset-0 bg-gradient-to-r from-neutral-100 via-white/90 to-transparent dark:from-black dark:via-neutral-900/90 dark:to-transparent z-10"></div>
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 dark:opacity-20 z-10"></div>
             
             {/* Background Image (Mock) */}
             <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-800 z-0 opacity-50">
                 <img src={activeCourse.thumbnail} alt="" className="w-full h-full object-cover grayscale mix-blend-overlay opacity-40" />
             </div>

             <div className="relative z-20 p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center">
                 <div>
                    <div className={`inline-flex px-3 py-1 rounded border text-[10px] font-bold font-mono uppercase mb-4 ${getLevelColor(activeCourse.level)}`}>
                        {activeCourse.level}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4 tracking-tight leading-none">
                        {activeCourse.title}
                    </h3>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-8 leading-relaxed max-w-md">
                        {activeCourse.description}
                    </p>
                    
                    <button 
                        onClick={handleContinue}
                        className="flex items-center gap-3 bg-neutral-900 dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-transform"
                    >
                        <Play size={16} fill="currentColor" /> {t.continue[lang]}
                    </button>
                 </div>

                 {/* Progress Stats */}
                 <div className="bg-white/40 dark:bg-black/40 backdrop-blur-md border border-neutral-200 dark:border-white/10 p-6 rounded-2xl">
                     <div className="flex justify-between items-center mb-4 text-xs font-mono text-neutral-500 uppercase">
                         <span>Module Progress</span>
                         <span className="text-neutral-900 dark:text-white">{activeCourse.progress}%</span>
                     </div>
                     <div className="h-2 w-full bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden mb-6">
                         <div className="h-full bg-gradient-to-r from-green-400 to-green-600 w-full" style={{width: `${activeCourse.progress}%`}}></div>
                     </div>
                     
                     <div className="grid grid-cols-2 gap-4">
                         <div className="flex items-center gap-3">
                             <div className="p-2 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-neutral-400">
                                 <Clock size={16} />
                             </div>
                             <div>
                                 <div className="text-[10px] text-neutral-500 font-mono uppercase">Duration</div>
                                 <div className="text-sm font-bold text-neutral-900 dark:text-white">{activeCourse.duration}</div>
                             </div>
                         </div>
                         <div className="flex items-center gap-3">
                             <div className="p-2 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-neutral-400">
                                 <Hash size={16} />
                             </div>
                             <div>
                                 <div className="text-[10px] text-neutral-500 font-mono uppercase">Lessons</div>
                                 <div className="text-sm font-bold text-neutral-900 dark:text-white">{activeCourse.lessonsCount} Units</div>
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
          </div>
      </section>

      {/* CURRICULUM GRID */}
      <section>
          <div className="flex items-center gap-2 mb-4 mt-8">
             <h2 className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">{t.full_curriculum[lang]}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherCourses.map((course, index) => {
                  const isLocked = false; // Unlocked for navigation demo purposes
                  return (
                      <div 
                        key={course.id} 
                        onClick={() => !isLocked && onNavigate && onNavigate('course-detail', course.id)}
                        className={`group relative bg-white dark:bg-neutral-900 border rounded-2xl p-6 transition-all duration-300 flex flex-col h-full cursor-pointer ${
                          isLocked ? 'border-neutral-200 dark:border-white/5 opacity-60 grayscale cursor-not-allowed' : 'border-neutral-200 dark:border-white/10 hover:border-pink-500/30 hover:bg-neutral-50 dark:hover:bg-neutral-900/80 shadow-sm'
                      }`}>
                          
                          {/* Top Meta */}
                          <div className="flex justify-between items-start mb-4">
                              <div className={`inline-flex px-2 py-1 rounded border text-[10px] font-bold font-mono uppercase ${getLevelColor(course.level)}`}>
                                  {course.level}
                              </div>
                              {isLocked ? (
                                  <Lock size={16} className="text-neutral-400 dark:text-neutral-600" />
                              ) : (
                                  <div className="w-8 h-8 rounded-full border border-neutral-200 dark:border-white/10 flex items-center justify-center bg-white dark:bg-black text-neutral-900 dark:text-white group-hover:bg-neutral-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-colors">
                                      <ChevronRight size={16} />
                                  </div>
                              )}
                          </div>

                          {/* Content */}
                          <div className="flex-1">
                              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2 leading-tight group-hover:text-pink-500 transition-colors">
                                  {course.title}
                              </h3>
                              <p className="text-xs text-neutral-500 leading-relaxed mb-6 line-clamp-3">
                                  {course.description}
                              </p>
                          </div>

                          {/* Footer Info */}
                          <div className="pt-4 border-t border-neutral-200 dark:border-white/5 grid grid-cols-2 gap-2">
                               <div className="flex items-center gap-2 text-neutral-500 text-xs">
                                   <Clock size={14} /> <span>{course.duration}</span>
                               </div>
                               <div className="flex items-center gap-2 text-neutral-500 text-xs">
                                   <BookOpen size={14} /> <span>{course.lessonsCount} Lessons</span>
                               </div>
                          </div>
                      </div>
                  );
              })}
          </div>
      </section>

    </div>
  );
};

export default Courses;
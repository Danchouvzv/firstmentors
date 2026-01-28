import React, { useState, useEffect } from 'react';
import { 
  Play, CheckCircle, Lock, ChevronLeft, FileText, AlertTriangle, 
  Terminal, ChevronRight, BookOpen, Cpu, Zap, Wifi, Activity, 
  Battery, Radio, Settings, HelpCircle, AlertOctagon,
  Cable, Smartphone, Database, Layers, Move3d, Triangle, 
  RotateCw, Gauge, Anchor, GitBranch, Box, Gamepad2, Keyboard, 
  Bug, Command, Braces, Loader2, AlertCircle, Camera
} from 'lucide-react';
import { Language } from '../types';
import { databaseService } from '../services/databaseService';
import { EXPANDED_MODULE_1_CONTENT, EXPANDED_MODULE_2_CONTENT, EXPANDED_MODULE_3_CONTENT } from '../courseContentPro';

// --- TYPES ---

interface LessonContent {
  title: string;
  subtitle: string;
  videoId?: string;
  sections: {
    heading: string;
    icon?: React.ReactNode;
    content: React.ReactNode;
  }[];
}

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
}

interface LessonStep {
  id: string;
  title: Record<Language, string>;
  duration: string;
  type: 'video' | 'quiz' | 'reading';
  locked: boolean;
  completed: boolean;
}

interface CourseData {
  title: string;
  steps: LessonStep[];
  content: Record<string, Record<Language, LessonContent | QuizQuestion[]>>;
}

// --- CONTENT REGISTRY ---

// MODULE 1-3 CONTENT (Using expanded lesson content from courseContent.tsx)
// Type assertion needed because courseContent structure doesn't perfectly match COURSE_REGISTRY expectations
const CONTENT_MOD1 = EXPANDED_MODULE_1_CONTENT as unknown as Record<string, Record<Language, LessonContent | QuizQuestion[]>>;
const CONTENT_MOD2 = EXPANDED_MODULE_2_CONTENT as unknown as Record<string, Record<Language, LessonContent | QuizQuestion[]>>;
const CONTENT_MOD3 = EXPANDED_MODULE_3_CONTENT as unknown as Record<string, Record<Language, LessonContent | QuizQuestion[]>>;

// --- COURSE REGISTRY ---

const COURSE_REGISTRY: Record<string, CourseData> = {
  c1: {
    title: "Module 1: The First 60 Minutes",
    steps: [
      { id: 'l1', title: {en: 'Anatomy', ru: 'Анатомия', kz: 'Анатомия'}, duration: '15:00', type: 'reading', locked: false, completed: true },
      { id: 'l2', title: {en: 'Power Safety', ru: 'Безопасность', kz: 'Қауіпсіздік'}, duration: '10:00', type: 'video', locked: false, completed: false },
      { id: 'l3', title: {en: 'DS Pairing', ru: 'Сопряжение', kz: 'Жұптастыру'}, duration: '15:00', type: 'video', locked: false, completed: false },
      { id: 'l4', title: {en: 'Hardware Map', ru: 'Конфигурация', kz: 'Баптау'}, duration: '20:00', type: 'reading', locked: false, completed: false }, 
      { id: 'l5', title: {en: 'Quiz', ru: 'Тест', kz: 'Тест'}, duration: '05:00', type: 'quiz', locked: false, completed: false }, 
    ],
    content: CONTENT_MOD1
  },
  c2: {
    title: "Module 2: Mechanics & Drivetrain",
    steps: [
      { id: 'm2_l1', title: {en: 'Motor Fundamentals', ru: 'Основы', kz: 'Негіздер'}, duration: '20:00', type: 'reading', locked: false, completed: false },
      { id: 'm2_l2', title: {en: 'Drivetrain', ru: 'Трансмиссия', kz: 'Трансмиссия'}, duration: '25:00', type: 'reading', locked: false, completed: false },
      { id: 'm2_l3', title: {en: 'Servo Systems', ru: 'Сервомоторы', kz: 'Сервомоторлар'}, duration: '15:00', type: 'video', locked: false, completed: false },
      { id: 'm2_quiz', title: {en: 'Final Quiz', ru: 'Итог', kz: 'Тест'}, duration: '10:00', type: 'quiz', locked: false, completed: false },
    ],
    content: CONTENT_MOD2
  },
  c3: {
    title: "Module 3: Advanced Vision & Autonomy",
    steps: [
        { id: 'm3_l1', title: {en: 'Vision Processing', ru: 'Обработка', kz: 'Өңдеу'}, duration: '20:00', type: 'reading', locked: false, completed: false },
        { id: 'm3_l2', title: {en: 'IMU & Orientation', ru: 'Ориентация', kz: 'Бағыт'}, duration: '15:00', type: 'reading', locked: false, completed: false },
        { id: 'm3_l3', title: {en: 'State Machines', ru: 'Автоматы', kz: 'Машиналар'}, duration: '20:00', type: 'reading', locked: false, completed: false },
        { id: 'm3_l4', title: {en: 'Testing', ru: 'Тестирование', kz: 'Сынау'}, duration: '25:00', type: 'reading', locked: false, completed: false },
        { id: 'm3_quiz', title: {en: 'Quiz', ru: 'Тест', kz: 'Тест'}, duration: '10:00', type: 'quiz', locked: false, completed: false },
    ],
    content: CONTENT_MOD3
  }
};

// Fallback for undefined courses
const DEFAULT_COURSE = COURSE_REGISTRY['c1'];

interface CourseDetailProps {
  courseId?: string;
  onBack: () => void;
  lang: Language;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ courseId = 'c1', onBack, lang }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lessons, setLessons] = useState<any[]>([]);

  useEffect(() => {
    const loadLessons = async () => {
      try {
        setIsLoading(true);
        if (courseId) {
          const data = await databaseService.getLessons(courseId);
          setLessons(data || []);
        }
        setError(null);
      } catch (err) {
        console.error('Error loading lessons:', err);
        setError('Failed to load course lessons');
        setLessons([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadLessons();
  }, [courseId]);

  // Use fallback course data if no lessons loaded from database
  const courseData = COURSE_REGISTRY[courseId] || DEFAULT_COURSE;
  const steps = lessons.length > 0 ? lessons.map((lesson, idx) => ({
    id: lesson.id,
    title: { en: lesson.title, ru: lesson.title, kz: lesson.title },
    duration: '30 min',
    type: lesson.lesson_type || 'video',
    locked: false,
    completed: false
  })) : courseData.steps;
  
  const currentStepData = steps[activeStep];
  // Enhanced content lookup with fallback logic
  let content = courseData.content[currentStepData?.id]?.[lang];
  
  // If not found by ID, try alternative paths for better fallback
  if (!content && currentStepData?.id) {
    // Try 'l1' for single-lesson modules
    content = courseData.content['l1']?.[lang];
  }
  
  // Final fallback - try to get any available content
  if (!content && courseData.content) {
    const firstKey = Object.keys(courseData.content)[0];
    content = courseData.content[firstKey]?.[lang];
  }

  // Translations for UI Elements
  const UI_TEXT = {
      progress: { en: 'Module Progress', ru: 'Прогресс Модуля', kz: 'Модуль Прогресі' },
      curriculum: { en: 'Curriculum', ru: 'Программа', kz: 'Бағдарлама' },
      next: { en: 'Next Unit', ru: 'След. Урок', kz: 'Келесі Сабақ' },
      finish: { en: 'Finish', ru: 'Завершить', kz: 'Аяқтау' },
      submit: { en: 'Submit Answers', ru: 'Отправить Ответы', kz: 'Жауаптарды Жіберу' },
      score: { en: 'Score', ru: 'Результат', kz: 'Нәтиже' },
      check: { en: 'Knowledge Check', ru: 'Проверка Знаний', kz: 'Білімді Тексеру' },
      pass: { en: 'Pass mark: 100%', ru: 'Проходной балл: 100%', kz: 'Өту балы: 100%' },
      download: { en: 'Resources', ru: 'Материалы', kz: 'Ресурстар' }
  };

  // Render Lesson Content Helper
  const renderContent = () => {
    // Loading state
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 size={40} className="animate-spin text-pink-500 mb-4" />
          <p className="text-neutral-500 dark:text-neutral-400">Loading lesson...</p>
        </div>
      );
    }

    // Error state
    if (error) {
      return (
        <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/50 rounded-2xl p-6 max-w-2xl mx-auto">
          <div className="flex items-start gap-3">
            <AlertCircle size={20} className="text-red-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-red-900 dark:text-red-100">{error}</h3>
              <p className="text-red-700 dark:text-red-200 text-sm mt-1">Please try refreshing or going back.</p>
            </div>
          </div>
        </div>
      );
    }

    if (!content) return <div className="p-12 text-center text-neutral-500">Content loading or not found...</div>;

    // --- QUIZ RENDERER ---
    if (currentStepData.type === 'quiz' && Array.isArray(content)) {
      const score = content.reduce((acc, q, idx) => acc + (quizAnswers[idx] === q.correct ? 1 : 0), 0);
      const totalQuestions = content.length;
      const passingScore = totalQuestions;
      const isPassed = score === passingScore;
      
      return (
        <div className="max-w-3xl mx-auto p-6 md:p-14 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
           {/* Quiz Header */}
           <div className="border-b-2 border-slate-200 dark:border-white/10 pb-10 md:pb-12">
               <div className="flex items-center gap-3 mb-6">
                   <span className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/40 text-blue-600 dark:text-blue-400 text-[11px] font-mono font-bold uppercase rounded-full shadow-sm">
                       Assessment
                   </span>
                   <span className="text-slate-400 text-xs font-mono">
                       {totalQuestions} questions
                   </span>
               </div>
               <h2 className="text-5xl md:text-6xl font-black text-neutral-900 dark:text-white mb-6 tracking-tighter leading-tight">
                   {UI_TEXT.check[lang]}
               </h2>
               <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                   Answer all questions correctly to pass. Your answers are automatically evaluated.
               </p>
           </div>

           {/* Questions */}
           <div className="space-y-6">
               {content.map((q, idx) => (
                 <div key={idx} className="group">
                     <div className="bg-gradient-to-br from-white/70 via-slate-50/50 to-transparent dark:from-neutral-900/50 dark:via-neutral-900/30 dark:to-transparent border border-slate-200 dark:border-white/10 rounded-2xl p-8 md:p-10 hover:border-blue-500/40 transition-all duration-500 shadow-lg hover:shadow-xl">
                        {/* Question Header */}
                        <div className="flex items-start gap-4 mb-8">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-full flex items-center justify-center flex-shrink-0 text-blue-600 dark:text-blue-400 font-bold text-lg">
                                {idx + 1}
                            </div>
                            <h3 className="text-lg md:text-xl font-bold text-neutral-900 dark:text-white leading-tight pt-1">
                                {q.question}
                            </h3>
                        </div>

                        {/* Answer Options */}
                        <div className="space-y-3 ml-0 md:ml-4">
                            {q.options.map((opt, optIdx) => {
                                const isSelected = quizAnswers[idx] === optIdx;
                                const isCorrect = q.correct === optIdx;
                                const showResult = quizSubmitted;
                                
                                let containerClass = "relative p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ";
                                let textClass = "text-base font-medium ";
                                
                                if (showResult) {
                                    if (isCorrect) {
                                        containerClass += "bg-green-50 dark:bg-green-950/30 border-green-500 shadow-md";
                                        textClass += "text-green-700 dark:text-green-300 flex items-center gap-2";
                                    } else if (isSelected && !isCorrect) {
                                        containerClass += "bg-red-50 dark:bg-red-950/30 border-red-500 shadow-md";
                                        textClass += "text-red-700 dark:text-red-300 flex items-center gap-2";
                                    } else {
                                        containerClass += "bg-slate-50 dark:bg-slate-800/30 border-slate-300 dark:border-slate-700 opacity-60";
                                        textClass += "text-slate-600 dark:text-slate-400";
                                    }
                                } else {
                                    if (isSelected) {
                                        containerClass += "bg-blue-600 dark:bg-blue-600 border-blue-600 shadow-lg";
                                        textClass += "text-white font-semibold";
                                    } else {
                                        containerClass += "bg-white dark:bg-neutral-800 border-slate-300 dark:border-white/10 hover:bg-blue-50 dark:hover:bg-neutral-700 hover:border-blue-400 dark:hover:border-blue-500";
                                        textClass += "text-slate-700 dark:text-slate-200";
                                    }
                                }

                                return (
                                    <button 
                                        key={optIdx} 
                                        onClick={() => !quizSubmitted && setQuizAnswers(prev => ({...prev, [idx]: optIdx}))}
                                        disabled={quizSubmitted}
                                        className={containerClass + (quizSubmitted ? "" : "hover:shadow-md")}
                                    >
                                        <div className={textClass}>
                                            <span className="flex items-center gap-3 w-full">
                                                <span className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center flex-shrink-0">
                                                    {showResult && isCorrect && <span className="w-2 h-2 bg-current rounded-full"></span>}
                                                    {showResult && isSelected && !isCorrect && <span className="w-2 h-2 bg-current rounded-full"></span>}
                                                </span>
                                                {opt}
                                                {showResult && isCorrect && <span className="ml-auto text-sm">Correct</span>}
                                                {showResult && isSelected && !isCorrect && <span className="ml-auto text-sm">Incorrect</span>}
                                            </span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                     </div>
                 </div>
               ))}
           </div>

           {/* Submit / Results Section */}
           <div className="border-t-2 border-slate-200 dark:border-white/10 pt-10">
               {!quizSubmitted ? (
                   <button 
                    onClick={() => setQuizSubmitted(true)}
                    className="w-full py-5 px-6 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold uppercase tracking-widest rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl text-lg"
                   >
                       Submit Assessment
                   </button>
               ) : (
                   <div className="space-y-6">
                       <div className={`rounded-2xl p-10 border-2 text-center ${isPassed ? 'bg-green-50 dark:bg-green-950/30 border-green-500' : 'bg-slate-50 dark:bg-slate-900/30 border-slate-400 dark:border-slate-600'}`}>
                           <div className={`text-6xl font-black mb-4 ${isPassed ? 'text-green-600 dark:text-green-400' : 'text-slate-600 dark:text-slate-300'}`}>
                               {score} / {totalQuestions}
                           </div>
                           <h3 className={`text-2xl font-bold mb-2 ${isPassed ? 'text-green-700 dark:text-green-300' : 'text-slate-700 dark:text-slate-200'}`}>
                               {isPassed ? 'Perfect Score!' : 'Review and Try Again'}
                           </h3>
                           <p className={`text-base ${isPassed ? 'text-green-600 dark:text-green-400' : 'text-slate-600 dark:text-slate-400'}`}>
                               {isPassed ? 'You have mastered this module. Proceed to the next lesson.' : 'Review the incorrect answers and retake the assessment.'}
                           </p>
                       </div>
                       {isPassed && (
                           <button 
                            onClick={() => {
                                setActiveStep(prev => Math.min(prev + 1, steps.length - 1));
                                setQuizSubmitted(false);
                                setQuizAnswers({});
                            }}
                            className="w-full py-4 px-6 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold uppercase tracking-widest rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                           >
                               Continue to Next Module
                           </button>
                       )}
                   </div>
               )}
           </div>
        </div>
      );
    }

    // --- STANDARD LESSON RENDERER ---
    const lessonContent = content as LessonContent;
    return (
        <div className="max-w-5xl mx-auto p-6 md:p-14 space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Header with enhanced styling */}
            <div className="border-b-2 border-gradient-to-r from-pink-500/30 via-purple-500/30 to-transparent pb-10 md:pb-12">
                <div className="flex items-center gap-3 mb-6 flex-wrap">
                    <span className="px-4 py-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/40 text-pink-600 dark:text-pink-400 text-[11px] font-mono font-bold uppercase rounded-full shadow-sm">
                        {currentStepData.type}
                    </span>
                    <span className="text-neutral-400 text-xs flex items-center gap-2 font-mono tracking-wider">
                        <Terminal size={13} /> {currentStepData.id.toUpperCase()}
                    </span>
                    <span className="text-neutral-400 text-xs font-mono">
                        ⏱ {currentStepData.duration}
                    </span>
                </div>
                <h2 className="text-5xl md:text-6xl font-black text-neutral-900 dark:text-white mb-6 tracking-tighter leading-tight">
                    {lessonContent.title}
                </h2>
                <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed font-light">
                    {lessonContent.subtitle}
                </p>
            </div>

            {/* Video Player */}
            {lessonContent.videoId && (
                <div className="mb-16 aspect-video w-full bg-black rounded-3xl overflow-hidden shadow-2xl border-2 border-neutral-200 dark:border-white/10 relative group">
                    <iframe 
                        width="100%" 
                        height="100%" 
                        src={`https://www.youtube.com/embed/${lessonContent.videoId}`} 
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowFullScreen
                        className="absolute inset-0"
                    ></iframe>
                </div>
            )}

            {/* Sections with enhanced styling */}
            <div className="space-y-10">
                {lessonContent.sections.map((sec, idx) => (
                    <div key={idx} className="group">
                        {/* Section card with gradient background */}
                        <div className="bg-gradient-to-br from-white/70 via-neutral-50/50 to-transparent dark:from-neutral-900/50 dark:via-neutral-900/30 dark:to-transparent border border-neutral-200 dark:border-white/10 rounded-2xl p-8 md:p-10 hover:border-pink-500/40 transition-all duration-500 shadow-lg hover:shadow-xl">
                            {/* Section heading with icon */}
                            <div className="flex items-start gap-5 mb-8">
                                <div className="w-14 h-14 bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:from-pink-500/40 group-hover:to-purple-500/40 transition-all flex-shrink-0">
                                    <div className="text-pink-600 dark:text-pink-400">
                                        {sec.icon || <AlertTriangle size={28} />}
                                    </div>
                                </div>
                                <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white leading-tight pt-1">
                                    {sec.heading}
                                </h3>
                            </div>
                            
                            {/* Section content with improved readability */}
                            <div className="text-neutral-700 dark:text-neutral-200 text-base md:text-lg font-light leading-relaxed">
                                {/* Render content as formatted text with better line breaks */}
                                {typeof sec.content === 'string' ? (
                                    <div className="space-y-5">
                                        {sec.content.split('\n\n').map((paragraph, pidx) => {
                                            // Check if paragraph is a code block or special formatting
                                            const isCode = paragraph.trim().startsWith('```') || paragraph.includes('hardwareMap') || paragraph.includes('telemetry');
                                            const isList = paragraph.trim().startsWith('•') || paragraph.trim().startsWith('-') || paragraph.trim().startsWith('❌') || paragraph.trim().startsWith('✓');
                                            
                                            return (
                                                <p key={pidx} className={`leading-8 ${isCode ? 'bg-neutral-900 dark:bg-black p-4 rounded-lg font-mono text-sm text-green-400 overflow-x-auto' : isList ? 'pl-6' : ''}`}>
                                                    {paragraph.split('\n').map((line, lidx) => (
                                                        <span key={lidx} className={`${line.trim().startsWith('•') || line.trim().startsWith('-') || line.trim().startsWith('❌') || line.trim().startsWith('✓') ? 'block py-1' : ''}`}>
                                                            {line}
                                                            {lidx < paragraph.split('\n').length - 1 && <br />}
                                                        </span>
                                                    ))}
                                                </p>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    sec.content
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer Navigation */}
            <div className="pt-16 mt-16 border-t-2 border-neutral-200 dark:border-white/10 flex justify-end">
                <button 
                    onClick={() => {
                        setActiveStep(prev => Math.min(prev + 1, steps.length - 1));
                        setQuizSubmitted(false);
                        setQuizAnswers({});
                        // Scroll to top
                        const container = document.querySelector('.custom-scrollbar');
                        if (container) container.scrollTop = 0;
                    }}
                    disabled={activeStep === steps.length - 1}
                    className="group flex items-center gap-4 bg-gradient-to-r from-neutral-900 to-neutral-800 dark:from-white dark:to-neutral-100 text-white dark:text-black hover:from-pink-600 hover:to-purple-600 dark:hover:from-pink-500 dark:hover:to-pink-600 px-10 py-6 rounded-2xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl font-semibold"
                >
                    <div className="text-right">
                        <div className="text-[10px] font-mono uppercase tracking-widest opacity-70 mb-1.5">
                             {UI_TEXT.next[lang]}
                        </div>
                        <div className="font-bold text-lg leading-tight">
                            {activeStep < steps.length - 1 ? steps[activeStep + 1].title[lang] : UI_TEXT.finish[lang]}
                        </div>
                    </div>
                    <div className="bg-white/20 dark:bg-black/20 p-3 rounded-full group-hover:bg-white/30 transition-all">
                        <ChevronRight size={22} />
                    </div>
                </button>
            </div>
            
            <div className="h-32"></div>
        </div>
    );
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-black text-neutral-900 dark:text-neutral-200 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
      
      {/* 1. HEADER */}
      <div className="h-16 border-b border-neutral-200 dark:border-white/10 flex items-center justify-between px-6 bg-white/80 dark:bg-neutral-900/50 backdrop-blur-md z-20">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-neutral-200 dark:hover:bg-white/10 rounded-lg transition-colors text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white group"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <div className="text-[10px] font-mono text-pink-500 uppercase tracking-widest">Module 0{courseId === 'c1' ? '1' : courseId === 'c2' ? '2' : '3'} // Unit {activeStep + 1}</div>
            <h1 className="text-sm md:text-base font-bold text-neutral-900 dark:text-white">{courseData.title}</h1>
          </div>
        </div>

        {/* Language Switcher & Progress */}
        <div className="flex items-center gap-6">
           <div className="hidden md:flex flex-col items-end mr-2">
               <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 uppercase">{UI_TEXT.progress[lang]}</span>
               <div className="flex items-center gap-2">
                   <div className="w-32 h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                       <div className="h-full bg-green-500 transition-all duration-500" style={{width: `${((activeStep + 1) / steps.length) * 100}%`}}></div>
                   </div>
               </div>
           </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* CENTER: CONTENT (Scrollable) */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-neutral-50/50 dark:bg-neutral-900/20 relative scroll-smooth">
            
            {/* Visual Hero */}
            <div className="aspect-[21/6] w-full bg-neutral-100 dark:bg-neutral-900 relative border-b border-neutral-200 dark:border-white/5 shadow-sm overflow-hidden group">
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 dark:opacity-20 z-10"></div>
                 {/* Dynamic Hero Content based on lesson type */}
                 <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-white via-neutral-100 to-white dark:from-black dark:via-neutral-900 dark:to-black">
                     <div className="flex flex-col items-center opacity-30 group-hover:opacity-50 transition-opacity text-neutral-900 dark:text-white">
                        {currentStepData.type === 'video' ? <Play size={64}/> : currentStepData.type === 'quiz' ? <HelpCircle size={64}/> : <FileText size={64}/>}
                        <div className="mt-4 h-px w-20 bg-neutral-900/50 dark:bg-white/50"></div>
                     </div>
                 </div>
            </div>

            {renderContent()}

        </div>

        {/* RIGHT: SIDEBAR SYLLABUS (Desktop) */}
        <div className="w-80 bg-white dark:bg-neutral-900 border-l border-neutral-200 dark:border-white/10 hidden lg:flex flex-col z-10 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] dark:shadow-[-10px_0_30px_rgba(0,0,0,0.5)]">
            <div className="p-6 border-b border-neutral-200 dark:border-white/5 bg-white dark:bg-neutral-900 z-10">
                <h3 className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-[0.2em] mb-2">{UI_TEXT.curriculum[lang]}</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto">
                {steps.map((step, index) => {
                    const isActive = index === activeStep;
                    return (
                        <button
                            key={step.id}
                            onClick={() => {
                                setActiveStep(index);
                                setQuizSubmitted(false);
                                // Scroll to top
                                const container = document.querySelector('.custom-scrollbar');
                                if (container) container.scrollTop = 0;
                            }}
                            disabled={step.locked}
                            className={`w-full text-left p-5 border-b border-neutral-200 dark:border-white/5 transition-all relative group ${
                                isActive ? 'bg-neutral-100 dark:bg-white/5' : 'hover:bg-neutral-50 dark:hover:bg-white/5'
                            } ${step.locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                        >
                            {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-pink-500 shadow-[0_0_10px_#ec4899]"></div>}
                            
                            <div className="flex items-start gap-4">
                                <div className={`mt-1 min-w-[20px] ${
                                    isActive ? 'text-pink-500' : 
                                    step.completed ? 'text-green-500' : 
                                    step.locked ? 'text-neutral-400 dark:text-neutral-600' : 'text-neutral-400'
                                }`}>
                                    {step.locked ? <Lock size={16} /> : 
                                     step.type === 'video' ? <Play size={16} fill={isActive ? "currentColor" : "none"} /> :
                                     step.type === 'quiz' ? <HelpCircle size={16} /> :
                                     <FileText size={16} />}
                                </div>
                                <div>
                                    <h4 className={`text-sm font-bold leading-tight mb-1.5 ${isActive ? 'text-neutral-900 dark:text-white' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-800 dark:group-hover:text-neutral-200'}`}>
                                        {step.title[lang]}
                                    </h4>
                                    <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-500 dark:text-neutral-600">
                                        <span>{step.duration}</span>
                                        <span className="uppercase border border-neutral-200 dark:border-white/10 px-1 rounded">{step.type}</span>
                                    </div>
                                </div>
                            </div>
                        </button>
                    )
                })}
            </div>
            
            {/* Download Resources */}
            <div className="p-6 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-white/10 space-y-3">
                <button className="w-full flex items-center justify-center gap-2 border border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-black p-4 rounded-xl text-xs font-bold text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:border-neutral-300 dark:hover:border-white/30 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-all uppercase tracking-wide">
                    <BookOpen size={14} /> {UI_TEXT.download[lang]}
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default CourseDetail;
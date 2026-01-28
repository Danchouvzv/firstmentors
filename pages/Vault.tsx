import React, { useState, useEffect } from 'react';
import { Code2, Copy, Check, Loader2, Send, Cpu, Wrench, MessageCircle, Download, X, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { lessons, type Lesson } from '../data/lessons';
import { engineeringSpecs, type EngineeringSpec } from '../data/specs';
import { buildComponents, type BuildComponent } from '../data/builds';

interface VaultProps {
  lang: Language;
  theme: 'light' | 'dark';
}

interface AIMessage {
  role: 'user' | 'assistant';
  content: string;
}

const Vault: React.FC<VaultProps> = ({ lang, theme }) => {
  const isLight = theme === 'light';

  // Tab and content selection states
  const [activeTab, setActiveTab] = useState<'code' | 'engineering' | 'build' | 'ai'>('code');
  const [selectedCodeId, setSelectedCodeId] = useState('motor-control-1');
  const [selectedEngId, setSelectedEngId] = useState('motor-specs');
  const [selectedBuildId, setSelectedBuildId] = useState('mecanum');

  // Lesson UX states
  const [lessonSearch, setLessonSearch] = useState('');
  const [activeLessonCategory, setActiveLessonCategory] = useState<Lesson['category'] | 'all'>('all');

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedSectionIdx, setCopiedSectionIdx] = useState<number | null>(null);

  // AI Chat states
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState<AIMessage[]>([]);

  // Derived states
  const selectedLesson = lessons.find(l => l.id === selectedCodeId);
  const selectedEng = engineeringSpecs.find(e => e.id === selectedEngId);
  const selectedBuild = buildComponents.find(b => b.id === selectedBuildId);

  const lessonCategories: Array<{ id: Lesson['category'] | 'all'; label: string }> = [
    { id: 'all', label: lang === 'ru' ? 'Все' : lang === 'kz' ? 'Барлығы' : 'All' },
    { id: 'motor', label: lang === 'ru' ? 'Моторы' : lang === 'kz' ? 'Мотор' : 'Motors' },
    { id: 'servo', label: lang === 'ru' ? 'Серво' : lang === 'kz' ? 'Серво' : 'Servos' },
    { id: 'pid', label: lang === 'ru' ? 'PID' : lang === 'kz' ? 'PID' : 'PID' },
    { id: 'drivetrain', label: lang === 'ru' ? 'Привод' : lang === 'kz' ? 'Жүріс' : 'Drivetrain' },
    { id: 'autonomous', label: lang === 'ru' ? 'Авто' : lang === 'kz' ? 'Авто' : 'Autonomous' }
  ];

  const filteredLessons = lessons.filter(lesson => {
    const matchesCategory = activeLessonCategory === 'all' || lesson.category === activeLessonCategory;
    const search = lessonSearch.trim().toLowerCase();
    if (!search) return matchesCategory;

    const title = (lesson.title[lang] || '').toLowerCase();
    const tags = (lesson.tags || []).join(' ').toLowerCase();
    const level = (lesson.level || '').toLowerCase();

    return matchesCategory && (title.includes(search) || tags.includes(search) || level.includes(search));
  });

  // Syntax highlighting after lesson changes
  useEffect(() => {
    if (selectedLesson && typeof window !== 'undefined') {
      // Wait for DOM to update, then highlight
      const timer = setTimeout(() => {
        const hljs = (window as any).hljs;
        if (hljs?.highlightAll) {
          hljs.highlightAll();
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [selectedLesson]);

  // Download lesson as PDF
  const downloadLessonPDF = async () => {
    if (!selectedLesson) return;

    try {
      const html2pdf = (window as any).html2pdf;
      if (!html2pdf) {
        alert('PDF library not loaded. Please refresh the page.');
        return;
      }

      const content = document.querySelector('.lesson-pdf-content');
      if (!content) {
        alert('No content to export');
        return;
      }

      const opt = {
        margin: 10,
        filename: `${selectedLesson.title[lang]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
      };

      html2pdf().set(opt).from(content).save();
    } catch (err) {
      console.error('PDF generation error:', err);
      alert('Failed to generate PDF');
    }
  };

  // Copy code to clipboard
  const handleCopyCode = () => {
    let textToCopy = '';
    if (selectedLesson) {
      const firstWithCode = selectedLesson.sections.find(s => s.code);
      if (firstWithCode) textToCopy = firstWithCode.code || '';
    }

    if (textToCopy) {
      navigator.clipboard.writeText(textToCopy);
      setCopiedId(selectedCodeId);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleCopySectionCode = (sectionIdx: number) => {
    if (!selectedLesson) return;
    const code = selectedLesson.sections[sectionIdx]?.code;
    if (!code) return;

    navigator.clipboard.writeText(code);
    setCopiedSectionIdx(sectionIdx);
    setTimeout(() => setCopiedSectionIdx(null), 1600);
  };

  const renderLessonText = (text: string) => {
    // A tiny “markdown-ish” renderer for our lesson content strings.
    // Supports paragraphs, bullets (• / -), and numbered lists.
    const lines = text.split(/\r?\n/);

    const blocks: Array<
      | { type: 'p'; text: string }
      | { type: 'ul'; items: string[] }
      | { type: 'ol'; items: string[] }
    > = [];

    let currentParagraph: string[] = [];
    let currentUl: string[] | null = null;
    let currentOl: string[] | null = null;

    const flushParagraph = () => {
      if (currentParagraph.length === 0) return;
      const paragraphText = currentParagraph.join(' ').trim();
      if (paragraphText) blocks.push({ type: 'p', text: paragraphText });
      currentParagraph = [];
    };

    const flushUl = () => {
      if (!currentUl || currentUl.length === 0) {
        currentUl = null;
        return;
      }
      blocks.push({ type: 'ul', items: currentUl });
      currentUl = null;
    };

    const flushOl = () => {
      if (!currentOl || currentOl.length === 0) {
        currentOl = null;
        return;
      }
      blocks.push({ type: 'ol', items: currentOl });
      currentOl = null;
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();

      if (!line) {
        flushParagraph();
        flushUl();
        flushOl();
        continue;
      }

      const ulMatch = line.match(/^(?:•|-)\s+(.*)$/);
      const olMatch = line.match(/^\d+\)\s+(.*)$/);

      if (ulMatch) {
        flushParagraph();
        flushOl();
        currentUl = currentUl ?? [];
        currentUl.push(ulMatch[1]);
        continue;
      }

      if (olMatch) {
        flushParagraph();
        flushUl();
        currentOl = currentOl ?? [];
        currentOl.push(olMatch[1]);
        continue;
      }

      flushUl();
      flushOl();
      currentParagraph.push(line);
    }

    flushParagraph();
    flushUl();
    flushOl();

    return (
      <div className="space-y-4">
        {blocks.map((b, idx) => {
          if (b.type === 'p') {
            return (
              <p
                key={idx}
                className={`leading-7 text-[15px] md:text-base ${
                  isLight ? 'text-neutral-700' : 'text-neutral-200/90'
                }`}
              >
                {b.text}
              </p>
            );
          }

          if (b.type === 'ul') {
            return (
              <ul
                key={idx}
                className={`pl-5 space-y-2 text-[15px] md:text-base leading-7 list-disc marker:text-pink-500 ${
                  isLight ? 'text-neutral-700' : 'text-neutral-200/90'
                }`}
              >
                {b.items.map((item, itemIdx) => (
                  <li key={itemIdx}>{item}</li>
                ))}
              </ul>
            );
          }

          return (
            <ol
              key={idx}
              className={`pl-5 space-y-2 text-[15px] md:text-base leading-7 list-decimal marker:text-pink-500 ${
                isLight ? 'text-neutral-700' : 'text-neutral-200/90'
              }`}
            >
              {b.items.map((item, itemIdx) => (
                <li key={itemIdx}>{item}</li>
              ))}
            </ol>
          );
        })}
      </div>
    );
  };

  // Send AI question (unified for both tabs)
  const sendAIRequest = async (message: string) => {
    if (!message.trim()) return;

    try {
      setAiLoading(true);

      // Build code context from selected lesson
      const codeContext = selectedLesson
        ? selectedLesson.sections.map(s => s.code).filter(Boolean).join('\n\n')
        : '';

      const response = await fetch('/api/ask-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: codeContext,
          question: message,
          language: lang
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to get response');
      }

      const data = await response.json();
      return data.response || 'Unable to generate response';
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Connection failed';
      return `Error: ${errorMsg}`;
    } finally {
      setAiLoading(false);
    }
  };

  // Handle AI Chat tab message
  const handleAIChatMessage = async () => {
    if (!aiQuestion.trim()) return;

    const userMessage = aiQuestion;
    setAiQuestion('');
    setAiMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setAiLoading(true);

    const response = await sendAIRequest(userMessage);
    setAiMessages(prev => [...prev, { role: 'assistant', content: response }]);
  };

  // Handle AI Question in Code tab
  const handleAskAI = async () => {
    if (!aiQuestion.trim()) return;

    const response = await sendAIRequest(aiQuestion);
    setAiResponse(response);
    setAiQuestion('');
  };

  // Quiz component
  const LessonQuiz: React.FC<{ lesson: Lesson }> = ({ lesson }) => {
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState<number | null>(null);

    const handleSelect = (qid: string, idx: number) => {
      if (submitted) return;
      setAnswers(prev => ({ ...prev, [qid]: idx }));
    };

    const handleSubmit = () => {
      const correctCount = lesson.quiz?.filter(q => answers[q.id] === q.correctIndex).length || 0;
      const totalCount = lesson.quiz?.length || 0;
      const percentage = totalCount > 0 ? (correctCount / totalCount) * 100 : 0;
      setScore(percentage);
      setSubmitted(true);
    };

    if (!lesson.quiz || lesson.quiz.length === 0) {
      return (
        <p className={isLight ? 'text-neutral-500' : 'text-neutral-400'}>
          {lang === 'ru'
            ? 'Для этого урока пока нет квиза.'
            : lang === 'kz'
            ? 'Бұл сабақта әзірге квиз жоқ.'
            : 'No quiz available for this lesson.'}
        </p>
      );
    }

    return (
      <div className="space-y-6">
        {lesson.quiz.map(q => (
          <div
            key={q.id}
            className={`p-5 rounded-2xl border transition-colors ${
              isLight ? 'bg-neutral-50 border-neutral-200' : 'bg-black/30 border-white/10'
            }`}
          >
            <p className="font-black tracking-tight mb-4">{q.question[lang]}</p>
            <div className="space-y-2">
              {q.options[lang]?.map((option, idx) => {
                const isSelected = answers[q.id] === idx;
                const isCorrect = submitted && idx === q.correctIndex;
                const isWrong = submitted && isSelected && idx !== q.correctIndex;

                return (
                  <label
                    key={idx}
                    className={`flex items-start gap-3 cursor-pointer p-3 rounded-xl border transition-colors ${
                      isCorrect
                        ? isLight
                          ? 'bg-green-50 border-green-200'
                          : 'bg-green-900/20 border-green-500/20'
                        : isWrong
                        ? isLight
                          ? 'bg-red-50 border-red-200'
                          : 'bg-red-900/20 border-red-500/20'
                        : isSelected
                        ? isLight
                          ? 'bg-pink-50 border-pink-200'
                          : 'bg-pink-500/10 border-pink-500/20'
                        : isLight
                        ? 'bg-white border-neutral-200 hover:bg-neutral-50'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={isSelected}
                      onChange={() => handleSelect(q.id, idx)}
                      disabled={submitted}
                      className="mt-1 w-4 h-4"
                    />
                    <span className={`text-sm leading-6 ${isLight ? 'text-neutral-800' : 'text-neutral-200'}`}>
                      {option}
                    </span>
                  </label>
                );
              })}
            </div>

            {submitted && answers[q.id] === q.correctIndex && (
              <p className={`mt-3 font-bold text-sm ${isLight ? 'text-green-700' : 'text-green-300'}`}>
                ✓ {lang === 'ru' ? 'Верно!' : lang === 'kz' ? 'Дұрыс!' : 'Correct!'}
              </p>
            )}

            {submitted && answers[q.id] !== q.correctIndex && (
              <div className="mt-3">
                <p className={`font-bold text-sm ${isLight ? 'text-red-700' : 'text-red-300'}`}>
                  ✗ {lang === 'ru' ? 'Неверно' : lang === 'kz' ? 'Қате' : 'Incorrect'}
                </p>
                <p className={`text-sm mt-1 leading-6 ${isLight ? 'text-neutral-700' : 'text-neutral-300'}`}>
                  {q.explanation[lang]}
                </p>
              </div>
            )}
          </div>
        ))}

        {!submitted && (
          <button
            onClick={handleSubmit}
            className={`px-6 py-3 rounded-2xl font-black uppercase tracking-wider transition-all w-full border ${
              isLight
                ? 'bg-neutral-900 text-white border-neutral-900 hover:bg-neutral-800'
                : 'bg-pink-600 text-white border-pink-500/50 hover:bg-pink-700'
            }`}
          >
            {lang === 'ru' ? 'Проверить' : lang === 'kz' ? 'Тексеру' : 'Submit'}
          </button>
        )}

        {submitted && score !== null && (
          <div className={`p-5 rounded-2xl text-center font-black text-lg border ${
            score >= 80
              ? isLight
                ? 'bg-green-50 text-green-900 border-green-200'
                : 'bg-green-900/20 text-green-200 border-green-500/20'
              : isLight
              ? 'bg-orange-50 text-orange-900 border-orange-200'
              : 'bg-orange-900/20 text-orange-200 border-orange-500/20'
          }`}>
            {lang === 'ru' ? 'Результат' : lang === 'kz' ? 'Нәтиже' : 'Score'}: {score.toFixed(0)}%
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`min-h-screen overflow-hidden transition-colors duration-300 ${
      isLight ? 'bg-white text-neutral-900' : 'bg-black text-white'
    }`}>
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className={`absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full blur-3xl transition-opacity duration-500 ${
            isLight ? 'bg-pink-300/40 opacity-70' : 'bg-pink-500/25 opacity-100'
          }`}
        />
        <div
          className={`absolute -bottom-32 right-1/4 h-[520px] w-[520px] rounded-full blur-3xl transition-opacity duration-500 ${
            isLight ? 'bg-fuchsia-200/40 opacity-70' : 'bg-fuchsia-400/20 opacity-100'
          }`}
        />
        <div className={`absolute inset-0 ${isLight ? 'bg-[radial-gradient(ellipse_at_top,rgba(236,72,153,0.10),transparent_55%)]' : 'bg-[radial-gradient(ellipse_at_top,rgba(236,72,153,0.18),transparent_55%)]'}`} />
      </div>

      {/* Header */}
      <div className={`relative z-10 border-b sticky top-0 backdrop-blur-xl transition-colors duration-300 ${
        isLight ? 'border-neutral-200/70 bg-white/70' : 'border-white/10 bg-black/60'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/20 bg-pink-500/10 px-4 py-2 text-xs font-bold tracking-widest uppercase text-pink-600 dark:text-pink-300">
              Code Vault
            </div>
            <h1 className="mt-4 text-5xl md:text-6xl font-black mb-3 tracking-tight">
              Resource Library
            </h1>
            <p className={`text-base md:text-lg font-light max-w-3xl ${
              isLight ? 'text-neutral-600' : 'text-neutral-300'
            }`}>
              Lessons with code, engineering specs, and build guides — optimized for learning.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className={`inline-flex flex-wrap gap-2 rounded-2xl p-2 border backdrop-blur-sm ${
            isLight
              ? 'bg-white/60 border-neutral-200/80'
              : 'bg-white/5 border-white/10'
          }`}>
            {[
              { id: 'code' as const, label: lang === 'ru' ? 'Уроки' : lang === 'kz' ? 'Сабақтар' : 'Lessons', icon: Code2 },
              { id: 'engineering' as const, label: lang === 'ru' ? 'Характеристики' : lang === 'kz' ? 'Сипаттамалар' : 'Engineering', icon: Cpu },
              { id: 'build' as const, label: lang === 'ru' ? 'Сборка' : lang === 'kz' ? 'Жинақ' : 'Build', icon: Wrench },
              { id: 'ai' as const, label: lang === 'ru' ? 'AI Чат' : lang === 'kz' ? 'AI Чат' : 'AI Chat', icon: MessageCircle }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group px-5 py-2.5 rounded-xl font-bold uppercase tracking-wider text-xs transition-all flex items-center gap-2 border ${
                    isActive
                      ? isLight
                        ? 'bg-neutral-900 text-white border-neutral-900 shadow-lg shadow-pink-500/10'
                        : 'bg-pink-600 text-white border-pink-500/50 shadow-lg shadow-pink-500/10'
                      : isLight
                      ? 'bg-white/60 text-neutral-700 hover:bg-white border-neutral-200/80'
                      : 'bg-white/5 text-neutral-300 hover:bg-white/10 border-white/10'
                  }`}
                >
                  <Icon size={16} className={`transition-colors ${isActive ? '' : 'group-hover:text-pink-400'}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* LESSONS TAB */}
        {activeTab === 'code' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Lesson Selection Sidebar */}
            <div className={`lg:col-span-4 p-6 rounded-2xl border transition-colors ${
              isLight
                ? 'bg-white/70 border-neutral-200/80'
                : 'bg-white/5 border-white/10'
            }`}>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-black text-lg tracking-tight">
                    {lang === 'ru' ? 'Уроки' : lang === 'kz' ? 'Сабақтар' : 'Lessons'}
                  </h3>
                  <p className={`text-sm ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                    {lang === 'ru'
                      ? 'Выбери тему и учись по шагам'
                      : lang === 'kz'
                      ? 'Тақырып таңда да, қадамдап үйрен'
                      : 'Pick a topic and learn step-by-step'}
                  </p>
                </div>
                <div className={`text-xs font-mono px-2.5 py-1 rounded-full border ${
                  isLight ? 'bg-neutral-50 border-neutral-200 text-neutral-600' : 'bg-black/30 border-white/10 text-neutral-300'
                }`}>
                  {filteredLessons.length}/{lessons.length}
                </div>
              </div>

              {/* Search */}
              <div className="mb-4">
                <input
                  value={lessonSearch}
                  onChange={(e) => setLessonSearch(e.target.value)}
                  placeholder={lang === 'ru' ? 'Поиск по названию, тегам, уровню...' : lang === 'kz' ? 'Атау/тег/деңгей бойынша іздеу...' : 'Search by title, tags, level...'}
                  className={`w-full px-4 py-3 rounded-xl border transition-colors outline-none focus:ring-2 focus:ring-pink-500/30 ${
                    isLight
                      ? 'bg-white border-neutral-200 text-neutral-900 placeholder:text-neutral-400'
                      : 'bg-black/30 border-white/10 text-white placeholder:text-neutral-500'
                  }`}
                />
              </div>

              {/* Category pills */}
              <div className="mb-4 flex flex-wrap gap-2">
                {lessonCategories.map(c => {
                  const isActive = activeLessonCategory === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setActiveLessonCategory(c.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
                        isActive
                          ? isLight
                            ? 'bg-pink-600 text-white border-pink-500/60 shadow-lg shadow-pink-500/10'
                            : 'bg-pink-600 text-white border-pink-500/60 shadow-lg shadow-pink-500/10'
                          : isLight
                          ? 'bg-white/70 text-neutral-700 border-neutral-200/80 hover:bg-white'
                          : 'bg-white/5 text-neutral-300 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>

              {/* Lesson list */}
              <div className="space-y-2 max-h-[70vh] overflow-auto pr-1">
                {filteredLessons.map(lesson => {
                  const isActive = selectedCodeId === lesson.id;
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => setSelectedCodeId(lesson.id)}
                      className={`w-full text-left rounded-2xl border transition-all p-4 group ${
                        isActive
                          ? isLight
                            ? 'bg-neutral-900 text-white border-neutral-900 shadow-xl shadow-pink-500/10'
                            : 'bg-pink-600 text-white border-pink-500/40 shadow-xl shadow-pink-500/10'
                          : isLight
                          ? 'bg-white/70 border-neutral-200/80 hover:bg-white hover:shadow-md'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className={`text-sm font-black tracking-tight truncate ${isActive ? '' : isLight ? 'text-neutral-900' : 'text-white'}`}>
                            {lesson.title[lang]}
                          </div>
                          <div className={`mt-1 text-xs ${isActive ? 'text-white/80' : isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                            {(lesson.level || '')}{lesson.estimatedMinutes ? ` • ${lesson.estimatedMinutes} min` : ''}
                          </div>
                        </div>
                        <div className={`shrink-0 h-9 w-9 rounded-xl grid place-items-center border ${
                          isActive
                            ? 'bg-white/15 border-white/20'
                            : isLight
                            ? 'bg-pink-500/10 border-pink-500/20'
                            : 'bg-pink-500/10 border-pink-500/20'
                        }`}>
                          <Code2 size={16} className={isActive ? 'text-white' : 'text-pink-500'} />
                        </div>
                      </div>

                      {lesson.tags && lesson.tags.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {lesson.tags.slice(0, 4).map(t => (
                            <span
                              key={t}
                              className={`px-2 py-1 rounded-full text-[10px] font-mono border ${
                                isActive
                                  ? 'bg-white/10 border-white/15 text-white/85'
                                  : isLight
                                  ? 'bg-pink-50 border-pink-200 text-pink-700'
                                  : 'bg-pink-500/10 border-pink-500/20 text-pink-200'
                              }`}
                            >
                              #{t}
                            </span>
                          ))}
                          {lesson.tags.length > 4 && (
                            <span className={`px-2 py-1 rounded-full text-[10px] font-mono border ${
                              isActive
                                ? 'bg-white/10 border-white/15 text-white/85'
                                : isLight
                                ? 'bg-neutral-50 border-neutral-200 text-neutral-600'
                                : 'bg-white/5 border-white/10 text-neutral-300'
                            }`}>
                              +{lesson.tags.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}

                {filteredLessons.length === 0 && (
                  <div className={`p-5 rounded-2xl border text-sm ${
                    isLight ? 'bg-white/70 border-neutral-200/80 text-neutral-600' : 'bg-white/5 border-white/10 text-neutral-300'
                  }`}>
                    {lang === 'ru'
                      ? 'Ничего не найдено. Попробуй другой запрос.'
                      : lang === 'kz'
                      ? 'Ештеңе табылмады. Басқа сұраныс көр.'
                      : 'No lessons found. Try a different query.'}
                  </div>
                )}
              </div>
            </div>

            {/* Lesson Content */}
            {selectedLesson && (
              <div className="lg:col-span-8 lg:col-start-5 space-y-8">
                {/* Lesson Header */}
                <div className={`p-8 rounded-3xl border transition-colors relative overflow-hidden ${
                  isLight
                    ? 'bg-white/70 border-neutral-200/80'
                    : 'bg-white/5 border-white/10'
                }`}>
                  <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-pink-500/10 blur-3xl" />

                  <div className="relative flex flex-col gap-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                          {selectedLesson.title[lang]}
                        </h2>
                        <p className={`mt-2 text-sm md:text-base ${isLight ? 'text-neutral-600' : 'text-neutral-300'}`}>
                          {lang === 'ru'
                            ? 'Читай по шагам, копируй код и задавай вопросы AI.'
                            : lang === 'kz'
                            ? 'Қадамдап оқы, кодты көшіріп ал, AI-дан сұра.'
                            : 'Read step-by-step, copy code, and ask the AI.'}
                        </p>
                      </div>

                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={handleCopyCode}
                          className={`h-11 w-11 rounded-2xl border transition-all grid place-items-center ${
                            isLight
                              ? 'bg-white border-neutral-200 hover:shadow-md'
                              : 'bg-black/30 border-white/10 hover:bg-white/5'
                          }`}
                          title={lang === 'ru' ? 'Скопировать первый код' : lang === 'kz' ? 'Бірінші кодты көшіру' : 'Copy first code block'}
                        >
                          {copiedId === selectedCodeId ? <Check size={18} className="text-pink-500" /> : <Copy size={18} className={isLight ? 'text-neutral-700' : 'text-neutral-200'} />}
                        </button>
                        <button
                          onClick={downloadLessonPDF}
                          className={`h-11 w-11 rounded-2xl border transition-all grid place-items-center ${
                            isLight
                              ? 'bg-white border-neutral-200 hover:shadow-md'
                              : 'bg-black/30 border-white/10 hover:bg-white/5'
                          }`}
                          title={lang === 'ru' ? 'Скачать PDF' : lang === 'kz' ? 'PDF жүктеу' : 'Download PDF'}
                        >
                          <Download size={18} className={isLight ? 'text-neutral-700' : 'text-neutral-200'} />
                        </button>
                      </div>
                    </div>

                    {/* Meta badges */}
                    <div className="flex flex-wrap gap-2">
                      {selectedLesson.level && (
                        <span className={`px-3.5 py-2 rounded-2xl text-xs font-bold border ${
                          isLight
                            ? 'bg-neutral-50 border-neutral-200 text-neutral-800'
                            : 'bg-black/30 border-white/10 text-neutral-200'
                        }`}>
                          {selectedLesson.level}
                        </span>
                      )}
                      {selectedLesson.estimatedMinutes && (
                        <span className={`px-3.5 py-2 rounded-2xl text-xs font-bold border ${
                          isLight
                            ? 'bg-neutral-50 border-neutral-200 text-neutral-800'
                            : 'bg-black/30 border-white/10 text-neutral-200'
                        }`}>
                          ⏱ {selectedLesson.estimatedMinutes} min
                        </span>
                      )}
                      {selectedLesson.tags?.map(t => (
                        <span
                          key={t}
                          className={`px-3.5 py-2 rounded-2xl text-xs font-mono border ${
                            isLight
                              ? 'bg-pink-50 border-pink-200 text-pink-700'
                              : 'bg-pink-500/10 border-pink-500/20 text-pink-200'
                          }`}
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Lesson Sections */}
                <div className="lesson-pdf-content space-y-6">
                  {selectedLesson.sections.map((section, idx) => (
                    <div
                      key={idx}
                      className={`p-7 md:p-8 rounded-3xl border transition-colors relative overflow-hidden ${
                        isLight
                          ? 'bg-white/70 border-neutral-200/80'
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <div className={`absolute inset-x-0 top-0 h-1.5 ${
                        isLight ? 'bg-gradient-to-r from-pink-500/30 via-fuchsia-500/20 to-transparent' : 'bg-gradient-to-r from-pink-500/40 via-fuchsia-500/25 to-transparent'
                      }`} />

                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="min-w-0">
                          <div className={`text-xs font-mono uppercase tracking-widest ${
                            isLight ? 'text-neutral-500' : 'text-neutral-400'
                          }`}>
                            {lang === 'ru' ? 'Блок' : lang === 'kz' ? 'Бөлім' : 'Section'} {idx + 1}
                          </div>
                          <h3 className="mt-1 text-2xl md:text-3xl font-black tracking-tight">
                            {section.heading[lang]}
                          </h3>
                        </div>

                        {section.code && (
                          <button
                            onClick={() => handleCopySectionCode(idx)}
                            className={`shrink-0 h-10 px-4 rounded-2xl border font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 ${
                              isLight
                                ? 'bg-white border-neutral-200 text-neutral-700 hover:shadow-md'
                                : 'bg-black/30 border-white/10 text-neutral-200 hover:bg-white/5'
                            }`}
                            title={lang === 'ru' ? 'Скопировать код из блока' : lang === 'kz' ? 'Бөлім коды көшіру' : 'Copy section code'}
                          >
                            {copiedSectionIdx === idx ? <Check size={16} className="text-pink-500" /> : <Copy size={16} />}
                            {lang === 'ru' ? 'Код' : lang === 'kz' ? 'Код' : 'Code'}
                          </button>
                        )}
                      </div>

                      {renderLessonText(section.content[lang])}

                      {section.code && (
                        <div className="mt-6 rounded-2xl overflow-hidden border border-white/10">
                          <div className={`px-4 py-3 flex items-center justify-between ${
                            isLight ? 'bg-neutral-900 text-neutral-100' : 'bg-black text-neutral-100'
                          }`}>
                            <div className="flex items-center gap-2 text-xs font-mono">
                              <span className="h-2 w-2 rounded-full bg-pink-500" />
                              <span className="text-neutral-300">java</span>
                            </div>
                          </div>
                          <pre className={`p-4 overflow-x-auto text-sm ${
                            isLight ? 'bg-neutral-900 text-neutral-100' : 'bg-black text-neutral-100'
                          }`}>
                            <code className="language-java">{section.code}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* AI Question Section */}
                <div className={`p-8 rounded-3xl border transition-colors ${
                  isLight
                    ? 'bg-white/70 border-neutral-200/80'
                    : 'bg-white/5 border-white/10'
                }`}>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <h3 className="font-black text-lg tracking-tight">
                        {lang === 'ru' ? 'Спроси AI про этот урок' : lang === 'kz' ? 'Осы сабақ бойынша AI-дан сұра' : 'Ask the AI about this lesson'}
                      </h3>
                      <p className={`text-sm ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
                        {lang === 'ru'
                          ? 'Уточни непонятные моменты: ошибки, оптимизация, что означает строка.'
                          : lang === 'kz'
                          ? 'Түсінбеген жеріңді нақтыла: қате, оңтайландыру, жолдың мәні.'
                          : 'Clarify errors, optimizations, or what a line means.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row gap-2">
                    <input
                      type="text"
                      value={aiQuestion}
                      onChange={(e) => setAiQuestion(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAskAI()}
                      placeholder={lang === 'ru' ? 'Например: почему нужен RUN_WITHOUT_ENCODER?' : lang === 'kz' ? 'Мысалы: неге RUN_WITHOUT_ENCODER керек?' : 'e.g. Why use RUN_WITHOUT_ENCODER?'}
                      className={`flex-1 px-4 py-3 rounded-2xl border transition-colors outline-none focus:ring-2 focus:ring-pink-500/30 ${
                        isLight
                          ? 'bg-white border-neutral-200 text-neutral-900 placeholder:text-neutral-400'
                          : 'bg-black/30 border-white/10 text-white placeholder:text-neutral-500'
                      }`}
                    />
                    <button
                      onClick={handleAskAI}
                      disabled={aiLoading}
                      className={`px-6 py-3 rounded-2xl font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 border ${
                        isLight
                          ? 'bg-neutral-900 text-white border-neutral-900 hover:bg-neutral-800 disabled:opacity-50'
                          : 'bg-pink-600 text-white border-pink-500/50 hover:bg-pink-700 disabled:opacity-50'
                      }`}
                    >
                      {aiLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                      {lang === 'ru' ? 'Спросить' : lang === 'kz' ? 'Сұрау' : 'Ask'}
                    </button>
                  </div>

                  {aiResponse && (
                    <div className={`mt-4 p-5 rounded-2xl whitespace-pre-wrap text-sm border ${
                      isLight
                        ? 'bg-neutral-50 text-neutral-900 border-neutral-200'
                        : 'bg-black/30 text-neutral-100 border-white/10'
                    }`}>
                      {aiResponse}
                    </div>
                  )}
                </div>

                {/* Quiz Section */}
                {selectedLesson.quiz && selectedLesson.quiz.length > 0 && (
                  <div className={`p-8 rounded-3xl border transition-colors ${
                    isLight
                      ? 'bg-white/70 border-neutral-200/80'
                      : 'bg-white/5 border-white/10'
                  }`}>
                    <h3 className="font-black text-lg mb-6 tracking-tight">
                      {lang === 'ru' ? 'Мини‑квиз' : lang === 'kz' ? 'Мини‑квиз' : 'Mini Quiz'}
                    </h3>
                    <LessonQuiz lesson={selectedLesson} />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ENGINEERING SPECS TAB */}
        {activeTab === 'engineering' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className={`p-6 rounded-xl border transition-colors ${
              theme === 'light'
                ? 'bg-neutral-50 border-neutral-200'
                : 'bg-neutral-900 border-neutral-800'
            }`}>
              <h3 className="font-bold text-lg mb-4">Specifications</h3>
              <div className="space-y-2">
                {engineeringSpecs.map(spec => (
                  <button
                    key={spec.id}
                    onClick={() => setSelectedEngId(spec.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors text-sm ${
                      selectedEngId === spec.id
                        ? theme === 'light'
                          ? 'bg-neutral-900 text-white'
                          : 'bg-pink-600 text-white'
                        : theme === 'light'
                        ? 'hover:bg-neutral-200'
                        : 'hover:bg-neutral-800'
                    }`}
                  >
                    {spec.title[lang]}
                  </button>
                ))}
              </div>
            </div>

            {selectedEng && (
              <div className="lg:col-span-3">
                <div className={`p-8 rounded-xl border transition-colors ${
                  theme === 'light'
                    ? 'bg-neutral-50 border-neutral-200'
                    : 'bg-neutral-900 border-neutral-800'
                }`}>
                  <h2 className="text-4xl font-black mb-8">{selectedEng.title[lang]}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(selectedEng.specs[lang] || {}).map(([key, value]) => (
                      <div key={key} className={`p-4 rounded-lg ${
                        theme === 'light'
                          ? 'bg-neutral-100'
                          : 'bg-neutral-800'
                      }`}>
                        <p className={`font-bold mb-2 ${theme === 'light' ? 'text-neutral-700' : 'text-neutral-400'}`}>
                          {key}
                        </p>
                        <p className="text-lg font-semibold">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* BUILD GUIDES TAB */}
        {activeTab === 'build' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className={`p-6 rounded-xl border transition-colors ${
              theme === 'light'
                ? 'bg-neutral-50 border-neutral-200'
                : 'bg-neutral-900 border-neutral-800'
            }`}>
              <h3 className="font-bold text-lg mb-4">Build Guides</h3>
              <div className="space-y-2">
                {buildComponents.map(build => (
                  <button
                    key={build.id}
                    onClick={() => setSelectedBuildId(build.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors text-sm ${
                      selectedBuildId === build.id
                        ? theme === 'light'
                          ? 'bg-neutral-900 text-white'
                          : 'bg-pink-600 text-white'
                        : theme === 'light'
                        ? 'hover:bg-neutral-200'
                        : 'hover:bg-neutral-800'
                    }`}
                  >
                    {build.name[lang]}
                  </button>
                ))}
              </div>
            </div>

            {selectedBuild && (
              <div className="lg:col-span-3 space-y-6">
                <div className={`p-8 rounded-xl border transition-colors ${
                  theme === 'light'
                    ? 'bg-neutral-50 border-neutral-200'
                    : 'bg-neutral-900 border-neutral-800'
                }`}>
                  <h2 className="text-4xl font-black mb-2">{selectedBuild.name[lang]}</h2>
                  <p className={`text-lg mb-6 ${theme === 'light' ? 'text-neutral-600' : 'text-neutral-400'}`}>
                    {selectedBuild.type[lang]}
                  </p>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-xl mb-3">Components</h3>
                      <ul className="space-y-2">
                        {(selectedBuild.components[lang] || []).map((comp, idx) => (
                          <li key={idx} className={`flex items-start gap-3 ${
                            theme === 'light' ? 'text-neutral-700' : 'text-neutral-300'
                          }`}>
                            <ArrowRight size={16} className="mt-1 flex-shrink-0" />
                            {comp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={`p-6 rounded-lg ${
                      theme === 'light'
                        ? 'bg-neutral-100'
                        : 'bg-neutral-800'
                    }`}>
                      <h3 className="font-bold text-lg mb-3">Assembly Notes</h3>
                      <p className={theme === 'light' ? 'text-neutral-700' : 'text-neutral-300'}>
                        {selectedBuild.assemblyNotes[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* AI CHAT TAB */}
        {activeTab === 'ai' && (
          <div className="max-w-4xl mx-auto">
            <div className={`p-8 rounded-xl border transition-colors ${
              theme === 'light'
                ? 'bg-neutral-50 border-neutral-200'
                : 'bg-neutral-900 border-neutral-800'
            }`}>
              <h2 className="text-4xl font-black mb-8">FTC Robotics Mentor AI</h2>

              {/* Chat Messages */}
              <div className={`mb-6 p-6 rounded-lg space-y-4 max-h-96 overflow-y-auto ${
                theme === 'light'
                  ? 'bg-white border border-neutral-200'
                  : 'bg-black/50 border border-neutral-800'
              }`}>
                {aiMessages.length === 0 && (
                  <p className={`text-center py-8 ${theme === 'light' ? 'text-neutral-500' : 'text-neutral-500'}`}>
                    Start a conversation about FTC robotics...
                  </p>
                )}
                {aiMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-lg ${
                      msg.role === 'user'
                        ? theme === 'light'
                          ? 'bg-neutral-100'
                          : 'bg-neutral-800'
                        : theme === 'light'
                        ? 'bg-blue-50'
                        : 'bg-blue-900/30'
                    }`}
                  >
                    <p className="font-bold text-sm mb-1">{msg.role === 'user' ? 'You' : 'AI Mentor'}</p>
                    <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAIChatMessage()}
                  placeholder="Ask your robotics question..."
                  className={`flex-1 px-4 py-3 rounded-lg border transition-colors ${
                    theme === 'light'
                      ? 'bg-white border-neutral-300 text-neutral-900'
                      : 'bg-neutral-800 border-neutral-700 text-white'
                  }`}
                />
                <button
                  onClick={handleAIChatMessage}
                  disabled={aiLoading}
                  className={`px-6 py-3 rounded-lg font-bold uppercase transition-all flex items-center gap-2 ${
                    theme === 'light'
                      ? 'bg-neutral-900 text-white hover:bg-neutral-800 disabled:opacity-50'
                      : 'bg-pink-600 text-white hover:bg-pink-700 disabled:opacity-50'
                  }`}
                >
                  {aiLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vault;

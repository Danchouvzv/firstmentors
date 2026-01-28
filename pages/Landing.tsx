import React, { useEffect, useState } from 'react';
import { Award, Zap, BookOpen, Users, Cpu, ArrowRight, Heart, Code, Box, Terminal, Play, Command, ChevronRight, Hash, Globe, Sparkles, Database, Sun, Moon } from 'lucide-react';

interface LandingProps {
  onLogin: () => void;
  onNavigateToLogin?: () => void;
  onNavigateToRegister?: () => void;
}

const Landing: React.FC<LandingProps> = ({ onLogin, onNavigateToLogin, onNavigateToRegister }) => {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDemoFallback, setShowDemoFallback] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
        setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const handleGoogleLogin = () => {
    setError(null);
    // For now, redirect to login page
    // OAuth will be implemented in the Login component
    if (onNavigateToLogin) {
      onNavigateToLogin();
    }
  };

  return (
    // Wrap entire content in a div that applies the 'dark' class conditionally
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-black font-sans selection:bg-pink-600 selection:text-white overflow-x-hidden text-neutral-800 dark:text-neutral-200 transition-colors duration-500">
        
        {/* Custom Animations */}
        <style>{`
          .hero-mask {
              mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
          }
          @keyframes float-slow {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-15px); }
          }
          .animate-float-slow {
              animation: float-slow 6s ease-in-out infinite;
          }
          .bg-grid-subtle {
              background-size: 50px 50px;
          }
          .text-stroke-pink {
            -webkit-text-stroke: 1px rgba(236, 72, 153, 0.5);
            color: transparent;
          }
        `}</style>

        {/* Global Background Grid */}
        <div 
            className="fixed inset-0 pointer-events-none z-[0] opacity-60 transition-opacity duration-500"
            style={{
                backgroundImage: `linear-gradient(to right, ${isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)'} 1px, transparent 1px), linear-gradient(to bottom, ${isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)'} 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
            }}
        ></div>
        
        {/* Noise Texture */}
        <div className="fixed inset-0 pointer-events-none z-[1] opacity-[0.03]" style={{ backgroundImage: `url("https://grainy-gradients.vercel.app/noise.svg")` }}></div>

        {/* --- NAVBAR --- */}
        <header className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 ease-out ${scrolled ? 'pt-4' : 'pt-8'}`}>
          <nav className={`
              flex items-center justify-between px-2 pl-6 pr-2 py-2 rounded-full transition-all duration-500
              ${scrolled 
                  ? 'w-[90%] max-w-4xl bg-white/70 dark:bg-white/5 backdrop-blur-2xl border border-neutral-200 dark:border-white/10 shadow-xl dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
                  : 'w-[95%] max-w-6xl bg-transparent border border-transparent'}
          `}>
              {/* Logo Area */}
              <div className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                      <div className="absolute inset-0 bg-pink-500/40 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="relative bg-white dark:bg-black border border-neutral-200 dark:border-white/10 p-2 rounded-full group-hover:border-pink-500/50 transition-colors">
                          <Award size={18} className="text-neutral-900 dark:text-white" />
                      </div>
                  </div>
                  <div className="flex flex-col leading-none">
                      <span className="font-bold text-neutral-900 dark:text-white tracking-tight text-sm">USTEM</span>
                      <span className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase group-hover:text-pink-500 transition-colors">Academy</span>
                  </div>
              </div>

              {/* Links - Desktop */}
              <div className="hidden md:flex items-center gap-1 bg-white/50 dark:bg-white/5 rounded-full p-1 border border-neutral-200 dark:border-white/5 backdrop-blur-sm">
                  {['Platform', 'Trajectory', 'Creators'].map((item) => (
                      <a 
                          key={item} 
                          href={`#${item.toLowerCase()}`}
                          className="px-5 py-2 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10 rounded-full transition-all uppercase tracking-wide relative overflow-hidden group/link"
                      >
                          {item}
                      </a>
                  ))}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                  {/* Theme Toggle */}
                  <button 
                    onClick={toggleTheme}
                    className="p-2.5 rounded-full bg-white/50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400 hover:text-pink-500 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/10 transition-all"
                    title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  >
                     {isDark ? <Sun size={16} /> : <Moon size={16} />}
                  </button>

                  {/* CTA Button */}
                  <button 
                      onClick={handleGoogleLogin}
                      className="group relative px-6 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-full font-bold text-xs uppercase tracking-wider overflow-hidden transition-transform hover:scale-105"
                  >
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-neutral-900 to-pink-500 dark:from-pink-200 dark:via-white dark:to-pink-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <span className="relative z-10 flex items-center gap-2">
                          Enter System <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                  </button>
              </div>
          </nav>
        </header>

        {/* --- HERO SECTION --- */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden hero-mask">
          
          <div className="max-w-7xl mx-auto px-4 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
              
              {/* Text Content */}
              <div className={`space-y-8 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-neutral-200 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-md w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                      <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">Version 2.0 Live</span>
                  </div>

                  {/* Headline */}
                  <h1 className="text-6xl md:text-8xl font-medium text-neutral-900 dark:text-white tracking-tighter leading-[0.9]">
                      Ignite the <br/>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-500 via-neutral-900 to-neutral-500 dark:from-neutral-200 dark:via-white dark:to-neutral-400">
                          Engineer.
                      </span>
                  </h1>

                  {/* Subtext */}
                  <p className="text-lg text-neutral-500 dark:text-neutral-400 font-light leading-relaxed max-w-md border-l-2 border-pink-500 pl-6">
                      The chaotic gap between "parts in a box" and "championship robot" has been bridged. A structured ecosystem for future winners.
                  </p>

                  {/* Actions */}
                  <div className="flex flex-col gap-4 pt-4">
                      <div className="flex flex-wrap items-center gap-4">
                        <button onClick={handleGoogleLogin} className="px-8 py-4 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-full font-bold text-sm hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-xl shadow-neutral-900/10 dark:shadow-[0_0_25px_-5px_rgba(255,255,255,0.3)]">
                            Initialize System (Google)
                        </button>
                        <button className="px-8 py-4 border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-white rounded-full font-medium text-sm hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors flex items-center gap-2 group">
                            <Play size={14} className="fill-neutral-900 dark:fill-white group-hover:text-pink-500 group-hover:fill-pink-500 transition-colors"/> 
                            Watch Trailer
                        </button>
                      </div>
                      
                      {/* Robust Error & Fallback UI */}
                      {error && (
                        <div className="mt-4 flex flex-col items-start gap-3 animate-in slide-in-from-bottom-2 fade-in">
                            <div className="text-red-500 text-xs font-mono bg-red-500/10 px-3 py-2 rounded border border-red-500/20 w-full max-w-md break-words">
                                ! ERROR: {error}
                            </div>
                            
                            {showDemoFallback && (
                                <button 
                                    onClick={onLogin}
                                    className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg border border-white/10 transition-all"
                                >
                                    <Terminal size={14} className="text-green-500" />
                                    <span>Bypass Security (Enter Demo Mode)</span>
                                </button>
                            )}
                        </div>
                      )}
                  </div>
                  
                  {/* Stats Minimal */}
                  <div className="flex gap-8 pt-8 border-t border-neutral-200 dark:border-white/5">
                      <div>
                          <div className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">40+</div>
                          <div className="text-[10px] font-mono text-neutral-500 uppercase">Hours Content</div>
                      </div>
                      <div>
                          <div className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">8</div>
                          <div className="text-[10px] font-mono text-neutral-500 uppercase">Core Modules</div>
                      </div>
                  </div>
              </div>

              {/* Visual Content */}
              <div className={`relative h-[600px] hidden lg:flex items-center justify-center transition-all duration-1000 delay-300 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
                  
                  {/* Ambient Glow */}
                  <div className="absolute w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-[100px] animate-pulse"></div>

                  {/* Rings */}
                  <div className="absolute w-[450px] h-[450px] border border-neutral-300 dark:border-white/5 rounded-full animate-[spin_40s_linear_infinite]"></div>
                  <div className="absolute w-[350px] h-[350px] border border-neutral-300 dark:border-white/10 rounded-full border-dashed animate-[spin_30s_linear_infinite_reverse]"></div>
                  
                  {/* Floating Glass Element */}
                  <div className="relative z-10 w-64 h-80 bg-white/40 dark:bg-gradient-to-br dark:from-white/5 dark:to-transparent backdrop-blur-2xl border border-white/40 dark:border-white/10 rounded-2xl p-6 shadow-2xl animate-float-slow group hover:border-pink-500/30 transition-colors">
                      <div className="flex justify-between items-start mb-8">
                          <div className="w-10 h-10 rounded-xl bg-white dark:bg-black/50 border border-neutral-200 dark:border-white/10 flex items-center justify-center shadow-sm">
                              <Cpu size={20} className="text-pink-500" />
                          </div>
                          <div className="flex gap-1">
                              <div className="w-1 h-1 rounded-full bg-neutral-400 dark:bg-white/20"></div>
                              <div className="w-1 h-1 rounded-full bg-neutral-400 dark:bg-white/20"></div>
                          </div>
                      </div>
                      
                      <div className="space-y-4 mb-8">
                          <div className="h-1 w-full bg-neutral-200 dark:bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full w-2/3 bg-pink-500 animate-[pulse_3s_infinite]"></div>
                          </div>
                          <div className="flex justify-between text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
                              <span>COMPILING...</span>
                              <span>67%</span>
                          </div>
                      </div>

                      <div className="p-3 bg-white/50 dark:bg-black/40 rounded-xl border border-white/20 dark:border-white/5">
                          <div className="flex items-center gap-2 mb-2">
                              <Terminal size={12} className="text-neutral-500" />
                              <span className="text-[10px] font-bold text-neutral-800 dark:text-white">Terminal</span>
                          </div>
                          <div className="space-y-1">
                              <div className="h-1 w-3/4 bg-neutral-200 dark:bg-white/10 rounded-full"></div>
                              <div className="h-1 w-1/2 bg-neutral-200 dark:bg-white/10 rounded-full"></div>
                          </div>
                      </div>
                  </div>

                  {/* Satellite Elements */}
                  <div className="absolute top-1/3 right-10 p-3 bg-white/80 dark:bg-black/80 backdrop-blur border border-white/20 dark:border-white/10 rounded-xl animate-float-slow shadow-lg" style={{animationDelay: '1s'}}>
                      <Database size={20} className="text-neutral-500 dark:text-neutral-400" />
                  </div>
                  <div className="absolute bottom-1/4 left-20 p-3 bg-white/80 dark:bg-black/80 backdrop-blur border border-white/20 dark:border-white/10 rounded-xl animate-float-slow shadow-lg" style={{animationDelay: '2s'}}>
                      <Code size={20} className="text-pink-500" />
                  </div>

              </div>
          </div>
        </section>
        
        {/* --- FEATURES SECTION --- */}
        <section id="features" className="py-32 px-4 max-w-7xl mx-auto relative z-10 border-t border-neutral-200 dark:border-white/5 bg-gray-50 dark:bg-black transition-colors duration-500">
          <div className="text-center mb-24">
              <h2 className="text-5xl md:text-7xl font-medium text-neutral-900 dark:text-white mb-6 tracking-tighter">
                  Not a Wiki. <span className="text-stroke-pink text-transparent stroke-1">A Weapon.</span>
              </h2>
              <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto text-lg font-light">
                  Most teams fail because of logistics, not lack of talent. We systematized the winning formula derived from <span className="text-neutral-900 dark:text-white font-medium">World Championship</span> data.
              </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group md:col-span-2 bg-white dark:bg-neutral-900/30 hover:bg-white/80 dark:hover:bg-neutral-900/50 backdrop-blur-sm rounded-3xl p-10 border border-neutral-200 dark:border-white/5 hover:border-pink-500/20 transition-all duration-500 relative overflow-hidden shadow-sm hover:shadow-md">
              <div className="absolute right-0 top-0 p-10 opacity-5 dark:opacity-10 group-hover:opacity-10 dark:group-hover:opacity-30 transition-opacity">
                  <BookOpen size={120} className="text-neutral-900 dark:text-white" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-gray-100 dark:bg-gradient-to-br dark:from-neutral-800 dark:to-black text-neutral-900 dark:text-white rounded-2xl flex items-center justify-center mb-8 border border-neutral-200 dark:border-white/10 shadow-sm dark:shadow-lg">
                  <BookOpen size={24} />
                </div>
                <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4 tracking-tight">Linear Progression System</h3>
                <p className="text-neutral-500 dark:text-neutral-400 text-lg leading-relaxed max-w-md">
                  A turn-by-turn navigation system for the season. From "Unboxing" to "Regional Champions" in 8 structured weeks. No guessing.
                </p>
              </div>
            </div>

            <div className="bg-neutral-900 dark:bg-neutral-900 rounded-3xl p-10 border border-neutral-800 dark:border-white/10 relative overflow-hidden group hover:border-pink-500/20 transition-colors">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
              <div className="relative z-10">
                  <div className="w-14 h-14 bg-pink-500/10 text-pink-500 rounded-2xl flex items-center justify-center mb-8 border border-pink-500/20">
                      <Cpu size={24} />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">The Vault</h3>
                  <p className="text-neutral-400 text-sm mb-8 leading-relaxed">
                    Cloneable Java Templates, CAD files, and Portfolio layouts used by winning teams.
                  </p>
                  <div className="flex items-center gap-2 text-xs font-mono text-pink-500 border border-pink-500/30 rounded-lg px-4 py-2 w-fit bg-pink-500/5 hover:bg-pink-500/10 transition-colors cursor-pointer">
                      <Terminal size={14} /> 
                      <span>git clone ustem/vault</span>
                  </div>
              </div>
            </div>

            <div className="md:col-span-1 bg-white dark:bg-neutral-900/30 rounded-3xl p-10 border border-neutral-200 dark:border-white/5 flex flex-col justify-between hover:border-neutral-300 dark:hover:border-white/10 transition-colors shadow-sm">
              <div>
                  <div className="w-14 h-14 bg-gray-100 dark:bg-white/5 text-neutral-900 dark:text-white rounded-2xl flex items-center justify-center mb-8">
                      <Users size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2 tracking-tight">SOS Line</h3>
                  <p className="text-neutral-500 dark:text-neutral-400 text-sm">Direct ticketing to veteran mentors. 24h response time.</p>
              </div>
            </div>

            <div className="md:col-span-2 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-neutral-900 dark:to-black rounded-3xl p-10 border border-neutral-200 dark:border-white/5 flex items-center gap-8 relative overflow-hidden group shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 dark:from-pink-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 flex-1">
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3 flex items-center gap-3 tracking-tight">
                      <div className="p-2 bg-pink-500 rounded-lg text-white shadow-[0_0_15px_#ec4899]">
                          <Award size={20} />
                      </div>
                      Inspire Award Reverse-Engineering
                  </h3>
                  <p className="text-neutral-500 dark:text-neutral-400 text-base leading-relaxed">
                      The curriculum is built backwards from the judge's rubrics. We don't just teach tech; we teach documentation, outreach, and sustainability.
                  </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- AUDIENCE SECTION --- */}
        <section id="audience" className="relative py-32 bg-white dark:bg-black overflow-hidden border-t border-neutral-200 dark:border-white/5 transition-colors duration-500">
          <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="mb-20">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-500 text-xs font-mono mb-6 uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse"></span>
                      Adaptive_System
                  </div>
                  <h2 className="text-5xl md:text-7xl font-medium text-neutral-900 dark:text-white tracking-tighter">
                      Choose your <br/>
                      <span className="text-neutral-400 dark:text-neutral-600">
                          Trajectory.
                      </span>
                  </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                  {/* Rookie */}
                  <div className="group relative min-h-[500px] rounded-[2rem] bg-gray-50 dark:bg-neutral-900/20 border border-neutral-200 dark:border-white/5 overflow-hidden transition-all duration-500 hover:border-neutral-300 dark:hover:border-white/20 hover:bg-gray-100 dark:hover:bg-neutral-900/40">
                      <div className="absolute top-6 right-8 text-8xl font-black text-neutral-200 dark:text-neutral-800/50 select-none font-mono group-hover:text-neutral-300 dark:group-hover:text-white/10 transition-colors">01</div>

                      <div className="relative z-10 p-12 flex flex-col h-full justify-between">
                          <div>
                              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-white/5 border border-neutral-200 dark:border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all duration-500 text-neutral-900 dark:text-white">
                                  <Box size={32} />
                              </div>
                              <h3 className="text-4xl font-bold text-neutral-900 dark:text-white mb-3 tracking-tight">The Rookie Mentor</h3>
                              <div className="flex items-center gap-2 text-neutral-500 font-mono text-xs mb-12">STATUS: INITIALIZATION</div>
                              
                              <ul className="space-y-8">
                                  <li className="flex gap-6 group/item">
                                      <div className="w-px h-auto bg-neutral-300 dark:bg-white/10 group-hover/item:bg-pink-500 transition-colors"></div>
                                      <div>
                                          <h4 className="text-neutral-900 dark:text-white font-bold text-lg">First 60 Minutes</h4>
                                          <p className="text-neutral-500 dark:text-neutral-500 text-sm mt-1">Unboxing safety & setup.</p>
                                      </div>
                                  </li>
                                  <li className="flex gap-6 group/item">
                                      <div className="w-px h-auto bg-neutral-300 dark:bg-white/10 group-hover/item:bg-pink-500 transition-colors"></div>
                                      <div>
                                          <h4 className="text-neutral-900 dark:text-white font-bold text-lg">Blocks Programming</h4>
                                          <p className="text-neutral-500 dark:text-neutral-500 text-sm mt-1">Logic without syntax errors.</p>
                                      </div>
                                  </li>
                              </ul>
                          </div>
                          <div className="mt-8 pt-8 border-t border-neutral-200 dark:border-white/5 flex items-center gap-3 text-neutral-900 dark:text-white text-sm font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-all cursor-pointer group-hover:translate-x-2">
                              Initiate Sequence <ArrowRight size={16} />
                          </div>
                      </div>
                  </div>

                  {/* Veteran */}
                  <div className="group relative min-h-[500px] rounded-[2rem] bg-gray-50 dark:bg-neutral-900/20 border border-neutral-200 dark:border-white/5 overflow-hidden transition-all duration-500 hover:border-pink-500/30 hover:bg-gray-100 dark:hover:bg-neutral-900/40">
                      <div className="absolute top-6 right-8 text-8xl font-black text-neutral-200 dark:text-neutral-800/50 select-none font-mono group-hover:text-pink-100 dark:group-hover:text-pink-900/20 transition-colors">02</div>

                      <div className="relative z-10 p-12 flex flex-col h-full justify-between">
                          <div>
                              <div className="w-16 h-16 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-pink-500 group-hover:text-white transition-all duration-500 text-pink-500">
                                  <Terminal size={32} className="group-hover:text-white" />
                              </div>
                              <h3 className="text-4xl font-bold text-neutral-900 dark:text-white mb-3 tracking-tight">The Veteran Coach</h3>
                              <div className="flex items-center gap-2 text-pink-500/60 font-mono text-xs mb-12">STATUS: OVERCLOCKING</div>
                              
                              <ul className="space-y-8">
                                  <li className="flex gap-6 group/item">
                                      <div className="w-1 h-1 mt-2.5 rounded-full bg-pink-500 box-content ring-4 ring-pink-500/20 group-hover/item:ring-pink-500/40 transition-all"></div>
                                      <div>
                                          <h4 className="text-neutral-900 dark:text-white font-bold text-lg">Control Theory (PID)</h4>
                                          <p className="text-neutral-500 dark:text-neutral-500 text-sm mt-1">Motion profiling logic & roadrunner.</p>
                                      </div>
                                  </li>
                                  <li className="flex gap-6 group/item">
                                      <div className="w-1 h-1 mt-2.5 rounded-full bg-pink-500 box-content ring-4 ring-pink-500/20 group-hover/item:ring-pink-500/40 transition-all"></div>
                                      <div>
                                          <h4 className="text-neutral-900 dark:text-white font-bold text-lg">Computer Vision</h4>
                                          <p className="text-neutral-500 dark:text-neutral-500 text-sm mt-1">TensorFlow & AprilTags integration.</p>
                                      </div>
                                  </li>
                              </ul>
                          </div>
                          <div className="mt-8 pt-8 border-t border-neutral-200 dark:border-white/5 flex items-center gap-3 text-pink-500 text-sm font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-all cursor-pointer group-hover:translate-x-2">
                              Access Vault <ArrowRight size={16} />
                          </div>
                      </div>
                  </div>
              </div>
          </div>
        </section>

        {/* --- TEAM NEURA SECTION --- */}
        <section id="team" className="relative py-40 bg-black overflow-hidden border-t border-white/5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full select-none pointer-events-none overflow-hidden">
              <div className="text-[15vw] leading-[0.8] font-black text-neutral-900 opacity-50 text-center whitespace-nowrap transform -rotate-2">
                  TEAM NEURA
              </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-12 border-b border-white/10 pb-12">
                  <div className="max-w-2xl">
                      <div className="flex items-center gap-3 mb-6">
                          <div className="h-px w-12 bg-pink-500"></div>
                          <span className="text-pink-500 font-mono text-sm tracking-widest uppercase">The Creators</span>
                      </div>
                      <h2 className="text-6xl md:text-8xl font-medium text-white tracking-tighter mb-6">
                          Crafted with <span className="font-serif italic text-pink-500">obsession</span>.
                      </h2>
                      <p className="text-xl text-neutral-400 font-light leading-relaxed">
                          We didn't just build a website. We built a <span className="text-white border-b border-pink-500">legacy system</span> for the next generation of Kazakhstani engineers.
                      </p>
                  </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-8 group relative bg-neutral-900/50 border border-white/10 rounded-3xl p-10 overflow-hidden hover:border-pink-500/50 transition-colors duration-500">
                      <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                          <ArrowRight className="text-white -rotate-45" size={48} />
                      </div>
                      <div className="relative z-10 h-full flex flex-col justify-between min-h-[300px]">
                          <div>
                              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-pink-500 mb-6 uppercase tracking-wider">
                                  <Code size={12} />
                                  <span>Frontend Mastery</span>
                              </div>
                              <h3 className="text-4xl font-bold text-white mb-4 tracking-tight">Team Neura</h3>
                              <p className="text-neutral-400 text-lg max-w-lg">
                                  A collective of students from NIS Nauryzbay dedicated to solving the <span className="text-white">Knowledge Transfer</span> problem in FIRST Tech Challenge.
                              </p>
                          </div>
                          <div className="mt-12 flex flex-wrap gap-2">
                              <span className="h-10 px-6 rounded-full border border-white/20 bg-black flex items-center justify-center text-xs text-white font-mono hover:bg-white hover:text-black transition-colors">KZ_DEV</span>
                              <span className="h-10 px-6 rounded-full border border-white/20 bg-black flex items-center justify-center text-xs text-white font-mono hover:bg-white hover:text-black transition-colors">FTC_ROBOTICS</span>
                              <span className="h-10 px-6 rounded-full border border-white/20 bg-black flex items-center justify-center text-xs text-white font-mono hover:bg-white hover:text-black transition-colors">NEXT_JS</span>
                          </div>
                      </div>
                  </div>

                  <div className="md:col-span-4 relative bg-pink-600 rounded-3xl p-10 overflow-hidden flex flex-col justify-between group">
                      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-40 mix-blend-multiply"></div>
                      <div className="relative z-10">
                          <Heart className="text-white mb-6 fill-white drop-shadow-md" size={48} />
                          <h3 className="text-3xl font-bold text-white leading-tight mb-2 tracking-tight">Connect & Motivate</h3>
                          <p className="text-pink-100 text-sm">Targeting the highest honors in the competition.</p>
                      </div>
                      <div className="relative z-10 mt-12">
                          <div className="text-6xl font-black text-white/20 group-hover:text-white/40 transition-colors">#01</div>
                      </div>
                  </div>
              </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-50 dark:bg-black py-12 border-t border-neutral-200 dark:border-white/5 transition-colors duration-500">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 opacity-50 grayscale hover:grayscale-0 transition-all">
                  <div className="bg-white dark:bg-white/10 p-1.5 rounded-md shadow-sm">
                      <Award className="text-neutral-900 dark:text-white" size={16} />
                  </div>
                  <span className="font-bold text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">USTEM Academy</span>
              </div>
              <div className="text-neutral-500 dark:text-neutral-600 text-sm font-mono">
                  © 2024 Team Neura • Built for the Inspire Award
              </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Landing;
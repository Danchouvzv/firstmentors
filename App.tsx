import React, { useState, useEffect, useRef } from 'react';
import { ViewState, User, Language } from './types';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Resources from './pages/Resources';
import Support from './pages/Support';
import Profile from './pages/Profile';
import Vault from './pages/Vault';
import { Award, Loader2 } from 'lucide-react';

// Supabase Imports
import { isSupabaseInitialized } from './supabase';
import { authService } from './services/authService';
import { databaseService } from './services/databaseService';

// Main App Component
const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [activeCourseId, setActiveCourseId] = useState<string>('c1');
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [authScreen, setAuthScreen] = useState<'landing' | 'login' | 'register'>('landing');
  
  // Ref to track if we are in manual demo mode
  const isDemoModeRef = useRef(false);
  
  // GLOBAL STATE: Theme & Language
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [lang, setLang] = useState<Language>('en');

  // Default Mock Data for New Users (The "Template")
  const defaultUserData: Omit<User, 'name'> = {
    role: 'Mentor',
    teamNumber: 'N/A',
    school: 'Unknown Region',
    region: 'N/A',
    progress: 0,
    level: 1,
    xp: 0,
    nextLevelXp: 500,
    bio: 'New recruit awaiting assignment. System initialization pending.',
    joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    attributes: {
      hardware: 50,
      software: 50,
      management: 50,
      strategy: 50
    },
    badges: [
      { id: 'b_init', name: 'Recruit', icon: 'Shield', date: 'Just now' }
    ],
    recentActivity: [
      { id: 'init', action: 'System', target: 'Account Created', date: 'Just now', type: 'info' }
    ]
  };

  useEffect(() => {
    setIsLoading(true);

    // Use Supabase for authentication
    if (isSupabaseInitialized) {
      const unsubscribe = authService.onAuthStateChanged(async (authState) => {
        if (isDemoModeRef.current) {
          setIsLoading(false);
          return;
        }

        if (authState.isAuthenticated && authState.user) {
          try {
            const profile = await authService.getProfile(authState.user.id);
            if (profile) {
              const stats = await databaseService.getMentorStats(authState.user.id);
              const badges = await databaseService.getMentorBadges(authState.user.id);
              
              const userData: User = {
                name: profile.name || 'Operative',
                role: profile.role as 'Mentor' | 'Admin',
                teamNumber: profile.team_number || 'N/A',
                school: profile.school || 'Unknown Region',
                region: profile.region || 'N/A',
                bio: profile.bio,
                progress: stats?.total_progress || 0,
                level: stats?.level || 1,
                xp: stats?.xp || 0,
                nextLevelXp: stats?.next_level_xp || 100,
                joinedDate: new Date(profile.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
                attributes: stats?.attributes || { hardware: 50, software: 50, management: 50, strategy: 50 },
                badges: badges.map(b => ({ id: b.badge_id, name: b.name, icon: b.icon || 'Badge', date: new Date(b.earned_at).toLocaleDateString() })),
                recentActivity: []
              };
              setUser(userData);
              setIsAuthenticated(true);
              setCurrentView('dashboard');
            }
          } catch (error) {
            console.error("Error fetching Supabase profile:", error);
          } finally {
            setIsLoading(false);
          }
        } else {
          setIsAuthenticated(false);
          setUser(null);
          setAuthScreen('landing');
          setIsLoading(false);
        }
      });

      return () => unsubscribe();
    } else {
      setIsLoading(false);
    }
  }, []);

  const handleDemoLogin = () => {
    isDemoModeRef.current = true;
    const demoUser: User = {
        name: "Demo Operative",
        ...defaultUserData
    };
    setUser(demoUser);
    setIsAuthenticated(true);
    setCurrentView('dashboard');
  };

  const handleAuthSuccess = async () => {
    // Let the useEffect handle the session change
    setIsLoading(true);
    // Wait a bit for Supabase to process the auth
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  const handleLogout = async () => {
    isDemoModeRef.current = false;
    if (isSupabaseInitialized) {
        await authService.signOut();
        setIsAuthenticated(false);
        setUser(null);
        setAuthScreen('landing');
    }
  };

  const handleNavigate = (view: ViewState, courseId?: string) => {
      setCurrentView(view);
      if (courseId) {
          setActiveCourseId(courseId);
      }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white space-y-4">
        <div className="relative">
            <div className="w-16 h-16 border-4 border-pink-500/30 border-t-pink-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <Award size={20} className="text-white animate-pulse" />
            </div>
        </div>
        <div className="font-mono text-xs text-pink-500 uppercase tracking-[0.2em] animate-pulse">
            Establishing Secure Connection...
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    // Show auth screens
    if (authScreen === 'landing') {
      return (
        <Landing 
          onLogin={handleDemoLogin}
          onNavigateToLogin={() => setAuthScreen('login')}
          onNavigateToRegister={() => setAuthScreen('register')}
        />
      );
    }
    if (authScreen === 'login') {
      return (
        <Login 
          onSuccess={handleAuthSuccess}
          onSwitchToRegister={() => setAuthScreen('register')}
          onBack={() => setAuthScreen('landing')}
        />
      );
    }
    if (authScreen === 'register') {
      return (
        <Register 
          onSuccess={handleAuthSuccess}
          onSwitchToLogin={() => setAuthScreen('login')}
          onBack={() => setAuthScreen('landing')}
        />
      );
    }
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard user={user} lang={lang} onNavigate={handleNavigate} />;
      case 'courses':
        return <Courses lang={lang} onNavigate={handleNavigate} />;
      case 'resources':
        return <Resources lang={lang} />;
      case 'support':
        return <Support lang={lang} />;
      case 'profile':
        return <Profile user={user} lang={lang} />;
      case 'vault':
        return <Vault lang={lang} theme={theme} />;
      case 'course-detail':
        return <CourseDetail lang={lang} courseId={activeCourseId} onBack={() => setCurrentView('courses')} />;
      default:
        return <Dashboard user={user} lang={lang} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className={theme}>
        <div className="flex min-h-screen bg-gray-50 dark:bg-black text-neutral-900 dark:text-neutral-200 relative overflow-hidden font-sans transition-colors duration-300">
        
        {/* GLOBAL NOISE OVERLAY */}
        <div className="fixed inset-0 pointer-events-none z-[1] opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: `url("https://grainy-gradients.vercel.app/noise.svg")` }}></div>

        {/* Abstract background glows */}
        <div className="fixed top-0 left-0 w-[800px] h-[800px] bg-neutral-200/50 dark:bg-neutral-900/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-pink-500/5 dark:bg-pink-900/5 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Demo Banner */}
        {isDemoModeRef.current && (
             <div className="fixed top-0 left-0 right-0 bg-blue-500/90 text-white text-[10px] font-bold font-mono text-center z-[100] py-1">
                DEMO MODE - Using Supabase
            </div>
        )}

        {currentView !== 'course-detail' && (
            <Sidebar 
            currentView={currentView} 
            onChangeView={(view) => handleNavigate(view)} 
            onLogout={handleLogout}
            theme={theme}
            setTheme={setTheme}
            lang={lang}
            setLang={setLang}
            />
        )}
        
        {/* Main Content Area */}
        <main className={`flex-1 min-h-screen transition-all duration-300 relative z-10 ${currentView !== 'course-detail' ? 'ml-64' : ''}`}>
            {renderContent()}
        </main>
        
        {/* Mobile Overlay */}
        <div className="md:hidden fixed bottom-4 right-4 z-50">
            <div className="bg-neutral-900 text-white p-3 rounded-full border border-white/10 shadow-xl">
                <Award />
            </div>
        </div>
        </div>
    </div>
  );
};

export default App;
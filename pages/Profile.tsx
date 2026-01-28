import React, { useState, useEffect } from 'react';
import { User, Language } from '../types';
import { 
  Shield, Zap, Cpu, Award, Terminal, Calendar, MapPin, Hash, 
  Share2, Settings, Download, Activity, PenTool, Database, 
  Layers, Code2, Box, Eye, Hexagon, Save, X, RefreshCw, Printer, Sliders, Loader2, AlertCircle
} from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { TRANSLATIONS } from '../constants';
import { authService } from '../services/authService';
import { databaseService } from '../services/databaseService';

interface ProfileProps {
  user: User;
  lang: Language;
}

interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  bio?: string;
  team_number?: string;
  school?: string;
  attributes?: { hardware: number; software: number; strategy: number; management: number };
  created_at?: string;
  updated_at?: string;
}

const Profile: React.FC<ProfileProps> = ({ user, lang }) => {
  const t = TRANSLATIONS.profile;
  
  // --- STATE MANAGEMENT ---
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Local state for immediate UI updates
  const [profileData, setProfileData] = useState({
      name: user.name,
      teamNumber: user.teamNumber,
      school: user.school,
      bio: user.bio,
      attributes: user.attributes || { hardware: 50, software: 50, strategy: 50, management: 50 }
  });
  const [userId, setUserId] = useState<string | null>(null);

  // Avatar Color Cycler
  const avatarColors = ['text-neutral-500', 'text-pink-500', 'text-blue-500', 'text-yellow-500', 'text-green-500'];
  const [avatarColorIdx, setAvatarColorIdx] = useState(0);

  // Sync state if prop changes (rare in this flow but good practice)
  useEffect(() => {
      const loadProfile = async () => {
        try {
          setIsLoading(true);
          // Get current user from session
          const supabaseModule = await import('../supabase');
          const supabase = supabaseModule.supabase;
          const { data: sessionData } = await supabase.auth.getSession();
          const currentUserId = sessionData?.session?.user?.id;
          
          if (currentUserId) {
            setUserId(currentUserId);
            const profile = await authService.getProfile(currentUserId);
            if (profile) {
              setProfileData({
                name: profile.full_name || user.name,
                teamNumber: profile.team_number || user.teamNumber,
                school: profile.school || user.school,
                bio: profile.bio || user.bio,
                attributes: profile.attributes || { hardware: 50, software: 50, strategy: 50, management: 50 }
              });
            }
          }
          setError(null);
        } catch (err) {
          console.error('Error loading profile:', err);
          setError('Failed to load profile');
        } finally {
          setIsLoading(false);
        }
      };
      
      loadProfile();
  }, [user]);

  // --- ACTIONS ---

  const cycleAvatar = () => {
      if (!isEditing) return;
      setAvatarColorIdx((prev) => (prev + 1) % avatarColors.length);
  };

  const handleSave = async () => {
      setIsSaving(true);
      
      try {
          await authService.updateProfile({
              full_name: profileData.name,
              team_number: profileData.teamNumber,
              school: profileData.school,
              bio: profileData.bio,
              attributes: profileData.attributes
          });
          setIsEditing(false);
          setIsCalibrating(false);
          setError(null);
      } catch (error) {
          console.error("Failed to update profile", error);
          setError("Failed to update profile. Please try again.");
      } finally {
          setIsSaving(false);
      }
  };

  const handleExport = () => {
      window.print();
  };

  const updateAttribute = (key: keyof typeof profileData.attributes, val: string) => {
      setProfileData(prev => ({
          ...prev,
          attributes: {
              ...prev.attributes,
              [key]: parseInt(val)
          }
      }));
  };

  // --- DATA PREP ---

  const radarData = [
    { subject: 'Hardware', A: profileData.attributes.hardware, fullMark: 100 },
    { subject: 'Software', A: profileData.attributes.software, fullMark: 100 },
    { subject: 'Strategy', A: profileData.attributes.strategy, fullMark: 100 },
    { subject: 'Management', A: profileData.attributes.management, fullMark: 100 },
    { subject: 'CAD Design', A: 78, fullMark: 100 }, // Static for now
    { subject: 'Outreach', A: 85, fullMark: 100 },   // Static for now
  ];

  const heatmapDays = Array.from({ length: 52 }, (_, i) => ({
    level: Math.random() > 0.7 ? 3 : Math.random() > 0.4 ? 2 : Math.random() > 0.2 ? 1 : 0
  }));

  return (
    <div className="p-4 md:p-8 max-w-[1400px] mx-auto space-y-6 animate-in fade-in duration-700 print:p-0 print:max-w-none print:bg-white print:text-black">
      
       {/* LOADING STATE */}
       {isLoading && (
           <div className="flex flex-col items-center justify-center py-20">
               <Loader2 size={40} className="animate-spin text-pink-500 mb-4" />
               <p className="text-neutral-500 dark:text-neutral-400">Loading profile...</p>
           </div>
       )}

       {/* ERROR STATE */}
       {error && !isLoading && (
           <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/50 rounded-2xl p-6">
               <div className="flex items-start gap-3">
                   <AlertCircle size={20} className="text-red-500 shrink-0 mt-0.5" />
                   <div>
                       <h3 className="font-bold text-red-900 dark:text-red-100">{error}</h3>
                       <p className="text-red-700 dark:text-red-200 text-sm mt-1">Please try refreshing the page.</p>
                   </div>
               </div>
           </div>
       )}

       {!isLoading && !error && (
       <>
      
       {/* PRINT CSS OVERRIDES */}
       <style>{`
           @media print {
               @page { margin: 1cm; size: portrait; }
               body { background: white; color: black; -webkit-print-color-adjust: exact; }
               .no-print { display: none !important; }
               .print-only { display: block !important; }
               .print-border { border: 2px solid #000 !important; }
               .dark { color: black !important; background: white !important; }
           }
       `}</style>

       {/* 1. TOP HEADER HUD */}
       <div className="relative bg-white/80 dark:bg-neutral-900/40 border-y border-neutral-200 dark:border-white/5 backdrop-blur-sm py-6 -mx-4 md:-mx-8 px-8 mb-8 no-print">
           <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-end gap-4">
               <div>
                    <div className="flex items-center gap-2 text-pink-500 font-mono text-[10px] uppercase tracking-[0.2em] mb-1">
                        <Activity size={12} className="animate-pulse" />
                        <span>{t.biometric[lang]}</span>
                    </div>
                    {isEditing ? (
                        <input 
                            type="text" 
                            value={profileData.name}
                            onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                            className="text-4xl md:text-5xl font-black bg-transparent border-b-2 border-pink-500 text-neutral-900 dark:text-white focus:outline-none w-full md:w-[500px]"
                        />
                    ) : (
                        <h1 className="text-4xl md:text-5xl font-black text-neutral-900 dark:text-white tracking-tighter uppercase glitch-text">
                            {profileData.name}
                        </h1>
                    )}
                    
                    <div className="flex items-center gap-4 mt-2 text-xs font-mono text-neutral-500 dark:text-neutral-400">
                        <span className="flex items-center gap-1.5">
                            <Hash size={12}/> 
                            {isEditing ? (
                                <input 
                                    value={profileData.teamNumber}
                                    onChange={(e) => setProfileData({...profileData, teamNumber: e.target.value})}
                                    className="bg-transparent border-b border-neutral-500 w-20 focus:outline-none focus:border-pink-500"
                                />
                            ) : profileData.teamNumber}
                        </span>
                        <span className="w-px h-3 bg-neutral-300 dark:bg-white/10"></span>
                        <span className="flex items-center gap-1.5">
                            <MapPin size={12}/> 
                            {isEditing ? (
                                <input 
                                    value={profileData.school}
                                    onChange={(e) => setProfileData({...profileData, school: e.target.value})}
                                    className="bg-transparent border-b border-neutral-500 w-40 focus:outline-none focus:border-pink-500"
                                />
                            ) : profileData.school}
                        </span>
                    </div>
               </div>
               <div className="flex gap-2">
                   {isEditing ? (
                       <>
                           <button 
                                onClick={() => {
                                    setIsEditing(false);
                                    // Reset data to prop
                                    setProfileData({
                                        name: user.name,
                                        teamNumber: user.teamNumber,
                                        school: user.school,
                                        bio: user.bio,
                                        attributes: user.attributes || { hardware: 50, software: 50, strategy: 50, management: 50 }
                                    })
                                }}
                                className="h-10 px-4 border border-red-500/50 text-red-500 font-bold text-xs uppercase tracking-widest hover:bg-red-500 hover:text-white transition-colors flex items-center gap-2 rounded-lg"
                           >
                               <X size={14} /> Cancel
                           </button>
                           <button 
                                onClick={handleSave}
                                disabled={isSaving}
                                className="h-10 px-6 bg-green-500 text-white font-bold text-xs uppercase tracking-widest hover:bg-green-600 transition-colors flex items-center gap-2 rounded-lg shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                           >
                               {isSaving ? <RefreshCw size={14} className="animate-spin"/> : <Save size={14} />} 
                               Save Changes
                           </button>
                       </>
                   ) : (
                       <>
                           <button 
                                onClick={handleExport}
                                className="h-10 px-4 bg-neutral-900 dark:bg-white text-white dark:text-black font-bold text-xs uppercase tracking-widest hover:bg-pink-500 dark:hover:bg-pink-500 hover:text-white transition-colors flex items-center gap-2 rounded-lg"
                           >
                               <Printer size={14} /> Export CV
                           </button>
                           <button 
                                onClick={() => setIsEditing(true)}
                                className="h-10 w-10 border border-neutral-200 dark:border-white/10 bg-white dark:bg-black flex items-center justify-center text-neutral-900 dark:text-white hover:border-pink-500 hover:text-pink-500 transition-colors rounded-lg"
                           >
                               <Settings size={16} />
                           </button>
                       </>
                   )}
               </div>
           </div>
       </div>

       {/* Print Header (Visible only when printing) */}
       <div className="hidden print:block mb-8 border-b-2 border-black pb-4">
           <div className="flex justify-between items-center">
               <div>
                   <h1 className="text-4xl font-bold uppercase tracking-tighter">{profileData.name}</h1>
                   <div className="text-sm font-mono mt-1">OPERATIVE ID: {userId?.slice(0,8).toUpperCase() || 'UNKNOWN'}</div>
               </div>
               <div className="text-right">
                   <div className="text-xl font-bold">USTEM ACADEMY</div>
                   <div className="text-sm font-mono">{new Date().toLocaleDateString()}</div>
               </div>
           </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
           
           {/* LEFT COLUMN: IDENTITY & SCANNER (Span 4) */}
           <div className="lg:col-span-4 space-y-6">
               
               {/* ID Card with Scanning Effect */}
               <div className="relative bg-white dark:bg-black border border-neutral-200 dark:border-white/10 rounded-2xl overflow-hidden group shadow-sm print:border-2 print:border-black">
                   {/* Background Image/Texture */}
                   <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 dark:opacity-20 z-10 no-print"></div>
                   <div className="absolute inset-0 bg-gradient-to-b from-neutral-100 to-white dark:from-neutral-900 dark:to-black z-0 no-print"></div>
                   
                   {/* Scanner Line */}
                   <div className="absolute top-0 left-0 w-full h-1 bg-pink-500/50 shadow-[0_0_15px_#ec4899] z-20 animate-[scan_4s_ease-in-out_infinite] no-print"></div>

                   <div className="relative z-10 p-8 flex flex-col items-center text-center">
                       {/* Avatar Ring */}
                       <div 
                         onClick={cycleAvatar}
                         className={`relative w-40 h-40 mb-6 transition-transform duration-500 ${isEditing ? 'cursor-pointer hover:scale-105' : ''}`}
                       >
                           <div className="absolute inset-0 rounded-full border border-dashed border-neutral-400 dark:border-neutral-600 animate-[spin_20s_linear_infinite] no-print"></div>
                           <div className="absolute inset-2 rounded-full border border-pink-500/30 animate-[spin_10s_linear_infinite_reverse] no-print"></div>
                           <div className="absolute inset-4 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden border border-neutral-200 dark:border-white/10 flex items-center justify-center print:border-black print:bg-white">
                               <span className={`text-4xl font-black ${avatarColors[avatarColorIdx]} select-none`}>{profileData.name.charAt(0)}</span>
                           </div>
                           
                           {isEditing && (
                               <div className="absolute bottom-0 right-0 bg-neutral-900 text-white p-2 rounded-full shadow-lg z-30">
                                   <RefreshCw size={12} />
                               </div>
                           )}
                           
                           {/* Level Badge */}
                           <div className="absolute -bottom-2 -right-2 bg-white dark:bg-black border border-pink-500 text-pink-500 px-3 py-1 rounded-full text-xs font-bold shadow-[0_0_10px_rgba(236,72,153,0.3)] print:border-black print:text-black print:shadow-none">
                               LVL {user.level}
                           </div>
                       </div>

                       <div className="w-full bg-neutral-100/50 dark:bg-white/5 border border-neutral-200 dark:border-white/5 rounded-xl p-4 backdrop-blur-md print:bg-transparent print:border-black">
                           <div className="flex justify-between items-center mb-2">
                               <span className="text-[10px] text-neutral-500 uppercase font-mono print:text-black">Current Rank</span>
                               <span className="text-[10px] text-green-500 dark:text-green-400 font-mono flex items-center gap-1 print:text-black">
                                   <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse no-print"></span> Active
                               </span>
                           </div>
                           <div className="text-lg font-bold text-neutral-900 dark:text-white mb-3 tracking-tight print:text-black">{user.role} Operative</div>
                           
                           {/* XP Bar */}
                           <div className="relative h-2 w-full bg-neutral-200 dark:bg-neutral-900 rounded-full overflow-hidden no-print">
                               <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-pink-600 to-purple-600 w-[75%]"></div>
                           </div>
                           <div className="flex justify-between mt-1 text-[9px] font-mono text-neutral-500 print:text-black">
                               <span>{user.xp} XP</span>
                               <span>{user.nextLevelXp} XP</span>
                           </div>
                       </div>
                   </div>

                   {/* Footer Info */}
                   <div className="border-t border-neutral-200 dark:border-white/10 p-4 bg-neutral-50 dark:bg-neutral-900/50 flex justify-between text-[10px] font-mono text-neutral-500 dark:text-neutral-400 print:border-black print:bg-white print:text-black">
                       <span>ID: {Math.floor(Math.random() * 999999)}</span>
                       <span>SEC_CLR: 04</span>
                   </div>
               </div>

               {/* Bio / About */}
               <div className="bg-white/50 dark:bg-neutral-900/30 border border-neutral-200 dark:border-white/5 p-6 rounded-2xl relative shadow-sm print:border-black print:bg-white">
                   <QuoteIcon className="absolute top-4 right-4 text-neutral-200 dark:text-white/5 w-8 h-8 print:text-black/10" />
                   <h3 className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3 print:text-black">{t.bio[lang]}</h3>
                   {isEditing ? (
                       <textarea 
                           value={profileData.bio}
                           onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                           className="w-full bg-neutral-50 dark:bg-black/50 border border-neutral-300 dark:border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-pink-500 h-32 resize-none"
                       />
                   ) : (
                       <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-light print:text-black">
                           {profileData.bio}
                       </p>
                   )}
               </div>

               {/* Equipped Tech Stack (Loadout) */}
               <div className="bg-white/50 dark:bg-neutral-900/30 border border-neutral-200 dark:border-white/5 p-6 rounded-2xl shadow-sm print:border-black print:bg-white">
                   <h3 className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-4 print:text-black">{t.loadout[lang]}</h3>
                   <div className="grid grid-cols-4 gap-2">
                       {[
                           { n: 'Java', i: <Code2 size={16}/> }, { n: 'CAD', i: <Box size={16}/> }, 
                           { n: 'Git', i: <Layers size={16}/> }, { n: 'AI', i: <Cpu size={16}/> }
                       ].map((tech, idx) => (
                           <div key={idx} className="aspect-square bg-white dark:bg-black border border-neutral-200 dark:border-white/10 rounded-lg flex flex-col items-center justify-center gap-1 hover:border-pink-500/50 hover:text-pink-500 text-neutral-500 transition-all cursor-help group shadow-sm print:border-black print:text-black">
                               {tech.i}
                               <span className="text-[9px] font-mono uppercase opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-1">{tech.n}</span>
                           </div>
                       ))}
                   </div>
               </div>

           </div>

           {/* MIDDLE COLUMN: STATS & RADAR (Span 4) */}
           <div className="lg:col-span-4 space-y-6">
               
               {/* RADAR CHART CARD */}
               <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-3xl p-6 h-[450px] relative flex flex-col overflow-hidden shadow-sm print:border-black print:h-auto">
                   <div className="absolute top-0 right-0 p-6 opacity-30 no-print">
                       <CrosshairIcon />
                   </div>
                   <div className="flex justify-between items-center mb-2">
                       <h3 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2 print:text-black">
                           <Zap size={14} className="text-yellow-500 print:text-black" /> {t.performance[lang]}
                       </h3>
                       {!isCalibrating && !isEditing && (
                           <button onClick={() => setIsCalibrating(true)} className="text-[10px] font-mono text-pink-500 hover:underline no-print">
                               CALIBRATE
                           </button>
                       )}
                       {isCalibrating && (
                           <button onClick={() => setIsCalibrating(false)} className="text-[10px] font-mono text-green-500 hover:underline no-print">
                               DONE
                           </button>
                       )}
                   </div>
                   
                   {isCalibrating ? (
                       <div className="flex-1 space-y-4 pt-4 animate-in fade-in">
                           {Object.keys(profileData.attributes).map((key) => (
                               <div key={key}>
                                   <div className="flex justify-between text-xs font-mono uppercase mb-1 text-neutral-500">
                                       <span>{key}</span>
                                       <span>{profileData.attributes[key as keyof typeof profileData.attributes]}%</span>
                                   </div>
                                   <input 
                                     type="range" 
                                     min="0" 
                                     max="100" 
                                     value={profileData.attributes[key as keyof typeof profileData.attributes]} 
                                     onChange={(e) => updateAttribute(key as keyof typeof profileData.attributes, e.target.value)}
                                     className="w-full h-1 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
                                   />
                               </div>
                           ))}
                           <div className="text-[10px] text-neutral-400 mt-4 text-center">
                               Adjust sliders to update your skill matrix.
                           </div>
                       </div>
                   ) : (
                       <div className="flex-1 w-full -ml-4">
                           <ResponsiveContainer width="100%" height="100%">
                               <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                   <PolarGrid gridType="polygon" stroke="#888" strokeOpacity={0.2} />
                                   <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 10, fontFamily: 'monospace' }} />
                                   <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                   <Radar
                                       name={profileData.name}
                                       dataKey="A"
                                       stroke="#ec4899"
                                       strokeWidth={2}
                                       fill="#ec4899"
                                       fillOpacity={0.3}
                                   />
                               </RadarChart>
                           </ResponsiveContainer>
                       </div>
                   )}
                   
                   {!isCalibrating && (
                       <div className="text-center text-[10px] text-neutral-500 font-mono mt-[-20px] print:hidden">
                           Analysis based on module completion rates.
                       </div>
                   )}
               </div>

               {/* ACTIVITY HEATMAP */}
               <div className="bg-white/50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 shadow-sm print:border-black print:bg-white">
                   <div className="flex items-center justify-between mb-4">
                       <h3 className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest print:text-black">{t.activity[lang]}</h3>
                       <div className="flex gap-1">
                           <div className="w-2 h-2 bg-neutral-200 dark:bg-neutral-800 rounded-sm print:bg-gray-200"></div>
                           <div className="w-2 h-2 bg-pink-900 rounded-sm print:bg-gray-400"></div>
                           <div className="w-2 h-2 bg-pink-500 rounded-sm print:bg-gray-800"></div>
                       </div>
                   </div>
                   {/* Heatmap Grid */}
                   <div className="flex flex-wrap gap-1 justify-center">
                       {heatmapDays.map((day, i) => (
                           <div 
                               key={i} 
                               className={`w-2 h-2 md:w-3 md:h-3 rounded-sm transition-all hover:scale-125 cursor-pointer ${
                                   day.level === 0 ? 'bg-neutral-200 dark:bg-neutral-800/50 print:bg-gray-100' : 
                                   day.level === 1 ? 'bg-pink-300 dark:bg-pink-900/40 print:bg-gray-300' : 
                                   day.level === 2 ? 'bg-pink-500/60 print:bg-gray-500' : 
                                   'bg-pink-500 shadow-[0_0_5px_#ec4899] print:bg-black print:shadow-none'
                               }`}
                               title={`Week ${i+1}: ${day.level * 3} Contributions`}
                           ></div>
                       ))}
                   </div>
               </div>

           </div>

           {/* RIGHT COLUMN: BADGES & LOGS (Span 4) */}
           <div className="lg:col-span-4 space-y-6">
               
               {/* HEXAGON BADGES */}
               <div className="bg-white/30 dark:bg-neutral-900/30 border border-neutral-200 dark:border-white/5 rounded-3xl p-6 shadow-sm print:border-black print:bg-white">
                   <div className="flex items-center gap-2 mb-6 text-neutral-900 dark:text-white font-bold text-sm uppercase tracking-wide print:text-black">
                       <Award size={16} className="text-yellow-500 print:text-black" /> {t.commendations[lang]}
                   </div>
                   
                   <div className="flex flex-wrap gap-3">
                       {user.badges && user.badges.map((badge) => (
                           <div key={badge.id} className="relative w-20 h-24 group cursor-pointer">
                               {/* Hexagon Shape CSS */}
                               <div className="absolute inset-0 bg-white dark:bg-neutral-900 group-hover:bg-neutral-100 dark:group-hover:bg-neutral-800 clip-path-hexagon transition-colors flex flex-col items-center justify-center border-y-2 border-transparent group-hover:border-pink-500/50 print:border-black print:bg-white">
                                   <div className="text-pink-500 mb-1 group-hover:scale-110 transition-transform print:text-black"><Award size={24} /></div>
                                   <span className="text-[8px] text-center text-neutral-500 dark:text-neutral-400 uppercase leading-tight px-1 print:text-black">{badge.name}</span>
                               </div>
                               
                               {/* Hover Border Hexagon */}
                               <div className="absolute inset-0 border-2 border-neutral-200 dark:border-white/5 clip-path-hexagon pointer-events-none print:border-black"></div>
                           </div>
                       ))}
                       {/* Locked Slots */}
                       {[1,2,3].map(i => (
                           <div key={i} className="relative w-20 h-24 opacity-30 grayscale print:opacity-50">
                               <div className="absolute inset-0 bg-neutral-200 dark:bg-black clip-path-hexagon flex items-center justify-center print:bg-white print:border print:border-black">
                                   <Shield size={16} className="text-neutral-500 dark:text-neutral-600 print:text-black" />
                               </div>
                               <div className="absolute inset-0 border border-neutral-300 dark:border-white/10 clip-path-hexagon print:border-black"></div>
                           </div>
                       ))}
                   </div>
               </div>

               {/* TERMINAL LOGS (Hidden in Print) */}
               <div className="bg-neutral-900 dark:bg-black border border-neutral-300 dark:border-white/10 rounded-xl p-4 font-mono text-xs h-[300px] overflow-hidden flex flex-col shadow-inner no-print">
                   <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                       <span className="text-neutral-400">TERMINAL_OUTPUT</span>
                       <div className="flex gap-1">
                           <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                           <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                           <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                       </div>
                   </div>
                   <div className="flex-1 overflow-y-auto space-y-1 scrollbar-hide opacity-80">
                       <div className="text-neutral-500">Initializing system logs...</div>
                       <div className="text-green-500/80">{'>'}  User authenticated (Level 4)</div>
                       <div className="text-neutral-400">{'>'}  Fetching latest module data... <span className="text-green-500">OK</span></div>
                       {user.recentActivity && user.recentActivity.map((log) => (
                           <div key={log.id} className="flex gap-2 hover:bg-white/5 p-0.5">
                               <span className="text-neutral-500">[{log.date}]</span>
                               <span className={log.type === 'success' ? 'text-blue-400' : log.type === 'warning' ? 'text-yellow-400' : 'text-neutral-300'}>
                                   {log.action}: {log.target}
                               </span>
                           </div>
                       ))}
                       <div className="animate-pulse text-pink-500">{'>'}  _</div>
                   </div>
               </div>

           </div>

       </div>
       
       <style>{`
           .clip-path-hexagon {
               clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
           }
           @keyframes scan {
               0% { top: 0%; opacity: 0; }
               10% { opacity: 1; }
               90% { opacity: 1; }
               100% { top: 100%; opacity: 0; }
           }
           .glitch-text {
               text-shadow: 2px 0 rgba(236,72,153,0.5), -2px 0 rgba(59,130,246,0.5);
           }
       `}</style>

       </>
       )}
    </div>
  );
};

const QuoteIcon = ({ className }: {className?: string}) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.896 14.321 15.925 14.927 15.086C15.533 14.248 16.331 13.518 17.321 12.894L18.824 12C18.232 11.832 17.65 11.748 17.078 11.748C16.336 11.748 15.65 11.977 15.019 12.436C14.388 12.895 13.914 13.518 13.595 14.305L11.397 13.363C11.968 11.859 12.923 10.605 14.263 9.601C15.602 8.597 17.098 8.094 18.75 8.094L19.256 8.163V11.233C20.526 10.428 21.492 9.544 22.152 8.582C22.812 7.62 23.142 6.547 23.142 5.362L23.142 3L25.993 3L25.993 5.362C25.993 7.332 25.378 9.172 24.148 10.881C22.918 12.591 21.168 13.931 18.898 14.902L18.353 15.112C17.513 15.42 16.96 15.939 16.692 16.669L16.692 21L14.017 21ZM5.017 21L5.017 18C5.017 16.896 5.321 15.925 5.927 15.086C6.533 14.248 7.331 13.518 8.321 12.894L9.824 12C9.232 11.832 8.65 11.748 8.078 11.748C7.336 11.748 6.65 11.977 6.019 12.436C5.388 12.895 4.914 13.518 4.595 14.305L2.397 13.363C2.968 11.859 3.923 10.605 5.263 9.601C6.602 8.597 8.098 8.094 9.75 8.094L10.256 8.163V11.233C11.526 10.428 12.492 9.544 13.152 8.582C13.812 7.62 14.142 6.547 14.142 5.362L14.142 3L16.993 3L16.993 5.362C16.993 7.332 16.378 9.172 15.148 10.881C13.918 12.591 12.168 13.931 9.898 14.902L9.353 15.112C8.513 15.42 7.96 15.939 7.692 16.669L7.692 21L5.017 21Z" transform="translate(-3 -3) scale(0.9)"/></svg>
);

const CrosshairIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2V6M12 18V22M2 12H6M18 12H22M12 12M5 5L7 7M19 5L17 7M5 19L7 17M19 19L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export default Profile;
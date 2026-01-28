import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import {
  MessageSquare, CheckCircle, Clock, Send, Radio, Activity,
  Wifi, Users, ChevronRight, HelpCircle, AlertTriangle,
  Satellite, Lock, Signal, RefreshCw, Paperclip, Minimize2,
  Maximize2, X, Loader2, AlertCircle
} from 'lucide-react';
import { databaseService } from '../services/databaseService';
import type { Database } from '../services/databaseService';

interface SupportProps {
    lang: Language;
}

interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved';
  priority: 'low' | 'normal' | 'high' | 'urgent';
  category: string;
  created_at: string;
  updated_at: string;
  user_id?: string;
}

const Support: React.FC<SupportProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'tickets' | 'faq'>('tickets');
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState('');
  const [topic, setTopic] = useState('Hardware');
  const [priority, setPriority] = useState<'low' | 'normal' | 'high' | 'urgent'>('normal');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isLoadingTickets, setIsLoadingTickets] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = TRANSLATIONS.support;
  
  // Real Database Data State
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    const loadTickets = async () => {
      try {
        setIsLoadingTickets(true);
        const data = await databaseService.getUserTickets();
        const formattedTickets: Ticket[] = data.map(t => ({
          id: t.id,
          title: t.title,
          description: t.description,
          status: t.status as 'open' | 'in_progress' | 'resolved',
          priority: t.priority as 'low' | 'normal' | 'high' | 'urgent',
          category: t.category || 'General',
          created_at: t.created_at,
          updated_at: t.updated_at,
          user_id: t.user_id
        }));
        setTickets(formattedTickets);
        setError(null);
      } catch (err) {
        console.error('Error loading tickets:', err);
        setError('Failed to load support tickets');
        setTickets([]);
      } finally {
        setIsLoadingTickets(false);
      }
    };

    loadTickets();
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSending(true);

    try {
        const ticketId = await databaseService.createTicket({
            title: topic,
            description: message,
            priority: priority,
            category: topic,
            status: 'open'
        });

        setMessage('');
        setPriority('normal');
        setTopic('Hardware');
        setFeedback("✓ Ticket submitted successfully!");
        
        // Reload tickets
        const updatedTickets = await databaseService.getUserTickets();
        const formattedTickets: Ticket[] = updatedTickets.map(t => ({
          id: t.id,
          title: t.title,
          description: t.description,
          status: t.status as 'open' | 'in_progress' | 'resolved',
          priority: t.priority as 'low' | 'normal' | 'high' | 'urgent',
          category: t.category || 'General',
          created_at: t.created_at,
          updated_at: t.updated_at,
          user_id: t.user_id
        }));
        setTickets(formattedTickets);
        setError(null);
        setFeedback("Transmission Successful. Ticket ID generated.");
        setTimeout(() => setFeedback(null), 3000);
    } catch (err) {
        setFeedback("Transmission Failed. Connection disrupted.");
    } finally {
        setIsSending(false);
    }
  };

  const [signalBars, setSignalBars] = useState<number[]>([]);
  useEffect(() => {
    const interval = setInterval(() => {
        setSignalBars(Array.from({length: 12}, () => Math.random() * 100));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 md:p-8 max-w-[1400px] mx-auto animate-in fade-in duration-500 space-y-6">

        {/* TOP TELEMETRY BAR */}
        <div className="bg-white/80 dark:bg-neutral-900/40 border border-neutral-200 dark:border-white/5 backdrop-blur-md rounded-2xl p-4 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-neutral-100 dark:bg-black border border-neutral-200 dark:border-white/10 rounded-xl flex items-center justify-center relative overflow-hidden group">
                    <Satellite className="text-pink-500 animate-pulse relative z-10" size={24} />
                    <div className="absolute inset-0 bg-pink-500/10 blur-xl group-hover:bg-pink-500/20 transition-all"></div>
                </div>
                <div>
                    <h1 className="text-neutral-900 dark:text-white font-bold text-lg tracking-tight flex items-center gap-2">
                        {t.header_title[lang]} <span className="text-[10px] bg-green-500/10 text-green-500 border border-green-500/20 px-1.5 py-0.5 rounded font-mono">SECURE</span>
                    </h1>
                    <div className="flex items-center gap-3 text-[10px] font-mono text-neutral-500 uppercase">
                        <span className="flex items-center gap-1"><Wifi size={10}/> 12ms Latency</span>
                        <span className="flex items-center gap-1"><Lock size={10}/> AES-256</span>
                        <span className="flex items-center gap-1"><Activity size={10}/> Channel Stable</span>
                    </div>
                </div>
            </div>

            {/* Signal Visualizer */}
            <div className="flex items-center gap-1 h-8 opacity-50">
                {signalBars.map((h, i) => (
                    <div key={i} className="w-1 bg-pink-500/50 rounded-full transition-all duration-100" style={{ height: `${h}%` }}></div>
                ))}
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-200px)] min-h-[600px]">

            {/* LEFT: TRANSMISSION CONSOLE */}
            <div className="lg:col-span-5 flex flex-col h-full">
                <div className="flex-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-3xl p-1 relative overflow-hidden flex flex-col shadow-sm">
                    {/* Decor */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-[50px] pointer-events-none"></div>

                    {/* Console Header */}
                    <div className="bg-neutral-100 dark:bg-black/50 p-4 rounded-t-[20px] flex justify-between items-center border-b border-neutral-200 dark:border-white/5">
                        <div className="flex items-center gap-2 text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">
                            <Radio size={14} className="text-pink-500" /> {t.new_trans[lang]}
                        </div>
                        <div className="flex gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-red-500/20"></div>
                            <div className="w-2 h-2 rounded-full bg-yellow-500/20"></div>
                            <div className="w-2 h-2 rounded-full bg-green-500/20"></div>
                        </div>
                    </div>

                    {/* Form Area */}
                    <div className="flex-1 p-6 flex flex-col gap-6 overflow-y-auto">
                        
                        {/* Topic Selector */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest pl-1">Frequency / Topic</label>
                            <div className="grid grid-cols-2 gap-2">
                                {['Hardware', 'Code', 'Rules', 'SOS'].map((t) => (
                                    <button 
                                        key={t}
                                        onClick={() => setTopic(t)}
                                        className={`py-3 px-4 rounded-xl border text-xs font-bold uppercase transition-all flex items-center justify-between group ${
                                            topic === t 
                                            ? 'bg-neutral-900 dark:bg-white text-white dark:text-black border-transparent' 
                                            : 'bg-neutral-50 dark:bg-black border-neutral-200 dark:border-white/10 text-neutral-500 hover:border-neutral-300 dark:hover:border-white/30 hover:text-neutral-900 dark:hover:text-white'
                                        }`}
                                    >
                                        {t}
                                        {topic === t && <div className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-pulse"></div>}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Priority Slider */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest pl-1">Priority Level</label>
                            <div className="bg-neutral-100 dark:bg-black border border-neutral-200 dark:border-white/10 p-1 rounded-xl flex">
                                {['Low', 'Normal', 'High'].map((p) => (
                                    <button 
                                        key={p}
                                        onClick={() => setPriority(p)}
                                        className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                                            priority === p
                                            ? p === 'High' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-white dark:bg-neutral-800 text-black dark:text-white shadow-sm'
                                            : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-300'
                                        }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Message Input */}
                        <div className="flex-1 space-y-2 flex flex-col">
                            <div className="flex justify-between items-end pl-1 pr-1">
                                <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">{t.payload[lang]}</label>
                                <span className={`text-[10px] font-mono ${message.length > 500 ? 'text-red-500' : 'text-neutral-500'}`}>
                                    {message.length} / 1024 B
                                </span>
                            </div>
                            <div className="flex-1 relative group">
                                <div className="absolute inset-0 bg-pink-500/5 rounded-xl blur-sm opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none"></div>
                                <textarea 
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="w-full h-full bg-neutral-50 dark:bg-black/50 border border-neutral-200 dark:border-white/10 rounded-xl p-4 text-sm font-mono text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-700 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 resize-none transition-all"
                                    placeholder="> Enter system diagnostics or query..."
                                />
                                {/* Attachment Button */}
                                <button className="absolute bottom-3 right-3 p-2 bg-neutral-200 dark:bg-neutral-800 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-all" title="Attach Logs">
                                    <Paperclip size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Feedback Message */}
                        {feedback && (
                            <div className="text-[10px] font-mono text-green-600 dark:text-green-500 bg-green-500/10 p-2 rounded border border-green-500/20 text-center animate-pulse">
                                {'>'}  {feedback}
                            </div>
                        )}

                        {/* Send Button */}
                        <button 
                            onClick={handleSend}
                            disabled={isSending}
                            className="relative w-full h-14 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-xl font-bold uppercase tracking-widest overflow-hidden group hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-70 disabled:pointer-events-none shadow-lg"
                        >
                            {isSending ? (
                                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-neutral-800 dark:bg-neutral-200">
                                    <RefreshCw size={16} className="animate-spin" />
                                    <span>Encrypting...</span>
                                </div>
                            ) : (
                                <div className="flex items-center justify-center gap-2">
                                    <span>{t.send[lang]}</span>
                                    <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </div>
                            )}
                        </button>

                    </div>
                </div>
            </div>

            {/* RIGHT: DATA LOGS */}
            <div className="lg:col-span-7 flex flex-col h-full space-y-4">
                
                {/* Filters */}
                <div className="flex bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl p-1 w-fit">
                    <button 
                        onClick={() => setActiveTab('tickets')}
                        className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                            activeTab === 'tickets' ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-sm' : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                        }`}
                    >
                        {t.active_logs[lang]}
                    </button>
                    <button 
                        onClick={() => setActiveTab('faq')}
                        className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                            activeTab === 'faq' ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-sm' : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                        }`}
                    >
                        {t.archive[lang]}
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-white/50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-white/5 rounded-3xl p-6 overflow-y-auto custom-scrollbar">
                    {activeTab === 'tickets' ? (
                        <div className="space-y-4">
                            {isLoadingTickets ? (
                                <div className="flex flex-col items-center justify-center h-full">
                                    <Loader2 size={32} className="animate-spin text-pink-500 mb-4" />
                                    <p className="text-neutral-500 dark:text-neutral-400 text-sm">Loading tickets...</p>
                                </div>
                            ) : error ? (
                                <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/50 rounded-2xl p-4">
                                    <div className="flex items-start gap-3">
                                        <AlertCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
                                        <div>
                                            <h3 className="font-bold text-red-900 dark:text-red-100 text-sm">{error}</h3>
                                        </div>
                                    </div>
                                </div>
                            ) : tickets.length === 0 ? (
                                <div className="text-center py-12 opacity-50">
                                    <MessageSquare size={32} className="mx-auto mb-2 text-neutral-400" />
                                    <div className="text-sm font-mono text-neutral-500">NO_ACTIVE_TRANSMISSIONS</div>
                                </div>
                            ) : (
                                tickets.map((ticket, idx) => (
                                    <div key={ticket.id || idx} className="group relative bg-white dark:bg-black border border-neutral-200 dark:border-white/10 rounded-2xl p-5 hover:border-pink-500/30 transition-all cursor-pointer overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300 shadow-sm">
                                        {/* Status Line */}
                                        <div className={`absolute left-0 top-0 bottom-0 w-1 ${ticket.status === 'resolved' ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                                        
                                        <div className="flex justify-between items-start mb-2 pl-3">
                                            <div className="flex items-center gap-2">
                                                <span className="font-mono text-[10px] text-neutral-500 bg-neutral-100 dark:bg-white/5 px-2 py-0.5 rounded">
                                                    LOG_{ticket.id.slice(0,6).toUpperCase()}
                                                </span>
                                                <span className="text-[10px] text-neutral-600 font-mono">{new Date(ticket.created_at).toLocaleDateString()}</span>
                                            </div>
                                            <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase ${ticket.status === 'resolved' ? 'text-green-500' : 'text-amber-500'}`}>
                                                {ticket.status === 'resolved' ? <CheckCircle size={12}/> : <Activity size={12}/>}
                                                {ticket.status}
                                            </div>
                                        </div>

                                        <h3 className="text-neutral-900 dark:text-white font-bold text-base pl-3 group-hover:text-pink-500 transition-colors">
                                            {ticket.title}
                                        </h3>
                                        
                                        <div className="mt-4 pl-3 flex items-center justify-between">
                                            <div className="flex -space-x-2">
                                                {[1,2].map(i => (
                                                    <div key={i} className="w-6 h-6 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-white dark:border-black flex items-center justify-center text-[8px] text-neutral-500 dark:text-neutral-400">
                                                        U{i}
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="text-[10px] font-mono text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors flex items-center gap-1">
                                                View Thread <ChevronRight size={10} />
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                            
                            {/* Listening animation */}
                            <div className="border border-dashed border-neutral-300 dark:border-white/10 rounded-2xl p-4 flex items-center justify-center gap-3 opacity-50 mt-8">
                                <span className="relative flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neutral-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-neutral-500"></span>
                                </span>
                                <span className="text-xs font-mono text-neutral-500 uppercase">Listening for new packets...</span>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[1,2,3,4].map((i) => (
                                <div key={i} className="bg-white dark:bg-black border border-neutral-200 dark:border-white/10 p-5 rounded-2xl hover:border-neutral-300 dark:hover:border-white/20 transition-all group shadow-sm">
                                    <div className="mb-3 p-2 bg-neutral-100 dark:bg-neutral-900 rounded-lg w-fit text-pink-500 group-hover:text-white group-hover:bg-pink-500 transition-colors">
                                        <HelpCircle size={18} />
                                    </div>
                                    <h4 className="text-neutral-900 dark:text-white font-bold text-sm mb-2">How do I calibrate the IMU?</h4>
                                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                                        The IMU calibration process is automatic on the Control Hub boot. Ensure the robot is flat on the ground when turning it on.
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>

        </div>
    </div>
  );
};

export default Support;
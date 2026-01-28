import React, { useEffect, useState } from 'react';
import { FileCode, FileText, Download, Search, Box, Terminal, Star, Database, ChevronRight, Hash, Cpu, FolderGit2, AlertCircle, Loader2 } from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { databaseService } from '../services/databaseService';
import type { Resource } from '../services/databaseService';

interface ResourcesProps {
    lang: Language;
}

interface UIResource {
  id: string;
  title: string;
  category: string;
  description: string;
  type: string;
  size: string;
  version: string;
  author: string;
  downloads: string;
  pinned?: boolean;
}

const Resources: React.FC<ResourcesProps> = ({ lang }) => {
  const [resources, setResources] = useState<UIResource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const t = TRANSLATIONS.resources;

  useEffect(() => {
    const loadResources = async () => {
      try {
        setIsLoading(true);
        const data = await databaseService.getResources();
        
        // Transform database resources to UI format
        const formattedResources: UIResource[] = data.map(r => ({
          id: r.id,
          title: r.title,
          category: r.category || 'Docs',
          description: r.description || '',
          type: r.resource_type || 'FILE',
          size: r.file_size || 'N/A',
          version: r.version || 'v1.0',
          author: r.created_by || 'USTEM',
          downloads: '0',
          pinned: r.is_featured || false,
        }));
        
        setResources(formattedResources);
        setError(null);
      } catch (err) {
        console.error('Error loading resources:', err);
        setError('Failed to load resources');
        setResources([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadResources();
  }, []);

  const categories = ['All', ...new Set(resources.map(r => r.category))];

  const filteredResources = resources.filter(r => {
    const matchesFilter = filter === 'All' || r.category === filter || (filter === 'Critical' && r.pinned);
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const pinnedResources = resources.filter(r => r.pinned);
  const listResources = filteredResources.filter(r => !r.pinned || filter === 'Critical');

  const getIcon = (category: string, type: string) => {
    if (category === 'Critical') return <AlertCircle size={24} className="text-pink-500" />;
    if (category === '3D Models') return <Box size={24} className="text-blue-400" />;
    if (category === 'Code') return <Terminal size={24} className="text-green-400" />;
    if (type === 'PDF') return <FileText size={24} className="text-red-400" />;
    return <FolderGit2 size={24} className="text-neutral-400" />;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
        case 'JAVA': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
        case 'PDF': return 'text-red-500 bg-red-500/10 border-red-500/20';
        case 'STL': case 'STEP': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
        default: return 'text-neutral-500 bg-neutral-200 dark:bg-neutral-800 border-neutral-300 dark:border-neutral-700';
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
       
       {/* HEADER */}
       <div className="flex flex-col md:flex-row justify-between items-end border-b border-neutral-200 dark:border-white/10 pb-6 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2 text-pink-500 font-mono text-xs uppercase tracking-widest">
                <Database size={14} />
                <span>Knowledge Base // Read-Only</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-medium text-neutral-900 dark:text-white tracking-tight">{t.header_title[lang]}</h1>
            <p className="text-neutral-500 dark:text-neutral-400 max-w-xl text-sm mt-2 leading-relaxed">
                {t.header_desc[lang]}
            </p>
          </div>
          <button className="flex items-center gap-2 bg-neutral-900 dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-transform shadow-lg">
             <Star size={16} className="fill-current" /> {t.contribute[lang]}
          </button>
       </div>

       {/* PINNED / CRITICAL SECTION */}
       {filter === 'All' && (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {pinnedResources.map(res => (
                 <div key={res.id} className="relative bg-pink-500/5 dark:bg-pink-900/10 border border-pink-500/20 dark:border-pink-500/30 p-6 rounded-2xl flex items-start gap-5 hover:bg-pink-500/10 dark:hover:bg-pink-900/20 transition-colors group cursor-pointer overflow-hidden">
                     {/* Background Strip */}
                     <div className="absolute top-0 left-0 w-1 h-full bg-pink-500"></div>
                     <div className="shrink-0 p-3 bg-pink-500/10 rounded-xl text-pink-500 group-hover:scale-110 transition-transform">
                         <AlertCircle size={24} />
                     </div>
                     <div className="flex-1">
                         <div className="flex justify-between items-start">
                             <h3 className="text-neutral-900 dark:text-white font-bold text-lg leading-tight group-hover:underline decoration-pink-500 underline-offset-4">{res.title}</h3>
                             <span className="text-[10px] font-mono text-pink-500 bg-pink-500/10 px-2 py-1 rounded border border-pink-500/20 uppercase">Critical</span>
                         </div>
                         <p className="text-neutral-600 dark:text-neutral-400 text-sm mt-2 mb-4 line-clamp-2">{res.description}</p>
                         <div className="flex items-center gap-4 text-xs font-mono text-neutral-500">
                             <span>VER: {res.version}</span>
                             <span>SIZE: {res.size}</span>
                         </div>
                     </div>
                 </div>
             ))}
         </div>
       )}

       {/* SEARCH & FILTERS TOOLBAR */}
       <div className="sticky top-0 z-20 bg-gray-50/80 dark:bg-black/80 backdrop-blur-xl py-4 -mx-4 px-4 border-b border-neutral-200 dark:border-white/5 space-y-4">
           <div className="flex flex-col md:flex-row gap-4">
               {/* Search Input */}
               <div className="relative flex-1 group">
                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                       <Search size={18} className="text-neutral-400 group-focus-within:text-pink-500 transition-colors" />
                   </div>
                   <input 
                       type="text"
                       placeholder={t.search_placeholder[lang]}
                       className="block w-full pl-11 pr-4 py-3.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:ring-1 focus:ring-pink-500 focus:border-pink-500 transition-all text-sm font-mono"
                       value={search}
                       onChange={(e) => setSearch(e.target.value)}
                   />
                   <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                       <span className="text-[10px] text-neutral-400 border border-neutral-200 dark:border-white/10 px-1.5 py-0.5 rounded">CTRL+K</span>
                   </div>
               </div>
               
               {/* Categories */}
               <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
                  {categories.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-5 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all border ${
                            filter === cat 
                            ? 'bg-neutral-900 dark:bg-neutral-800 text-white border-neutral-700 dark:border-white/20 shadow-sm' 
                            : 'bg-white dark:bg-transparent border-neutral-200 dark:border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900'
                        }`}
                      >
                          {cat}
                      </button>
                  ))}
               </div>
           </div>
       </div>

       {/* LOADING STATE */}
       {isLoading && (
           <div className="flex flex-col items-center justify-center py-20">
               <Loader2 size={40} className="animate-spin text-pink-500 mb-4" />
               <p className="text-neutral-500 dark:text-neutral-400">{t.loading || 'Loading resources...'}</p>
           </div>
       )}

       {/* ERROR STATE */}
       {error && (
           <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/50 rounded-2xl p-6">
               <div className="flex items-start gap-3">
                   <AlertCircle size={20} className="text-red-500 shrink-0 mt-0.5" />
                   <div>
                       <h3 className="font-bold text-red-900 dark:text-red-100">Failed to load resources</h3>
                       <p className="text-red-700 dark:text-red-200 text-sm mt-1">{error}</p>
                   </div>
               </div>
           </div>
       )}

       {/* MAIN ASSET GRID */}
       {!isLoading && !error && (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
               {listResources.map(resource => (
               <div key={resource.id} className="group bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/5 rounded-2xl p-5 hover:border-pink-500/30 transition-all duration-300 flex flex-col h-full relative overflow-hidden shadow-sm">
                   
                   {/* Hover Gradient */}
                   <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                   
                   <div className="relative z-10 flex items-start justify-between mb-4">
                       <div className="w-12 h-12 rounded-xl bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-white/10 flex items-center justify-center text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:border-neutral-300 dark:group-hover:border-white/20 transition-all">
                           {getIcon(resource.category, resource.type)}
                       </div>
                       <div className={`px-2 py-1 rounded text-[10px] font-bold font-mono border ${getTypeColor(resource.type)}`}>
                           {resource.type}
                       </div>
                   </div>

                   <div className="relative z-10 flex-1">
                       <h3 className="text-neutral-900 dark:text-white font-bold text-lg mb-2 leading-tight group-hover:text-pink-500 transition-colors">{resource.title}</h3>
                       <p className="text-neutral-500 text-xs leading-relaxed mb-6 line-clamp-3">
                           {resource.description}
                       </p>
                   </div>

                   <div className="relative z-10 pt-4 border-t border-neutral-200 dark:border-white/5 flex items-center justify-between">
                       <div className="flex flex-col">
                           <span className="text-[10px] text-neutral-400 font-mono uppercase">Size: {resource.size}</span>
                           <span className="text-[10px] text-neutral-500 font-mono">{resource.downloads} downloads</span>
                       </div>
                       <button className="p-2 rounded-lg bg-neutral-100 dark:bg-white/5 hover:bg-neutral-900 dark:hover:bg-white text-neutral-500 hover:text-white dark:hover:text-black transition-all">
                           <Download size={18} />
                       </button>
                   </div>
               </div>
           ))}
       </div>
       )}

       {!isLoading && !error && listResources.length === 0 && (
           <div className="text-center py-20 border border-dashed border-neutral-300 dark:border-white/10 rounded-3xl bg-neutral-50 dark:bg-neutral-900/30">
               <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neutral-200 dark:bg-neutral-800 mb-4">
                   <Search size={24} className="text-neutral-500" />
               </div>
               <h3 className="text-neutral-900 dark:text-white font-bold mb-2">{t.no_assets[lang]}</h3>
               <p className="text-neutral-500 text-sm">Try adjusting your search terms or filters.</p>
           </div>
       )}

    </div>
  );
};

export default Resources;
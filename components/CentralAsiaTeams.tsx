import React, { useState, useMemo } from 'react';
import { Search, X, ChevronDown, Award, Target } from 'lucide-react';
import { Language } from '../types';

interface CentralAsiaTeamsProps {
  lang: Language;
  theme?: 'light' | 'dark';
  isOpen: boolean;
  onClose: () => void;
}

interface Team {
  name: string;
  source: string;
  sourceType: 'regional' | 'qualifier' | 'special';
}

const TEAMS: Team[] = [
  { name: 'Jeltoqsun', source: 'Digital Bridge', sourceType: 'special' },
  { name: 'Red Lotus', source: 'Digital Bridge', sourceType: 'special' },
  { name: 'Technomads', source: 'Burabay Regional', sourceType: 'regional' },
  { name: 'Fizmat Robotics', source: 'Burabay Regional', sourceType: 'regional' },
  { name: 'Foxslide', source: 'Burabay Regional', sourceType: 'regional' },
  { name: 'Bilorda', source: 'Burabay Regional', sourceType: 'regional' },
  { name: 'North Star', source: 'Astana Regional', sourceType: 'regional' },
  { name: 'Xcellence', source: 'Astana Regional', sourceType: 'regional' },
  { name: 'QazaqStyle jr.', source: 'Astana Regional', sourceType: 'regional' },
  { name: 'Future Vortex', source: 'Astana Regional', sourceType: 'regional' },
  { name: 'KAP', source: 'Almaty Regional', sourceType: 'regional' },
  { name: 'Sana', source: 'Almaty Regional', sourceType: 'regional' },
  { name: 'Tuganjer', source: 'Almaty Regional', sourceType: 'regional' },
  { name: 'Panheya', source: 'Almaty Regional', sourceType: 'regional' },
  { name: 'MLP', source: 'Abay Regionals', sourceType: 'regional' },
  { name: 'Phobos', source: 'Abay Regionals', sourceType: 'regional' },
  { name: 'Y-Tech', source: 'Abay Regionals', sourceType: 'regional' },
  { name: 'InfernoX', source: 'Abay Regionals', sourceType: 'regional' },
  { name: 'UlyDala', source: 'Mangystau Regionals', sourceType: 'regional' },
  { name: 'Uran92', source: 'Mangystau Regionals', sourceType: 'regional' },
  { name: 'AKITA', source: 'Mangystau Regionals', sourceType: 'regional' },
  { name: 'Spark team', source: 'Mangystau Regionals', sourceType: 'regional' },
  { name: 'OYU', source: 'Bishkek Regionals', sourceType: 'regional' },
  { name: 'ThunderBolts', source: 'Bishkek Regionals', sourceType: 'regional' },
  { name: 'IRYS', source: 'Bishkek Regionals', sourceType: 'regional' },
  { name: 'SunRise', source: 'Bishkek Regionals', sourceType: 'regional' },
  { name: 'QUANT', source: 'Saryarqa Regionals', sourceType: 'regional' },
  { name: 'Nomadic Dragons', source: 'Saryarqa Regionals', sourceType: 'regional' },
  { name: 'BILievers', source: 'Atyrau Regional', sourceType: 'regional' },
  { name: 'IGNIS', source: 'Atyrau Regional', sourceType: 'regional' },
  { name: 'WiNIS', source: 'Shymkent Regional', sourceType: 'regional' },
  { name: 'Форсаж', source: 'Shymkent Regional', sourceType: 'regional' },
  { name: 'RoboSoul', source: 'Abay Regional', sourceType: 'regional' },
  { name: 'AIMA.JR', source: 'Abay Regional', sourceType: 'regional' },
  { name: 'JTL-24', source: 'Jetisu Regional', sourceType: 'regional' },
  { name: 'IT JET', source: 'Jetisu Regional', sourceType: 'regional' },
  { name: 'RoboArch', source: 'Mangystau Regional', sourceType: 'regional' },
  { name: 'S7 Robotics', source: 'Mangystau Regional', sourceType: 'regional' },
  { name: 'Tolebi Daryn', source: 'Turkistan Regional', sourceType: 'regional' },
  { name: 'KazMax', source: 'Turkistan Regional', sourceType: 'regional' },
  { name: 'RSSaran', source: 'Saryarqa Regional', sourceType: 'regional' },
  { name: 'X-Force', source: 'Saryarqa Regional', sourceType: 'regional' },
  { name: 'SPECTRAL', source: 'Saryarqa Regional', sourceType: 'regional' },
  { name: 'Tidal Tumble', source: 'Jaiyq Regional', sourceType: 'regional' },
  { name: 'Qazynar', source: 'Jaiyq Regional', sourceType: 'regional' },
  { name: 'BIL A FORCE', source: 'Kokshetau Regional', sourceType: 'regional' },
  { name: 'Flash-force', source: 'Kokshetau Regional', sourceType: 'regional' },
  { name: 'Seanomads', source: 'Bishkek Regional', sourceType: 'regional' },
  { name: 'AqBIL_Innovators', source: 'Bishkek Regional', sourceType: 'regional' },
  { name: 'Phantom', source: 'Ontustik Qualifier', sourceType: 'qualifier' },
  { name: 'Overtime', source: 'Ontustik Qualifier', sourceType: 'qualifier' },
  { name: 'Point', source: 'Ontustik Qualifier', sourceType: 'qualifier' },
  { name: 'Strike', source: 'Ontustik Qualifier', sourceType: 'qualifier' },
  { name: 'AltynGear', source: 'Ontustik Qualifier', sourceType: 'qualifier' },
  { name: 'F15', source: 'Ontustik Qualifier', sourceType: 'qualifier' },
  { name: '140RPM', source: 'Ontustik Qualifier', sourceType: 'qualifier' },
  { name: 'JuzzTogyz', source: 'Ontustik Qualifier', sourceType: 'qualifier' },
  { name: 'Bolt.m3', source: 'Daryn Qualifier', sourceType: 'qualifier' },
  { name: 'Neura', source: 'Daryn Qualifier', sourceType: 'qualifier' },
  { name: 'Tuganjer', source: 'Daryn Qualifier', sourceType: 'qualifier' },
  { name: 'Sirius', source: 'Daryn Qualifier', sourceType: 'qualifier' },
  { name: 'Sipinine', source: 'Daryn Qualifier', sourceType: 'qualifier' },
  { name: 'unionTUR', source: 'Daryn Qualifier', sourceType: 'qualifier' },
  { name: 'NERV', source: 'Daryn Qualifier', sourceType: 'qualifier' },
  { name: 'Celestial', source: 'Daryn Qualifier', sourceType: 'qualifier' },
  { name: 'Water7', source: 'Daryn Qualifier', sourceType: 'qualifier' },
  { name: 'Antares', source: 'Daryn Qualifier', sourceType: 'qualifier' },
];

const CentralAsiaTeams: React.FC<CentralAsiaTeamsProps> = ({ 
  lang, 
  theme = 'dark', 
  isOpen, 
  onClose 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'source'>('source');

  const sourceTypes = useMemo(() => {
    const types = new Set(TEAMS.map(t => t.source));
    return Array.from(types).sort();
  }, []);

  const filteredTeams = useMemo(() => {
    let result = TEAMS.filter(team => {
      const matchesSearch = team.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSource = !selectedSource || team.source === selectedSource;
      return matchesSearch && matchesSource;
    });

    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      result.sort((a, b) => a.source.localeCompare(b.source) || a.name.localeCompare(b.name));
    }

    return result;
  }, [searchQuery, selectedSource, sortBy]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center">
      <div className={`rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden flex flex-col ${
        theme === 'light' ? 'bg-white' : 'bg-neutral-900'
      }`}>
        {/* Header */}
        <div className={`border-b p-6 ${
          theme === 'light' ? 'border-neutral-200' : 'border-neutral-800'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-3xl font-bold ${
              theme === 'light' ? 'text-neutral-900' : 'text-white'
            }`}>
              🏆 FTC Central Asia Championship 2026
            </h2>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition ${
                theme === 'light'
                  ? 'bg-neutral-100 hover:bg-neutral-200'
                  : 'bg-neutral-800 hover:bg-neutral-700'
              }`}
            >
              <X size={24} />
            </button>
          </div>

          <p className={`text-sm mb-4 ${
            theme === 'light' ? 'text-neutral-600' : 'text-neutral-400'
          }`}>
            {lang === 'ru' 
              ? `Всего ${TEAMS.length} команд прошли отбор на Чемпионат Центральной Азии`
              : lang === 'kz'
              ? `Барлығы ${TEAMS.length} команда Орталық Азия Чемпионатына өттілік`
              : `Total ${TEAMS.length} teams qualified for the Central Asia Championship`
            }
          </p>

          {/* Search and Filters */}
          <div className="space-y-3">
            {/* Search */}
            <div className="relative">
              <Search className={`absolute left-3 top-3 ${
                theme === 'light' ? 'text-neutral-400' : 'text-neutral-500'
              }`} size={20} />
              <input
                type="text"
                placeholder={lang === 'ru' ? 'Поиск команды...' : lang === 'kz' ? 'Команданы іздеу...' : 'Search teams...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 rounded-lg border transition-colors ${
                  theme === 'light'
                    ? 'bg-neutral-50 border-neutral-200 text-neutral-900 placeholder-neutral-500 focus:border-pink-500'
                    : 'bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500 focus:border-pink-500'
                } focus:outline-none`}
              />
            </div>

            {/* Filters Row */}
            <div className="flex gap-3 flex-wrap">
              {/* Qualification Source Filter */}
              <div className="flex-1 min-w-[220px]">
                <select
                  value={selectedSource || ''}
                  onChange={(e) => setSelectedSource(e.target.value || null)}
                  className={`w-full px-3 py-2 rounded-lg border transition-colors ${
                    theme === 'light'
                      ? 'bg-neutral-50 border-neutral-200 text-neutral-900'
                      : 'bg-neutral-800 border-neutral-700 text-white'
                  } focus:outline-none`}
                >
                  <option value="">
                    {lang === 'ru' ? 'Все источники' : lang === 'kz' ? 'Барлық көздер' : 'All Sources'}
                  </option>
                  {sourceTypes.map(source => {
                    const count = TEAMS.filter(t => t.source === source).length;
                    return (
                      <option key={source} value={source}>
                        {source} ({count})
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Sort Filter */}
              <div className="flex-1 min-w-[150px]">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'name' | 'source')}
                  className={`w-full px-3 py-2 rounded-lg border transition-colors ${
                    theme === 'light'
                      ? 'bg-neutral-50 border-neutral-200 text-neutral-900'
                      : 'bg-neutral-800 border-neutral-700 text-white'
                  } focus:outline-none`}
                >
                  <option value="source">
                    {lang === 'ru' ? 'По источнику' : lang === 'kz' ? 'Көзі бойынша' : 'By Source'}
                  </option>
                  <option value="name">
                    {lang === 'ru' ? 'По имени' : lang === 'kz' ? 'Аты бойынша' : 'By Name'}
                  </option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Teams List */}
        <div className={`flex-1 overflow-y-auto p-6 space-y-3 ${
          theme === 'light' ? 'bg-neutral-50' : 'bg-neutral-950'
        }`}>
          {filteredTeams.length === 0 ? (
            <div className={`text-center py-12 ${
              theme === 'light' ? 'text-neutral-500' : 'text-neutral-400'
            }`}>
              <p className="text-lg font-semibold">
                {lang === 'ru' ? 'Команды не найдены' : lang === 'kz' ? 'Командалар табылмады' : 'No teams found'}
              </p>
              <p className="text-sm mt-2">
                {lang === 'ru' ? 'Попробуйте изменить критерии поиска' : lang === 'kz' ? 'Іздеу критерийлерін өзгертіп көріңіз' : 'Try adjusting your search criteria'}
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                {filteredTeams.map((team, idx) => {
                  const getSourceColor = () => {
                    if (team.sourceType === 'special') {
                      return theme === 'light'
                        ? 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-300'
                        : 'bg-gradient-to-r from-purple-950/40 to-pink-950/40 border-purple-700/50';
                    } else if (team.sourceType === 'qualifier') {
                      return theme === 'light'
                        ? 'bg-gradient-to-r from-orange-50 to-red-50 border-orange-300'
                        : 'bg-gradient-to-r from-orange-950/40 to-red-950/40 border-orange-700/50';
                    } else {
                      return theme === 'light'
                        ? 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-300'
                        : 'bg-gradient-to-r from-blue-950/40 to-cyan-950/40 border-blue-700/50';
                    }
                  };

                  const getBadgeColor = () => {
                    if (team.sourceType === 'special') {
                      return theme === 'light'
                        ? 'bg-purple-200 text-purple-800'
                        : 'bg-purple-900/60 text-purple-200';
                    } else if (team.sourceType === 'qualifier') {
                      return theme === 'light'
                        ? 'bg-orange-200 text-orange-800'
                        : 'bg-orange-900/60 text-orange-200';
                    } else {
                      return theme === 'light'
                        ? 'bg-blue-200 text-blue-800'
                        : 'bg-blue-900/60 text-blue-200';
                    }
                  };

                  const getIcon = () => {
                    if (team.sourceType === 'special') return '⭐';
                    if (team.sourceType === 'qualifier') return '🎯';
                    return '🏆';
                  };

                  return (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg border-2 transition-all hover:scale-102 hover:shadow-md ${getSourceColor()}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 flex-1">
                          <span className="text-2xl">{getIcon()}</span>
                          <div className="flex-1 min-w-0">
                            <h3 className={`font-bold text-base truncate ${
                              theme === 'light' ? 'text-neutral-900' : 'text-white'
                            }`}>
                              {team.name}
                            </h3>
                            <p className={`text-xs mt-0.5 ${
                              theme === 'light' ? 'text-neutral-600' : 'text-neutral-300'
                            }`}>
                              {team.source}
                            </p>
                          </div>
                        </div>
                        <span className={`text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap ${getBadgeColor()}`}>
                          {team.sourceType === 'special' ? (lang === 'ru' ? 'Спецпредложение' : lang === 'kz' ? 'Арнайы' : 'Special') :
                           team.sourceType === 'qualifier' ? (lang === 'ru' ? 'Квалификатор' : lang === 'kz' ? 'Квалификатор' : 'Qualifier') :
                           (lang === 'ru' ? 'Региональный' : lang === 'kz' ? 'Аймақтық' : 'Regional')}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Results Count */}
              <div className={`text-sm mt-6 p-4 rounded-lg text-center font-semibold ${
                theme === 'light'
                  ? 'bg-blue-50 text-blue-900 border border-blue-200'
                  : 'bg-blue-900/20 text-blue-200 border border-blue-800'
              }`}>
                {lang === 'ru'
                  ? `Показано ${filteredTeams.length} из ${TEAMS.length} команд`
                  : lang === 'kz'
                  ? `${TEAMS.length}-ден ${filteredTeams.length} команда көрсетілді`
                  : `Showing ${filteredTeams.length} of ${TEAMS.length} teams`
                }
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CentralAsiaTeams;

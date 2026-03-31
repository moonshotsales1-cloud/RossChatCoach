import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import useScenarios from '../hooks/useScenarios';
import useAuth from '../hooks/useAuth';
import { createSession } from '../services/session.service';
import DifficultyBadge from '../components/common/DifficultyBadge';
import LoadingSpinner from '../components/common/LoadingSpinner';

const ICON_COLORS = {
  primary: { bg: 'from-primary/20 to-primary-container/20', border: 'border-primary/20', text: 'text-primary', hover: 'group-hover:text-primary' },
  tertiary: { bg: 'from-tertiary/20 to-tertiary-container/20', border: 'border-tertiary/20', text: 'text-tertiary', hover: 'group-hover:text-tertiary' },
  secondary: { bg: 'from-secondary/20 to-secondary-container/20', border: 'border-secondary/20', text: 'text-secondary', hover: 'group-hover:text-secondary' },
  'primary-container': { bg: 'from-primary-container/20 to-cyan-600/20', border: 'border-primary-container/20', text: 'text-primary-container', hover: 'group-hover:text-primary-container' },
};

export default function ScenarioSelectionPage() {
  const { scenarios, loading } = useScenarios();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [startingId, setStartingId] = useState(null);

  const stageFilter = searchParams.get('stage');

  const filtered = scenarios.filter(s => {
    if (search && !s.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (stageFilter && s.stage !== stageFilter) return false;
    return true;
  });

  async function handleStart(scenario) {
    setStartingId(scenario.id);
    try {
      const { data } = await createSession(user?.id, scenario.id);
      navigate(`/roleplay/${data.id}`, { state: { scenario } });
    } catch (err) {
      console.error('Failed to create session:', err);
    }
    setStartingId(null);
  }

  if (loading) return <LoadingSpinner text="Loading scenarios..." />;

  return (
    <>
      {/* Header */}
      <header className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="font-label text-tertiary tracking-[0.2em] text-[10px] font-bold uppercase mb-2 block">Training Module</span>
            <h1 className="text-5xl md:text-6xl font-headline font-bold tracking-tighter text-on-surface">Scenario Selection</h1>
            <p className="text-on-surface-variant mt-4 max-w-xl text-lg">Choose a high-stakes simulation to sharpen your negotiation skills with the Ethereal Mentor.</p>
          </div>
          {/* Search & Filters */}
          <div className="flex flex-col gap-4 w-full md:w-auto">
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-outline text-sm">search</span>
              </div>
              <input
                className="w-full md:w-72 bg-surface-container-lowest/20 backdrop-blur-md border border-outline-variant/20 rounded-xl py-3 pl-12 pr-4 text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all shadow-inner"
                placeholder="Search scenarios..."
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {['Difficulty', 'Industry', 'Status'].map(f => (
                <button key={f} className="flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-full border border-outline-variant/20 text-xs font-bold whitespace-nowrap hover:bg-surface-bright transition-colors">
                  <span>{f}</span>
                  <span className="material-symbols-outlined text-xs">expand_more</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Scenario Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map(scenario => {
          const colorConfig = ICON_COLORS[scenario.icon_color] || ICON_COLORS.primary;
          return (
            <div key={scenario.id} className="liquid-glass bg-surface-container-low/40 rounded-lg p-6 group hover:bg-surface-container-high/60 transition-all duration-500 flex flex-col border border-outline-variant/15">
              <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colorConfig.bg} flex items-center justify-center border ${colorConfig.border}`}>
                  <span className={`material-symbols-outlined ${colorConfig.text} text-3xl`}>{scenario.icon || 'psychology'}</span>
                </div>
                <DifficultyBadge difficulty={scenario.difficulty} />
              </div>
              <h3 className={`text-2xl font-headline font-bold mb-1 ${colorConfig.hover} transition-colors`}>{scenario.title}</h3>
              <p className="text-sm text-on-surface-variant font-medium mb-4">Prospect: {scenario.prospect_name}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-surface-container-highest/60 rounded-lg text-[10px] font-bold text-outline uppercase tracking-wider">{scenario.industry}</span>
                <span className="px-3 py-1 bg-surface-container-highest/60 rounded-lg text-[10px] font-bold text-outline uppercase tracking-wider">{scenario.estimated_minutes} Mins</span>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-8 flex-grow">{scenario.description}</p>
              <button
                onClick={() => handleStart(scenario)}
                disabled={startingId === scenario.id}
                className="w-full bg-gradient-to-r from-primary to-inverse-primary py-4 rounded-xl font-bold text-on-primary-container shadow-[0_4px_20px_rgba(129,236,255,0.2)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{startingId === scenario.id ? 'Starting...' : 'Start Practice'}</span>
                <span className="material-symbols-outlined text-xl">play_arrow</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Load More */}
      <div className="mt-16 text-center">
        <button className="px-8 py-3 rounded-full border border-outline/20 hover:border-primary/40 hover:bg-surface-bright transition-all text-sm font-bold tracking-widest uppercase">
          Load More Scenarios
        </button>
      </div>
    </>
  );
}

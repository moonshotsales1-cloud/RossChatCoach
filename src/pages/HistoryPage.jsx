import { useState } from 'react';
import { Link } from 'react-router-dom';
import useSessionHistory from '../hooks/useSessionHistory';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatDate, formatTime } from '../utils/formatDate';

export default function HistoryPage() {
  const { sessions, loading } = useSessionHistory();
  const [viewMode, setViewMode] = useState('list');
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 10;

  if (loading) return <LoadingSpinner text="Loading session history..." />;

  const totalPages = Math.max(1, Math.ceil(sessions.length / perPage));
  const paged = sessions.slice((currentPage - 1) * perPage, currentPage * perPage);

  return (
    <div className="pt-4 pb-24">
      {/* Header */}
      <header className="mb-12">
        <span className="font-label text-tertiary text-[10px] tracking-[0.2em] font-bold uppercase mb-2 block">Performance Logs</span>
        <h1 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tighter text-on-surface mb-4">Session History</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">Review your past interactions with the Ethereal Mentor. Analyze transcripts and refine your professional communication skills.</p>
      </header>

      {/* Controls */}
      <section className="mb-8 flex flex-col md:flex-row gap-6 items-end md:items-center justify-between">
        <div className="flex flex-wrap gap-4 items-center">
          {[
            { icon: 'calendar_today', label: 'Last 30 Days', color: 'text-primary' },
            { icon: 'category', label: 'All Categories', color: 'text-tertiary' },
            { icon: 'analytics', label: 'All Scores', color: 'text-secondary' },
          ].map((f, i) => (
            <button key={i} className="glass-card px-4 py-2.5 rounded-xl flex items-center gap-3 text-sm font-medium hover:bg-surface-container-highest transition-colors">
              <span className={`material-symbols-outlined ${f.color} text-xl`}>{f.icon}</span>
              {f.label}
              <span className="material-symbols-outlined text-on-surface-variant text-sm">expand_more</span>
            </button>
          ))}
        </div>
        <div className="flex bg-surface-container-lowest/30 p-1.5 rounded-2xl border border-white/5">
          <button onClick={() => setViewMode('list')} className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${viewMode === 'list' ? 'bg-primary/20 text-primary shadow-lg shadow-primary/10' : 'text-on-surface-variant hover:text-on-surface'}`}>
            <span className="material-symbols-outlined">view_list</span>
          </button>
          <button onClick={() => setViewMode('grid')} className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${viewMode === 'grid' ? 'bg-primary/20 text-primary shadow-lg shadow-primary/10' : 'text-on-surface-variant hover:text-on-surface'}`}>
            <span className="material-symbols-outlined">grid_view</span>
          </button>
        </div>
      </section>

      {/* Sessions List */}
      <div className="space-y-4">
        {/* Table Header */}
        <div className="hidden md:grid grid-cols-12 px-8 py-4 text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">
          <div className="col-span-2">Date & Time</div>
          <div className="col-span-3">Scenario</div>
          <div className="col-span-2">Persona</div>
          <div className="col-span-1 text-center">Score</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {paged.map((session, i) => {
          const score = session.evaluation?.overall_score || 0;
          const isCompleted = session.status === 'completed';
          return (
            <div key={session.id || i} className={`glass-card rounded-2xl p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:scale-[1.01] transition-transform duration-300 group ${isCompleted ? 'border-l-4 border-l-primary/40' : ''}`}>
              <div className="col-span-2 flex items-center gap-4">
                <div className="md:hidden text-[10px] font-bold text-primary tracking-widest uppercase">Date</div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-on-surface">{formatDate(session.started_at)}</span>
                  <span className="text-xs text-on-surface-variant">{formatTime(session.started_at)}</span>
                </div>
              </div>
              <div className="col-span-3">
                <div className="md:hidden text-[10px] font-bold text-primary tracking-widest uppercase mb-1">Scenario</div>
                <span className="text-sm font-semibold text-on-surface">{session.scenario?.title || 'Training Session'}</span>
              </div>
              <div className="col-span-2 flex items-center gap-3">
                <div className="md:hidden text-[10px] font-bold text-primary tracking-widest uppercase">Persona</div>
                <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-white/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-sm">smart_toy</span>
                </div>
                <span className="text-sm text-on-surface-variant">{session.scenario?.prospect_name || 'AI Prospect'}</span>
              </div>
              <div className="col-span-1 flex justify-center">
                <div className="md:hidden text-[10px] font-bold text-primary tracking-widest uppercase mr-4">Score</div>
                <div className="relative w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `conic-gradient(#81ecff ${score}%, #192540 0)` }}>
                  <div className="absolute inset-1 bg-surface-container rounded-full flex items-center justify-center">
                    <span className="text-[10px] font-black">{score}</span>
                  </div>
                </div>
              </div>
              <div className="col-span-2">
                <div className="md:hidden text-[10px] font-bold text-primary tracking-widest uppercase mb-1">Status</div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${isCompleted ? 'bg-primary/10 text-primary' : 'bg-error/10 text-error'}`}>
                  {isCompleted ? 'Completed' : 'Abandoned'}
                </span>
              </div>
              <div className="col-span-2 flex justify-end gap-2">
                <Link to={`/analysis/${session.id}`} className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 hover:bg-primary/20 text-primary transition-colors material-symbols-outlined" title="Review">analytics</Link>
                <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 hover:bg-tertiary/20 text-tertiary transition-colors material-symbols-outlined" title="Transcript">description</button>
                <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 hover:bg-secondary/20 text-secondary transition-colors material-symbols-outlined" title="Retry">replay</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <footer className="mt-12 flex justify-center items-center gap-4">
        <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center text-on-surface-variant hover:bg-white/5 transition-all disabled:opacity-30">
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <div className="flex gap-2 p-1.5 glass-card rounded-full border border-white/5">
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(page => (
            <button key={page} onClick={() => setCurrentPage(page)} className={`w-10 h-10 rounded-full text-sm transition-all ${page === currentPage ? 'bg-primary text-on-primary font-bold' : 'hover:bg-white/5'}`}>{page}</button>
          ))}
          {totalPages > 5 && <span className="flex items-center justify-center w-10 text-on-surface-variant">...</span>}
          {totalPages > 5 && <button onClick={() => setCurrentPage(totalPages)} className="w-10 h-10 rounded-full hover:bg-white/5 text-sm transition-all">{totalPages}</button>}
        </div>
        <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center text-on-surface-variant hover:bg-white/5 transition-all disabled:opacity-30">
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
      </footer>
    </div>
  );
}

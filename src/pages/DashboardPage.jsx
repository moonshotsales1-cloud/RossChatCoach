import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useSessionHistory from '../hooks/useSessionHistory';
import ScoreRing from '../components/common/ScoreRing';

export default function DashboardPage() {
  const { user } = useAuth();
  const { sessions } = useSessionHistory();
  const firstName = user?.user_metadata?.full_name?.split(' ')[0] || 'Alex';

  const quickStartCards = [
    { label: 'Cold Call', desc: 'Master the first 30 seconds of an outbound call.', icon: 'phone_callback', badge: 'Beginner', badgeBg: 'bg-primary/20 text-primary-fixed', iconBg: 'bg-primary/10', iconColor: 'text-primary', stage: 'cold_call' },
    { label: 'Discovery', desc: 'Uncover pain points and business impact.', icon: 'search_check', badge: 'Intermediate', badgeBg: 'bg-tertiary/20 text-tertiary-fixed', iconBg: 'bg-tertiary/10', iconColor: 'text-tertiary', stage: 'discovery' },
    { label: 'Objection', desc: 'Handle "No budget" and "Not interested" like a pro.', icon: 'shield_question', badge: 'Advanced', badgeBg: 'bg-secondary/20 text-secondary-fixed', iconBg: 'bg-secondary/10', iconColor: 'text-secondary', stage: 'objection_handling' },
    { label: 'Closing', desc: 'Solidify commitments and next steps.', icon: 'verified', badge: 'Advanced', badgeBg: 'bg-primary-container/20 text-primary-fixed', iconBg: 'bg-primary-container/10', iconColor: 'text-primary-container', stage: 'closing' },
  ];

  const recentSessions = [
    { date: 'Oct 23, 2023', title: 'SaaS Expansion', score: 92, color: 'text-primary', glow: '#81ecff', offset: 15 },
    { date: 'Oct 21, 2023', title: 'Enterprise CRM', score: 78, color: 'text-secondary', glow: '#fe7e4f', offset: 40 },
    { date: 'Oct 20, 2023', title: 'Mid-Market Pitch', score: 65, color: 'text-tertiary', glow: '#d674ff', offset: 65 },
  ];

  return (
    <>
      {/* Greeting Section */}
      <header className="mb-12">
        <h1 className="text-5xl font-bold tracking-tight mb-2">Welcome back, <span className="text-primary">{firstName}</span></h1>
        <div className="flex items-center gap-4 text-on-surface-variant">
          <div className="flex items-center gap-1.5 bg-surface-container-high px-3 py-1 rounded-full border border-outline-variant/20">
            <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
            <span className="text-xs font-bold uppercase tracking-widest">12 Day Streak</span>
          </div>
          <span className="text-xs font-medium uppercase tracking-widest opacity-60">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </header>

      {/* Quick Start Section */}
      <section className="mb-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-tertiary text-xs font-bold uppercase tracking-[0.2em] block mb-2">Recommended</span>
            <h2 className="text-3xl font-bold tracking-tight">Quick Start Training</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickStartCards.map(card => (
            <Link
              key={card.stage}
              to={`/scenarios?stage=${card.stage}`}
              className="liquid-glass p-6 rounded-lg group hover:bg-surface-container-highest/60 hover:-translate-y-2 transition-all duration-300 cursor-pointer shadow-lg shadow-black/20"
            >
              <div className={`w-12 h-12 ${card.iconBg} rounded-xl flex items-center justify-center mb-6 ${card.iconColor} group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined text-3xl">{card.icon}</span>
              </div>
              <span className={`${card.badgeBg} text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider mb-3 inline-block`}>{card.badge}</span>
              <h3 className="text-xl font-bold mb-2">{card.label}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Performance Analytics */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold tracking-tight mb-8">Performance Analytics</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Panel */}
          <div className="lg:col-span-2 liquid-glass p-8 rounded-lg min-h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-12">
              <h3 className="text-lg font-bold">Score Trends</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary" /><span className="text-xs text-on-surface-variant font-medium">Discovery</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-secondary" /><span className="text-xs text-on-surface-variant font-medium">Closing</span></div>
              </div>
            </div>
            <div className="flex-grow flex items-end gap-2 px-4">
              <div className="flex-grow h-48 relative overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                  <path className="drop-shadow-[0_0_8px_rgba(129,236,255,0.4)]" d="M0,80 Q50,70 100,50 T200,30 T300,45 T400,10" fill="none" stroke="#81ecff" strokeLinecap="round" strokeWidth="3" />
                  <path className="drop-shadow-[0_0_8px_rgba(254,126,79,0.4)]" d="M0,90 Q50,85 100,70 T200,75 T300,55 T400,65" fill="none" stroke="#fe7e4f" strokeLinecap="round" strokeWidth="3" />
                </svg>
                <div className="absolute inset-0 flex justify-between items-end pb-2 border-b border-outline-variant/20">
                  {[1,2,3,4].map(i => <div key={i} className="h-full w-px bg-outline-variant/10" />)}
                </div>
              </div>
            </div>
            <div className="flex justify-between mt-4 px-2 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
              {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <span key={d}>{d}</span>)}
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="liquid-glass p-6 rounded-lg">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1 block">Total Sessions</span>
              <div className="text-3xl font-black text-primary">142</div>
            </div>
            <div className="liquid-glass p-6 rounded-lg">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1 block">Avg Score</span>
              <div className="text-3xl font-black text-on-surface">84<span className="text-sm font-normal opacity-50 ml-1">%</span></div>
            </div>
            <div className="liquid-glass p-6 rounded-lg">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1 block">Best Category</span>
              <div className="text-xl font-bold text-tertiary">Closing</div>
            </div>
            <div className="liquid-glass p-6 rounded-lg border-l-4 border-error">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1 block">Needs Work</span>
              <div className="text-xl font-bold text-error">Objections</div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Sessions */}
      <section className="mb-24">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Recent Sessions</h2>
          <Link to="/history" className="text-primary text-sm font-bold uppercase tracking-widest hover:brightness-125 transition-all">View All History</Link>
        </div>
        <div className="flex overflow-x-auto gap-6 pb-6 no-scrollbar">
          {recentSessions.map((s, i) => (
            <div key={i} className="min-w-[320px] liquid-glass p-5 rounded-lg border border-white/5 flex items-center justify-between group hover:bg-surface-container-highest/50 transition-all">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-on-surface-variant">{s.date}</span>
                <h4 className="font-bold text-lg">{s.title}</h4>
                <Link to={`/analysis/session-${i+1}`} className="mt-4 bg-surface-container-highest px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all inline-block text-center">Review</Link>
              </div>
              <ScoreRing score={s.score} />
            </div>
          ))}
        </div>
      </section>

      {/* FAB */}
      <div className="fixed bottom-24 right-8 z-40 md:bottom-12 md:right-12">
        <Link to="/scenarios" className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center shadow-2xl shadow-secondary/40 hover:scale-110 active:scale-95 transition-all text-on-secondary">
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
        </Link>
      </div>
    </>
  );
}

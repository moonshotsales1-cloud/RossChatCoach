import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { fetchEvaluation } from '../services/evaluation.service';
import { createSession } from '../services/session.service';
import useAuth from '../hooks/useAuth';
import ProgressBar from '../components/common/ProgressBar';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { SCORING_DIMENSIONS } from '../utils/constants';

export default function AnalysisPage() {
  const { sessionId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [evaluation, setEvaluation] = useState(() => {
    try {
      let raw = location.state?.evaluation;
      if (!raw) return null;
      
      // If raw is a string, try to parse it
      if (typeof raw === 'string') {
        try { raw = JSON.parse(raw); } catch (e) { return null; }
      }
      
      // Handle array/object wrappers
      const evalData = Array.isArray(raw) ? raw[0] : (raw.evaluation || raw.data || raw);
      
      // Basic validation
      if (!evalData || typeof evalData !== 'object') return null;
      
      // Ensure complex fields are in right format
      if (typeof evalData.scores === 'string') { try { evalData.scores = JSON.parse(evalData.scores); } catch(e) {} }
      if (typeof evalData.key_moments === 'string') { try { evalData.key_moments = JSON.parse(evalData.key_moments); } catch(e) {} }
      if (typeof evalData.coaching_points === 'string') { try { evalData.coaching_points = JSON.parse(evalData.coaching_points); } catch(e) {} }
      
      return (evalData.overall_score !== undefined) ? evalData : null;
    } catch (err) {
      console.error("Critical error parsing initial evaluation state:", err);
      return null;
    }
  });

  const [loading, setLoading] = useState(!evaluation);

  useEffect(() => {
    if (!evaluation) {
      loadEvaluation();
    }
  }, [sessionId]);

  async function loadEvaluation(retryCount = 0) {
    if (retryCount === 0) setLoading(true);
    
    try {
      const { data, error } = await fetchEvaluation(sessionId);
      
      if (data) {
        // Safe parsing for database data too
        if (typeof data.scores === 'string') try { data.scores = JSON.parse(data.scores); } catch(e) {}
        if (typeof data.key_moments === 'string') try { data.key_moments = JSON.parse(data.key_moments); } catch(e) {}
        if (typeof data.coaching_points === 'string') try { data.coaching_points = JSON.parse(data.coaching_points); } catch(e) {}
        
        setEvaluation(data);
        setLoading(false);
      } else if (retryCount < 5) {
        console.log(`Evaluation not found, retrying... (${retryCount + 1}/5)`);
        setTimeout(() => loadEvaluation(retryCount + 1), 2000);
      } else {
        setLoading(false);
      }
    } catch (err) {
      console.error('Error fetching evaluation:', err);
      setLoading(false);
    }
  }

  async function handleRetry() {
    const { data } = await createSession(user?.id, evaluation?.scenario_id || 'scenario-1');
    navigate(`/roleplay/${data.id}`);
  }

  if (loading) return <LoadingSpinner text="Analyzing your performance..." />;
  
  if (!evaluation) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8 glass-card rounded-lg">
        <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-6">
          <span className="material-symbols-outlined text-4xl">warning</span>
        </div>
        <h2 className="text-2xl font-bold mb-4">Analysis Not Available</h2>
        <p className="text-on-surface-variant max-w-md mb-8">
          The analyzer bot hasn't returned your performance data yet, or the session was too short to evaluate.
        </p>
        <div className="flex gap-4">
          <Link to="/scenarios" className="px-6 py-3 rounded-full bg-surface-container-highest font-bold transition-all hover:bg-white/5">
            Back to Scenarios
          </Link>
          <button onClick={() => window.location.reload()} className="px-6 py-3 rounded-full bg-primary text-on-primary-container font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
            Retry Loading
          </button>
        </div>
      </div>
    );
  }

  const score = Number(evaluation.overall_score) || 0;
  const circumference = 2 * Math.PI * 110;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="pt-4 pb-24 relative z-10 animate-in fade-in duration-700">
      <header className="mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="animate-in slide-in-from-left duration-500">
            <span className="text-[10px] font-bold tracking-widest uppercase text-tertiary mb-2 block">Performance Report</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter font-headline text-on-surface">Session Analysis</h1>
            <p className="text-on-surface-variant mt-4 max-w-xl text-lg">Your negotiation simulation has been evaluated. Review your strengths and areas for improvement.</p>
          </div>
          <div className="flex gap-4 animate-in slide-in-from-right duration-500">
            <button onClick={handleRetry} className="px-8 py-4 rounded-xl border border-outline-variant hover:bg-surface-container-highest transition-all duration-300 font-bold text-sm tracking-wide uppercase">
              Retry Scenario
            </button>
            <Link to={`/analyzer/${sessionId}`} className="px-8 py-4 rounded-xl bg-surface-container-highest border border-tertiary/30 text-tertiary font-bold text-sm tracking-wide uppercase pillow-button shadow-lg shadow-tertiary/10 hover:scale-105 active:scale-95 transition-all">
              Test Analyzer
            </Link>
            <Link to={`/coaching/${sessionId}`} className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-inverse-primary text-on-primary font-bold text-sm tracking-wide uppercase pillow-button shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
              Discuss with Ross AI Coach
            </Link>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-8 animate-in slide-in-from-bottom duration-500 delay-100">
          <div className="glass-card rounded-lg p-10 flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none group-hover:opacity-100 transition-opacity opacity-50" />
            <div className="relative w-64 h-64 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_15px_rgba(129,236,255,0.1)]">
                <circle className="text-surface-container-highest" cx="128" cy="128" fill="transparent" r="110" stroke="currentColor" strokeWidth="12" />
                <circle
                  className="neon-glow-cyan transition-all duration-1000 ease-out"
                  cx="128" cy="128" fill="transparent" r="110"
                  stroke="url(#scoreGradient)"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  strokeWidth="14"
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" x2="100%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#81ecff" />
                    <stop offset="100%" stopColor="#00e3fd" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center animate-in zoom-in duration-1000">
                <span className="text-6xl font-black tracking-tighter text-on-surface">{score}</span>
                <span className="text-sm font-bold tracking-widest uppercase text-on-surface-variant">Overall Score</span>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-lg p-8 space-y-8">
            <h3 className="text-sm font-bold tracking-widest uppercase text-on-surface-variant border-b border-outline-variant/30 pb-4">Dimensional Breakdown</h3>
            <div className="space-y-6">
              {SCORING_DIMENSIONS.map(dim => (
                <ProgressBar key={dim.key} label={dim.label} value={Number(evaluation.scores?.[dim.key]) || 0} />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 animate-in slide-in-from-bottom duration-500 delay-200">
          <div className="glass-card rounded-lg h-full p-8 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold tracking-tight text-on-surface">Key Moments</h3>
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-primary neon-glow-cyan" />
                <span className="w-3 h-3 rounded-full bg-secondary neon-glow-coral" />
              </div>
            </div>
            <div className="flex-1 space-y-6 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {(Array.isArray(evaluation.key_moments) && evaluation.key_moments.length > 0) ? (
                evaluation.key_moments.map((moment, i) => (
                  <div key={i} className={`group relative p-6 rounded-lg bg-surface-container-highest/40 border-l-4 ${moment.type === 'positive' ? 'border-primary' : 'border-secondary'} transition-all hover:bg-surface-container-highest/60`}>
                    <div className={`absolute -left-1 top-6 w-1 h-12 ${moment.type === 'positive' ? 'bg-primary' : 'bg-secondary'} blur-md opacity-0 group-hover:opacity-100 transition-opacity`} />
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-3 py-1 rounded-full ${moment.type === 'positive' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'} text-[10px] font-bold tracking-widest uppercase`}>Turn #{String(moment.turn).padStart(2, '0')}</span>
                      <span className="material-symbols-outlined text-on-surface-variant text-sm opacity-40">flag</span>
                    </div>
                    <blockquote className="text-on-surface italic mb-4 font-medium leading-relaxed">"{moment.quote}"</blockquote>
                    <div className="p-4 rounded-md bg-black/20 text-on-surface-variant text-sm border border-white/5 shadow-inner">
                      <span className={`font-bold ${moment.type === 'positive' ? 'text-primary' : 'text-secondary'} block mb-1 uppercase text-[10px] tracking-wider`}>Coach Note</span>
                      {moment.note}
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-on-surface-variant italic gap-4 opacity-50">
                  <span className="material-symbols-outlined text-4xl">inventory_2</span>
                  No key moments identified.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 glass-card rounded-lg p-8 relative overflow-hidden group animate-in slide-in-from-bottom duration-500 delay-300">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-secondary/5 to-transparent pointer-events-none" />
        <div className="flex items-center gap-6 relative z-10 flex-wrap">
          <div className="w-16 h-16 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary neon-glow-coral">
            <span className="material-symbols-outlined text-3xl">psychology</span>
          </div>
          <div className="flex-1 min-w-[200px]">
            <h4 className="text-on-surface font-bold text-lg">Ross's Key Takeaway</h4>
            <p className="text-on-surface-variant max-w-2xl mt-1">
              {(Array.isArray(evaluation.coaching_points) ? evaluation.coaching_points[0] : evaluation.coaching_points) || 'Select an area above to begin your deep-dive coaching exercise.'}
            </p>
          </div>
          <Link to={`/coaching/${sessionId}`} className="px-6 py-3 rounded-full bg-secondary text-on-secondary font-bold text-xs tracking-widest uppercase hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-secondary/20">
            Start Coaching
          </Link>
        </div>
      </div>
    </div>
  );
}

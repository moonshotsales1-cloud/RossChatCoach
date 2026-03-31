import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useChat from '../hooks/useChat';
import { fetchEvaluation } from '../services/evaluation.service';
import { fetchCoachingMessages, addCoachingMessage } from '../services/coaching.service';
import { sendCoachMessage } from '../services/n8n.service';
import ChatBubble from '../components/common/ChatBubble';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function CoachingPage() {
  const { sessionId } = useParams();
  const { user } = useAuth();
  const chatRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState('');

  useEffect(() => {
    loadData();
  }, [sessionId]);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, isTyping]);

  async function loadData() {
    setLoading(true);
    const { data: evalData } = await fetchEvaluation(sessionId);
    setEvaluation(evalData);

    const { data: existingMsgs } = await fetchCoachingMessages(sessionId);
    if (existingMsgs?.length > 0) {
      setMessages(existingMsgs);
    } else {
      // Coach sends opening message
      setIsTyping(true);
      try {
        const result = await sendCoachMessage(sessionId, user?.id, '__init__');
        const openingMsg = { id: 'coach-opening', role: 'coach', content: result.reply, created_at: new Date().toISOString() };
        setMessages([openingMsg]);
        await addCoachingMessage(sessionId, 'coach', result.reply);
      } catch {
        const fallbackMsg = { id: 'coach-opening', role: 'coach', content: `Hello! I've analyzed your session. Your overall score was ${evalData?.overall_score || 84}. Let's work on improving your objection handling skills. What area would you like to focus on?`, created_at: new Date().toISOString() };
        setMessages([fallbackMsg]);
      }
      setIsTyping(false);
    }
    setLoading(false);
  }

  async function handleSend(e) {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    const text = input.trim();
    setInput('');

    const repMsg = { id: `rep-${Date.now()}`, role: 'rep', content: text, created_at: new Date().toISOString() };
    setMessages(prev => [...prev, repMsg]);
    await addCoachingMessage(sessionId, 'rep', text);

    setIsTyping(true);
    try {
      const result = await sendCoachMessage(sessionId, user?.id, text);
      const coachMsg = { id: `coach-${Date.now()}`, role: 'coach', content: result.reply, created_at: new Date().toISOString() };
      setMessages(prev => [...prev, coachMsg]);
      await addCoachingMessage(sessionId, 'coach', result.reply);
    } catch (err) {
      console.error('Coach response failed:', err);
    }
    setIsTyping(false);
  }

  if (loading) return <LoadingSpinner text="Starting coaching session..." />;

  const score = evaluation?.overall_score || 84;

  return (
    <div className="min-h-screen text-on-surface flex flex-col relative overflow-hidden">
      {/* Ambient Background */}
      <div className="fixed -z-10 top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-primary blur-[120px] opacity-[0.15] pointer-events-none" />
      <div className="fixed -z-10 bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-tertiary blur-[120px] opacity-[0.15] pointer-events-none" />

      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/40 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(129,236,255,0.05)] flex justify-between items-center px-8 h-20">
        <div className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-600">Ross AI</div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-400 hover:bg-white/5 transition-all rounded-full">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-white/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-on-surface-variant">person</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-32 px-4 md:px-8 max-w-5xl mx-auto w-full flex flex-col flex-grow">
        {/* Collapsed Scorecard Header */}
        <header className="mb-8">
          <div className="glass-pillow p-6 rounded-lg shadow-2xl shadow-cyan-500/5 cursor-pointer transition-all duration-500" onClick={() => setExpanded(!expanded)}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-tertiary text-[10px] font-bold tracking-[0.2em] uppercase mb-1 block">Live Session</span>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-on-surface">Coaching Session with Ross AI Coach.</h1>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-end">
                  <span className="text-on-surface-variant text-xs font-medium uppercase tracking-widest">Performance Score</span>
                  <div className="flex items-center gap-2">
                    <span className="text-primary text-2xl font-black">{score}</span>
                    <div className="w-24 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary to-primary-container shadow-[0_0_10px_#81ecff66]" style={{ width: `${score}%` }} />
                    </div>
                  </div>
                </div>
                <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined text-on-surface-variant">{expanded ? 'expand_less' : 'expand_more'}</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Chat Area */}
        <section ref={chatRef} className="flex-grow space-y-6 mb-12 overflow-y-auto custom-scrollbar">
          {messages.map((msg, i) => (
            <ChatBubble key={msg.id || i} role={msg.role} content={msg.content} />
          ))}
          {isTyping && (
            <div className="flex gap-4 max-w-[85%] md:max-w-[70%] items-start opacity-50">
              <div className="w-10 h-10 rounded-xl flex-shrink-0 coach-bubble flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary text-xl">psychology</span>
              </div>
              <div className="coach-bubble p-4 rounded-2xl rounded-tl-none">
                <p className="text-sm italic">Ross is thinking...</p>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Input Area */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 pb-8 z-50">
        <form onSubmit={handleSend} className="glass-pillow p-2 rounded-full flex items-center gap-2 shadow-2xl border border-white/10">
          <button type="button" className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">attach_file</span>
          </button>
          <input
            className="flex-grow bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50 px-4"
            placeholder="Type your response to Ross..."
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={isTyping}
          />
          <button type="button" className="w-12 h-12 rounded-full flex items-center justify-center bg-secondary text-on-secondary shadow-lg shadow-secondary/20 hover:scale-105 transition-transform">
            <span className="material-symbols-outlined">mic</span>
          </button>
          <button type="submit" disabled={!input.trim() || isTyping} className="bg-primary text-on-primary-container px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 hover:brightness-110 transition-all disabled:opacity-40">
            <span>Send</span>
            <span className="material-symbols-outlined text-sm">send</span>
          </button>
        </form>
      </div>
    </div>
  );
}

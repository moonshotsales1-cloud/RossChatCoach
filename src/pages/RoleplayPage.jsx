import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useChat from '../hooks/useChat';
import { fetchSession, fetchMessages, addMessage, updateSession } from '../services/session.service';
import { fetchScenarioById } from '../services/scenario.service';
import { sendAnalyzerMessage } from '../services/n8n.service';
import ChatBubble from '../components/common/ChatBubble';
import ChatInput from '../components/common/ChatInput';
import Modal from '../components/common/Modal';
import LoadingSpinner from '../components/common/LoadingSpinner';
import AmbientBlobs from '../components/common/AmbientBlobs';

export default function RoleplayPage() {
  const { sessionId } = useParams();
  const { user } = useAuth();
  const { sendMessage, isTyping } = useChat('prospect');
  const navigate = useNavigate();
  const location = useLocation();
  const chatRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [scenario, setScenario] = useState(location.state?.scenario || null);
  const [session, setSession] = useState(null);
  const [turnCount, setTurnCount] = useState(0);
  const [showEndModal, setShowEndModal] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSession();
  }, [sessionId]);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, isTyping]);

  async function loadSession() {
    setLoading(true);
    const { data: sessionData } = await fetchSession(sessionId);
    setSession(sessionData);

    if (!scenario && sessionData?.scenario_id) {
      const { data: scenarioData } = await fetchScenarioById(sessionData.scenario_id);
      setScenario(scenarioData);
    }

    const { data: existingMessages } = await fetchMessages(sessionId);
    if (existingMessages?.length > 0) {
      setMessages(existingMessages);
      setTurnCount(Math.ceil(existingMessages.length / 2));
    } else {
      // Send opening message from prospect
      try {
        const result = await sendMessage(sessionId, user?.id, '', scenario?.id || sessionData?.scenario_id);
        const openingMsg = { id: 'opening', role: 'prospect', content: result.reply, turn_number: 0 };
        setMessages([openingMsg]);
        await addMessage(sessionId, 'prospect', result.reply, 0);
      } catch { /* ignore */ }
    }
    setLoading(false);
  }

  async function handleSend(text) {
    const newTurn = turnCount + 1;
    const repMsg = { id: `rep-${Date.now()}`, role: 'rep', content: text, turn_number: newTurn };
    setMessages(prev => [...prev, repMsg]);
    await addMessage(sessionId, 'rep', text, newTurn);

    try {
      const result = await sendMessage(sessionId, user?.id, text, scenario?.id);
      const prospectMsg = { id: `prospect-${Date.now()}`, role: 'prospect', content: result.reply, turn_number: newTurn };
      setMessages(prev => [...prev, prospectMsg]);
      await addMessage(sessionId, 'prospect', result.reply, newTurn);
      setTurnCount(newTurn);
    } catch (err) {
      console.error('Failed to get prospect response:', err);
    }
  }

  async function handleEndSession() {
    setShowEndModal(false);
    setIsAnalyzing(true);
    try {
      await updateSession(sessionId, { status: 'completed', completed_at: new Date().toISOString(), total_turns: turnCount });
      
      // Call analyzer and get the real-time evaluation data
      const result = await sendAnalyzerMessage(sessionId, user?.id, '[SESSION_COMPLETED]', scenario?.id);
      
      // Navigate with the live evaluation data to avoid refetching mock data
      navigate(`/analysis/${sessionId}`, { state: { evaluation: result } });
    } catch (err) {
      console.error('Analysis failed:', err);
      navigate(`/analysis/${sessionId}`);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <AmbientBlobs />
        <LoadingSpinner text="Preparing roleplay session..." />
      </div>
    );
  }

  if (isAnalyzing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <AmbientBlobs />
        <div className="text-center">
          <div className="relative inline-block mb-8">
            <div className="w-24 h-24 rounded-full border-4 border-surface-container-highest border-t-primary animate-spin" />
            <div className="absolute inset-0 w-24 h-24 rounded-full bg-primary/20 blur-xl animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Analyzing Your Performance</h2>
          <p className="text-on-surface-variant">Ross AI is evaluating your session...</p>
        </div>
      </div>
    );
  }

  const maxTurns = scenario?.max_turns || 15;

  return (
    <div className="min-h-screen text-on-surface flex flex-col relative overflow-hidden">
      {/* Background Blobs */}
      <div className="liquid-blob bg-primary w-[500px] h-[500px] -top-48 -left-24 fixed" />
      <div className="liquid-blob bg-tertiary w-[400px] h-[400px] bottom-0 -right-24 fixed" />
      <div className="liquid-blob bg-primary-container w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 fixed" />

      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-950/40 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(129,236,255,0.05)] h-20 flex justify-between items-center px-8">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-xs font-bold tracking-[0.2em] text-tertiary uppercase">{scenario?.title || 'Roleplay Session'}</span>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold tracking-tight text-on-surface">{scenario?.prospect_name} — {scenario?.prospect_title || 'Prospect'}</h1>
              <span className="px-2 py-0.5 rounded-md bg-surface-container-highest border border-outline-variant/20 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{scenario?.difficulty || 'Medium'}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Progress</span>
            <span className="text-primary font-mono font-bold tracking-tighter">Turn {turnCount} of {maxTurns}</span>
          </div>
          <button onClick={() => setShowEndModal(true)} className="bg-secondary text-on-secondary font-bold px-6 py-2.5 rounded-full hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-secondary/20">
            End Session
          </button>
        </div>
      </header>

      {/* Chat Area */}
      <main ref={chatRef} className="relative pt-24 pb-32 flex-grow max-w-5xl mx-auto px-6 w-full overflow-y-auto custom-scrollbar">
        <div className="flex flex-col gap-6 pr-4">
          {messages.map((msg, i) => (
            <ChatBubble
              key={msg.id || i}
              role={msg.role}
              content={msg.content}
              name={scenario?.prospect_name}
              avatarUrl={scenario?.prospect_avatar_url}
            />
          ))}
          {isTyping && (
            <div className="flex gap-4 max-w-[80%] opacity-40">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full border-2 border-primary/10 overflow-hidden grayscale flex items-center justify-center bg-surface-container-highest">
                  <span className="material-symbols-outlined text-primary/50">smart_toy</span>
                </div>
              </div>
              <div className="bg-surface-container-low/40 backdrop-blur-sm rounded-2xl rounded-tl-none p-4 border border-outline-variant/10 italic text-sm">
                {scenario?.prospect_name || 'Prospect'} is processing your response...
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Input Area */}
      <footer className="fixed bottom-0 w-full p-8 z-50">
        <div className="max-w-4xl mx-auto">
          <ChatInput
            onSend={handleSend}
            disabled={isTyping}
            placeholder={`Type your response to ${scenario?.prospect_name || 'the prospect'}...`}
          />
          <p className="text-center mt-4 text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-[0.2em]">
            Ross AI is listening • Focus on {scenario?.prospect_name}'s concerns
          </p>
        </div>
      </footer>

      {/* Side Decoration */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 hidden md:flex">
        <div className="w-1 h-24 bg-gradient-to-b from-transparent via-primary/20 to-transparent rounded-full" />
        <div className="w-1 h-8 bg-primary rounded-full animate-pulse shadow-[0_0_10px_#81ecff]" />
        <div className="w-1 h-24 bg-gradient-to-b from-transparent via-primary/20 to-transparent rounded-full" />
      </div>

      {/* End Session Modal */}
      <Modal isOpen={showEndModal} onClose={() => setShowEndModal(false)} title="End Session?">
        <p className="text-on-surface-variant mb-8">Your session will be analyzed by Ross AI Coach. You'll receive a detailed performance scorecard.</p>
        <div className="flex gap-4">
          <button onClick={() => setShowEndModal(false)} className="flex-1 py-3 rounded-xl border border-outline-variant hover:bg-surface-container-highest transition-all font-bold">
            Continue Session
          </button>
          <button onClick={handleEndSession} className="flex-1 py-3 rounded-xl bg-secondary text-on-secondary font-bold hover:brightness-110 transition-all">
            End & Analyze
          </button>
        </div>
      </Modal>
    </div>
  );
}

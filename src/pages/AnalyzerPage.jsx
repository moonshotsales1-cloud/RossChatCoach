import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useChat from '../hooks/useChat';
import { fetchSession } from '../services/session.service';
import ChatBubble from '../components/common/ChatBubble';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ChatInput from '../components/common/ChatInput';
import AmbientBlobs from '../components/common/AmbientBlobs';

export default function AnalyzerPage() {
  const { sessionId } = useParams();
  const { user } = useAuth();
  const { sendMessage, isTyping } = useChat('analyzer');
  const chatRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSession();
  }, [sessionId]);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, isTyping]);

  async function loadSession() {
    setLoading(true);
    const { data } = await fetchSession(sessionId);
    setSession(data);
    
    // Initial analyzer prompt
    setMessages([{
      id: 'init',
      role: 'prospect', // Using prospect role for the bot style
      content: "I am the Analyzer Bot. I'm ready to analyze your conversation. Say 'Analyze' to begin or ask me anything about this session.",
      created_at: new Date().toISOString()
    }]);
    
    setLoading(false);
  }

  async function handleSend(text) {
    const repMsg = { id: `rep-${Date.now()}`, role: 'rep', content: text, created_at: new Date().toISOString() };
    setMessages(prev => [...prev, repMsg]);

    try {
      const result = await sendMessage(sessionId, user?.id, text, session?.scenario_id);
      const analyzerMsg = { 
        id: `analyzer-${Date.now()}`, 
        role: 'prospect', 
        content: result.reply || result.message || JSON.stringify(result), 
        created_at: new Date().toISOString() 
      };
      setMessages(prev => [...prev, analyzerMsg]);
    } catch (err) {
      console.error('Analyzer response failed:', err);
    }
  }

  if (loading) return <LoadingSpinner text="Starting analyzer session..." />;

  return (
    <div className="min-h-screen text-on-surface flex flex-col relative overflow-hidden">
      <AmbientBlobs />
      
      <header className="fixed top-0 w-full z-50 bg-slate-950/40 backdrop-blur-xl border-b border-white/10 h-20 flex justify-between items-center px-8">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold tracking-[0.2em] text-tertiary uppercase">Analyzer Mode</span>
          <h1 className="text-xl font-bold tracking-tight text-on-surface">Testing Analyzer Bot</h1>
        </div>
        <button onClick={() => window.history.back()} className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all">
          Back
        </button>
      </header>

      <main ref={chatRef} className="flex-grow pt-24 pb-32 max-w-5xl mx-auto px-6 w-full overflow-y-auto custom-scrollbar">
        <div className="flex flex-col gap-6">
          {messages.map((msg, i) => (
            <ChatBubble key={msg.id || i} role={msg.role} content={msg.content} name="Analyzer" />
          ))}
          {isTyping && (
             <div className="flex gap-4 max-w-[80%] opacity-40">
               <div className="flex-shrink-0 w-10 h-10 rounded-full bg-tertiary/20 flex items-center justify-center">
                 <span className="material-symbols-outlined text-tertiary">analytics</span>
               </div>
               <div className="bg-surface-container-low/40 p-4 rounded-2xl rounded-tl-none italic text-sm">
                 Analyzer is processing...
               </div>
             </div>
          )}
        </div>
      </main>

      <footer className="fixed bottom-0 w-full p-8 z-50">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSend={handleSend} disabled={isTyping} placeholder="Ask the analyzer anything..." />
        </div>
      </footer>
    </div>
  );
}

import { useState } from 'react';

export default function ChatInput({ onSend, disabled, placeholder = 'Type your message...', variant = 'roleplay' }) {
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!message.trim() || disabled) return;
    onSend(message.trim());
    setMessage('');
  }

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <div className="absolute inset-0 bg-primary/5 blur-xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity" />
      <div className="relative flex items-center bg-slate-950/60 backdrop-blur-3xl border border-white/10 rounded-full p-2 pl-8 shadow-2xl glass-inner-glow">
        {variant === 'coaching' && (
          <button type="button" className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">attach_file</span>
          </button>
        )}
        <input
          className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-slate-500 font-medium py-3"
          placeholder={placeholder}
          type="text"
          value={message}
          onChange={e => setMessage(e.target.value)}
          disabled={disabled}
        />
        <div className="flex items-center gap-2 pr-2">
          <button type="button" className="w-12 h-12 flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">mic</span>
          </button>
          <button
            type="submit"
            disabled={disabled || !message.trim()}
            className="bg-gradient-to-br from-primary to-primary-container text-on-primary-container w-12 h-12 flex items-center justify-center rounded-full shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-40 disabled:hover:scale-100"
          >
            <span className="material-symbols-outlined font-bold">arrow_upward</span>
          </button>
        </div>
      </div>
    </form>
  );
}

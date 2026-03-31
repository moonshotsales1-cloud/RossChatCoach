export default function ChatBubble({ role, content, name, avatarUrl, type = 'roleplay' }) {
  const isRep = role === 'rep';
  const isCoach = role === 'coach';

  if (isRep) {
    return (
      <div className="flex gap-4 max-w-[80%] ml-auto flex-row-reverse group">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-surface-bright flex items-center justify-center border border-outline-variant shadow-xl">
            <span className="material-symbols-outlined text-on-surface">person</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 items-end">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mr-1">You</span>
          <div className="bg-surface-container-highest/60 backdrop-blur-xl rounded-2xl rounded-tr-none p-5 border border-outline-variant/30 text-on-surface leading-relaxed glass-inner-glow">
            {content}
          </div>
        </div>
      </div>
    );
  }

  if (isCoach) {
    return (
      <div className="flex gap-4 max-w-[85%] md:max-w-[70%] items-start">
        <div className="w-10 h-10 rounded-xl flex-shrink-0 coach-bubble flex items-center justify-center shadow-lg shadow-secondary/20">
          <span className="material-symbols-outlined text-secondary text-xl" style={{ fontVariationSettings: "'FILL' 0" }}>psychology</span>
        </div>
        <div className="coach-bubble p-5 rounded-2xl rounded-tl-none space-y-3">
          <p className="text-on-surface leading-relaxed" dangerouslySetInnerHTML={{ __html: content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
        </div>
      </div>
    );
  }

  // Prospect bubble
  return (
    <div className="flex gap-4 max-w-[80%] group">
      <div className="flex-shrink-0">
        <div className="w-10 h-10 rounded-full border-2 border-primary/30 overflow-hidden shadow-lg shadow-primary/10 flex items-center justify-center bg-surface-container-highest">
          {avatarUrl ? (
            <img alt={name} className="w-full h-full object-cover" src={avatarUrl} />
          ) : (
            <span className="material-symbols-outlined text-primary text-lg">smart_toy</span>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold text-primary/60 uppercase tracking-widest ml-1">{name || 'Prospect'}</span>
        <div className="bg-primary/10 backdrop-blur-xl rounded-2xl rounded-tl-none p-5 border border-primary/20 text-on-surface leading-relaxed glass-inner-glow">
          {content}
        </div>
      </div>
    </div>
  );
}

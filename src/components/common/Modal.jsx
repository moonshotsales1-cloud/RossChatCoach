export default function Modal({ isOpen, onClose, children, title }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass-card rounded-lg p-8 max-w-md w-full shadow-2xl border border-white/10">
        {title && <h3 className="text-xl font-bold mb-6">{title}</h3>}
        {children}
      </div>
    </div>
  );
}

import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/scenarios', label: 'Coach' },
  { to: '/history', label: 'Sessions' },
];

export default function TopNavBar() {
  const location = useLocation();

  function isActive(path) {
    if (path === '/scenarios') {
      return ['/scenarios', '/roleplay', '/analysis', '/coaching'].some(p => location.pathname.startsWith(p));
    }
    return location.pathname.startsWith(path);
  }

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/40 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(129,236,255,0.05)] flex justify-between items-center px-8 h-20">
      <div className="flex items-center gap-8">
        <Link to="/dashboard" className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-600 font-['Inter']">
          Ross AI
        </Link>
        <div className="hidden md:flex gap-6">
          {NAV_LINKS.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-['Inter'] tracking-tight font-bold transition-colors ${
                isActive(link.to)
                  ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="material-symbols-outlined text-slate-400 hover:text-cyan-400 transition-all">
          notifications
        </button>
        <Link to="/settings" className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant overflow-hidden flex items-center justify-center">
          <span className="material-symbols-outlined text-on-surface-variant">person</span>
        </Link>
      </div>
    </nav>
  );
}

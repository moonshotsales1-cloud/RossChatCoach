import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/dashboard', icon: 'grid_view', label: 'Dashboard' },
  { to: '/history', icon: 'insights', label: 'Analytics' },
  { to: '/scenarios', icon: 'fitness_center', label: 'Train' },
  { to: '/history', icon: 'book_2', label: 'History' },
];

const BOTTOM_ITEMS = [
  { to: '/settings', icon: 'settings', label: 'Settings' },
];

export default function SideNavBar() {
  const location = useLocation();

  function isActive(path) {
    if (path === '/scenarios') {
      return ['/scenarios', '/roleplay', '/analysis', '/coaching'].some(p => location.pathname.startsWith(p));
    }
    return location.pathname.startsWith(path);
  }

  return (
    <aside className="hidden md:flex fixed left-4 top-24 bottom-4 w-20 rounded-3xl bg-slate-900/60 backdrop-blur-2xl border border-white/5 shadow-2xl shadow-cyan-500/10 flex-col items-center py-8 gap-8 z-40">
      <div className="flex flex-col items-center gap-8">
        {NAV_ITEMS.map((item, i) => (
          <Link
            key={i}
            to={item.to}
            className={`p-3 hover:scale-110 transition-transform cursor-pointer ${
              isActive(item.to)
                ? 'bg-cyan-500/20 text-cyan-400 rounded-2xl shadow-[0_0_15px_rgba(129,236,255,0.3)]'
                : 'text-slate-500 hover:text-cyan-300'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
          </Link>
        ))}
      </div>
      <div className="mt-auto flex flex-col items-center gap-6">
        {BOTTOM_ITEMS.map((item, i) => (
          <Link
            key={i}
            to={item.to}
            className={`p-3 hover:scale-110 transition-transform cursor-pointer ${
              location.pathname.startsWith(item.to)
                ? 'bg-cyan-500/20 text-cyan-400 rounded-2xl shadow-[0_0_15px_rgba(129,236,255,0.3)]'
                : 'text-slate-500 hover:text-cyan-300'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
          </Link>
        ))}
        <div className="text-slate-500 hover:text-cyan-300 p-3 hover:scale-110 transition-transform cursor-pointer">
          <span className="material-symbols-outlined">help</span>
        </div>
      </div>
    </aside>
  );
}

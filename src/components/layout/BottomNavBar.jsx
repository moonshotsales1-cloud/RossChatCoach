import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/dashboard', icon: 'home', label: 'Home' },
  { to: '/scenarios', icon: 'psychology', label: 'Coach' },
  { to: '/history', icon: 'leaderboard', label: 'Stats' },
  { to: '/settings', icon: 'menu', label: 'Menu' },
];

export default function BottomNavBar() {
  const location = useLocation();

  function isActive(path) {
    if (path === '/scenarios') {
      return ['/scenarios', '/roleplay', '/analysis', '/coaching'].some(p => location.pathname.startsWith(p));
    }
    return location.pathname.startsWith(path);
  }

  return (
    <nav className="md:hidden fixed bottom-0 w-full rounded-t-[3rem] z-50 bg-slate-950/80 backdrop-blur-lg border-t border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] flex justify-around items-end px-6 pb-6 h-20">
      {NAV_ITEMS.map((item, i) => (
        <Link
          key={i}
          to={item.to}
          className={`flex flex-col items-center justify-center active:opacity-80 active:scale-90 transition-all ${
            isActive(item.to)
              ? 'bg-gradient-to-br from-cyan-400 to-blue-600 text-white rounded-full w-14 h-14 -mt-8 shadow-lg shadow-cyan-500/40'
              : 'text-slate-400 pb-2'
          }`}
        >
          <span className="material-symbols-outlined" style={isActive(item.to) ? { fontVariationSettings: "'FILL' 1" } : {}}>
            {item.icon}
          </span>
          <span className="font-['Inter'] text-[10px] font-bold tracking-widest uppercase">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

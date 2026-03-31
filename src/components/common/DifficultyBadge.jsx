import { DIFFICULTY_CONFIG } from '../../utils/constants';

export default function DifficultyBadge({ difficulty }) {
  const config = DIFFICULTY_CONFIG[difficulty] || DIFFICULTY_CONFIG.medium;
  return (
    <div className={`px-3 py-1 ${config.bg} border ${config.border} rounded-full`}>
      <span className={`text-[10px] font-bold ${config.text} uppercase tracking-widest`}>{config.label}</span>
    </div>
  );
}

import { getScoreGradient, getScoreGlow } from '../../utils/scoreColor';

export default function ProgressBar({ label, value, className = '' }) {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex justify-between text-sm font-medium">
        <span className="text-on-surface">{label}</span>
        <span className={value >= 70 ? 'text-primary' : 'text-secondary'}>{value}%</span>
      </div>
      <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${getScoreGradient(value)} rounded-full ${getScoreGlow(value)}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

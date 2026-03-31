import { getScoreColor } from '../../utils/scoreColor';

export default function ScoreRing({ score, size = 64, strokeWidth = 4, className = '' }) {
  const radius = (size / 2) - strokeWidth - 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const cx = size / 2;
  const cy = size / 2;
  const glowColor = score >= 70 ? '#81ecff' : '#fe7e4f';
  const strokeColor = score >= 70 ? '#81ecff' : '#fe7e4f';

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg className="w-full h-full transform -rotate-90">
        <circle
          className="text-surface-container-high"
          cx={cx}
          cy={cy}
          fill="transparent"
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={cx}
          cy={cy}
          fill="transparent"
          r={radius}
          stroke={strokeColor}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          strokeWidth={strokeWidth}
          style={{ filter: `drop-shadow(0 0 4px ${glowColor})` }}
        />
      </svg>
      <span className={`absolute text-sm font-bold ${getScoreColor(score)}`}>{score}</span>
    </div>
  );
}

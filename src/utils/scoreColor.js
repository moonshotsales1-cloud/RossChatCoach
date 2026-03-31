export function getScoreColor(score) {
  if (score >= 70) return 'text-primary';
  return 'text-secondary';
}

export function getScoreGradient(score) {
  if (score >= 70) return 'from-primary to-primary-container';
  return 'from-secondary to-secondary-dim';
}

export function getScoreGlow(score) {
  if (score >= 70) return 'neon-glow-cyan';
  return 'neon-glow-coral';
}

interface ScoreBadgeProps {
  score: number | null;
  size?: 'sm' | 'md' | 'lg';
}

export default function ScoreBadge({ score, size = 'md' }: ScoreBadgeProps) {
  if (score === null) return <span className="text-slate-500">—</span>;

  const color = score >= 71 ? '#10B981' : score >= 41 ? '#F59E0B' : '#EF4444';
  const sizes = { sm: 'text-lg font-bold', md: 'text-3xl font-black', lg: 'text-6xl font-black' };

  return <span className={sizes[size]} style={{ color }}>{score}</span>;
}

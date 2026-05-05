import { useEffect, useState } from 'react';
import { Calendar, Star, Target, TrendingUp, Activity } from 'lucide-react';
import { api } from '../lib/api';
import { useAuth } from '../hooks/useAuth';
import type { Checkin, SessionCompletion } from '../types';
import Card from '../components/ui/Card';
import ScoreBadge from '../components/ui/ScoreBadge';
import Spinner from '../components/ui/Spinner';
import ReadinessTrendChart from '../components/charts/ReadinessTrendChart';

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function formatRelativeDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays} days ago`;
}

function StarRating({ rating }: { rating: number | null }) {
  if (rating === null) return <span className="text-slate-600 text-xs">No rating</span>;
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          className="w-3.5 h-3.5"
          fill={rating >= star ? '#F59E0B' : 'transparent'}
          style={{ color: rating >= star ? '#F59E0B' : '#475569' }}
        />
      ))}
    </div>
  );
}

export default function AthleteProfile() {
  const { user } = useAuth();
  const [trendData, setTrendData] = useState<{ date: string; score: number }[]>([]);
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [completions, setCompletions] = useState<SessionCompletion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [historyRes, completionsRes] = await Promise.all([
          api.checkins.history(30),
          api.sessions.completions(),
        ]);

        const completed = historyRes.checkins.filter(c => c.completedAt !== null && c.readinessScore !== null);
        setCheckins(completed);

        const scores = completed
          .map(c => ({ date: c.date, score: c.readinessScore as number }))
          .reverse();
        setTrendData(scores);

        setCompletions(completionsRes.completions);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <Spinner className="w-8 h-8" />
      </div>
    );
  }

  // Stats
  const avgScore = checkins.length > 0
    ? Math.round(checkins.reduce((sum, c) => sum + (c.readinessScore ?? 0), 0) / checkins.length)
    : null;

  const thisMonth = new Date();
  thisMonth.setDate(1);
  const monthlyCompletions = completions.filter(c => new Date(c.completedAt) >= thisMonth);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">My Profile</h1>
          <p className="text-slate-400 text-sm mt-1">30-day performance history</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold">
            {user?.name[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-slate-100 font-semibold">{user?.name}</p>
            <p className="text-slate-500 text-sm capitalize">
              {user?.sport ? `${user.sport}${user.position ? ` · ${user.position}` : ''}` : user?.role}
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-lg text-sm text-red-400 border border-red-900/40" style={{ background: '#2d1515' }}>
          {error}
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-slate-500 uppercase tracking-wider">Avg Score</span>
          </div>
          <ScoreBadge score={avgScore} size="md" />
          <p className="text-xs text-slate-600 mt-1">30 days</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-green-400" />
            <span className="text-xs text-slate-500 uppercase tracking-wider">Check-ins</span>
          </div>
          <p className="text-2xl font-black text-slate-100">{checkins.length}</p>
          <p className="text-xs text-slate-600 mt-1">30 days</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-yellow-400" />
            <span className="text-xs text-slate-500 uppercase tracking-wider">Sessions</span>
          </div>
          <p className="text-2xl font-black text-slate-100">{completions.length}</p>
          <p className="text-xs text-slate-600 mt-1">total</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-slate-500 uppercase tracking-wider">This Month</span>
          </div>
          <p className="text-2xl font-black text-slate-100">{monthlyCompletions.length}</p>
          <p className="text-xs text-slate-600 mt-1">sessions</p>
        </Card>
      </div>

      {/* 30-day trend chart */}
      <Card>
        <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">30-Day Readiness Trend</p>
        {trendData.length > 0 ? (
          <ReadinessTrendChart data={trendData} />
        ) : (
          <div className="flex items-center justify-center h-32 text-slate-600 text-sm">
            No check-in data yet
          </div>
        )}
      </Card>

      {/* Recent check-ins */}
      <Card>
        <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Recent Check-Ins</p>
        {checkins.length === 0 ? (
          <p className="text-slate-600 text-sm">No check-ins yet</p>
        ) : (
          <div className="space-y-4">
            {checkins.slice(0, 10).map(checkin => (
              <div
                key={checkin.id}
                className="flex items-start gap-4 pb-4 border-b border-slate-800 last:border-0 last:pb-0"
              >
                <div className="flex-shrink-0 pt-0.5">
                  <ScoreBadge score={checkin.readinessScore} size="sm" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-300">{formatDate(checkin.date)}</span>
                    <span className="text-xs text-slate-600">{formatRelativeDate(checkin.date)}</span>
                  </div>
                  {checkin.summary && (
                    <p className="text-slate-400 text-xs leading-relaxed mb-2 line-clamp-2">{checkin.summary}</p>
                  )}
                  {checkin.themes && checkin.themes.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {checkin.themes.map(theme => (
                        <span
                          key={theme}
                          className="px-2 py-0.5 rounded-full text-xs border border-slate-700 text-slate-500"
                          style={{ background: '#252836' }}
                        >
                          {theme}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Session history */}
      <Card>
        <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Session History</p>
        {completions.length === 0 ? (
          <p className="text-slate-600 text-sm">No sessions completed yet</p>
        ) : (
          <div className="space-y-3">
            {completions.slice(0, 15).map(completion => (
              <div
                key={completion.id}
                className="flex items-center justify-between py-3 border-b border-slate-800 last:border-0"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate">
                    {completion.session?.title || `Session #${completion.sessionId}`}
                  </p>
                  <p className="text-xs text-slate-600">
                    {formatDate(completion.completedAt)} · {formatRelativeDate(completion.completedAt)}
                  </p>
                </div>
                <StarRating rating={completion.rating} />
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

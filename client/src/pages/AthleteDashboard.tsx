import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, BookOpen, TrendingUp, ChevronRight, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { api } from '../lib/api';
import { useAuth } from '../hooks/useAuth';
import type { Checkin, Session } from '../types';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ScoreBadge from '../components/ui/ScoreBadge';
import Spinner from '../components/ui/Spinner';

function getTimeOfDay(): string {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}

function getScoreLabel(score: number | null): string {
  if (score === null) return 'No check-in yet';
  if (score >= 71) return 'High Readiness';
  if (score >= 41) return 'Moderate Readiness';
  return 'Low Readiness';
}

function getScoreDesc(score: number | null): string {
  if (score === null) return '';
  if (score >= 71) return "You're in a great mental state. Push hard today.";
  if (score >= 41) return 'Moderate readiness. Stay focused and manage your energy.';
  return 'Low readiness detected. Consider recovery-focused training.';
}

function MiniTrendChart({ data }: { data: { date: string; score: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={120}>
      <LineChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
        <XAxis
          dataKey="date"
          tickFormatter={(d: string) => {
            const dt = new Date(d);
            return `${dt.getMonth() + 1}/${dt.getDate()}`;
          }}
          tick={{ fill: '#64748b', fontSize: 10 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ background: '#252836', border: '1px solid #374151', borderRadius: 8 }}
          labelStyle={{ color: '#94a3b8' }}
          formatter={(v: number) => [v, 'Score']}
          labelFormatter={(d: string) => {
            const dt = new Date(d);
            return `${dt.getMonth() + 1}/${dt.getDate()}`;
          }}
        />
        <Line
          type="monotone"
          dataKey="score"
          stroke="#3B82F6"
          strokeWidth={2}
          dot={{ fill: '#3B82F6', r: 3, strokeWidth: 0 }}
          activeDot={{ r: 5, fill: '#3B82F6' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default function AthleteDashboard() {
  const { user } = useAuth();
  const [checkin, setCheckin] = useState<Checkin | null>(null);
  const [trendData, setTrendData] = useState<{ date: string; score: number }[]>([]);
  const [recommendedSession, setRecommendedSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [todayRes, historyRes] = await Promise.all([
          api.checkins.today(),
          api.checkins.history(7),
        ]);
        setCheckin(todayRes.checkin);

        const scores = historyRes.checkins
          .filter(c => c.readinessScore !== null && c.completedAt !== null)
          .map(c => ({ date: c.date, score: c.readinessScore as number }))
          .reverse();
        setTrendData(scores);

        if (todayRes.checkin?.recommendedSessionType) {
          const sessionsRes = await api.sessions.list();
          const match =
            sessionsRes.sessions.find(
              s => s.type.toLowerCase() === todayRes.checkin!.recommendedSessionType!.toLowerCase()
            ) || sessionsRes.sessions[0];
          if (match) setRecommendedSession(match);
        }
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load dashboard');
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

  const todayCheckinDone = checkin !== null && checkin.completedAt !== null;
  const score = checkin?.readinessScore ?? null;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100">
          Good {getTimeOfDay()}, {user?.name?.split(' ')[0]}
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-lg text-sm text-red-400 border border-red-900/40" style={{ background: '#2d1515' }}>
          {error}
        </div>
      )}

      {/* Main grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Today's readiness */}
        <Card className="flex flex-col">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Today's Readiness</p>
              <p className="text-xs text-slate-500 mt-0.5">{getScoreLabel(score)}</p>
            </div>
            <Zap className="w-5 h-5 text-slate-600" />
          </div>

          {todayCheckinDone ? (
            <>
              <div className="flex items-end gap-3 mb-3">
                <ScoreBadge score={score} size="lg" />
                <span className="text-slate-500 text-sm mb-2">/ 100</span>
              </div>
              <p className="text-slate-400 text-sm mb-4">{getScoreDesc(score)}</p>

              {checkin.themes && checkin.themes.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {checkin.themes.map(theme => (
                    <span
                      key={theme}
                      className="px-2.5 py-1 rounded-full text-xs font-medium border border-slate-700 text-slate-300"
                      style={{ background: '#252836' }}
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              )}

              <Link to="/checkin" className="text-xs text-blue-400 hover:text-blue-300 mt-auto">
                View check-in details →
              </Link>
            </>
          ) : (
            <div className="flex flex-col items-start mt-2">
              <div className="flex items-end gap-3 mb-4">
                <ScoreBadge score={null} size="lg" />
              </div>
              <p className="text-slate-400 text-sm mb-5">
                Complete your daily mental check-in to get your readiness score.
              </p>
              <Link to="/checkin">
                <Button size="lg">
                  <MessageSquare className="w-4 h-4" />
                  Start Check-In
                </Button>
              </Link>
            </div>
          )}
        </Card>

        {/* 7-day trend */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">7-Day Trend</p>
              <p className="text-xs text-slate-500 mt-0.5">Readiness over last week</p>
            </div>
            <TrendingUp className="w-5 h-5 text-slate-600" />
          </div>
          {trendData.length > 0 ? (
            <MiniTrendChart data={trendData} />
          ) : (
            <div className="flex items-center justify-center h-24 text-slate-600 text-sm">
              No data yet — complete your first check-in
            </div>
          )}
        </Card>
      </div>

      {/* Recommended session */}
      {todayCheckinDone && recommendedSession && (
        <Card>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-blue-400 uppercase tracking-wider mb-2">Recommended for You</p>
              <h3 className="text-lg font-bold text-slate-100 mb-1">{recommendedSession.title}</h3>
              <p className="text-slate-400 text-sm mb-1">{recommendedSession.description}</p>
              <p className="text-xs text-slate-500">{recommendedSession.durationMinutes} min · {recommendedSession.type}</p>
            </div>
            <Link to={`/sessions/${recommendedSession.id}`} className="flex-shrink-0">
              <Button size="md">
                Start Session
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </Card>
      )}

      {/* Check-in summary if done */}
      {todayCheckinDone && checkin.summary && (
        <Card>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">Today's Summary</p>
          <p className="text-slate-300 text-sm leading-relaxed">{checkin.summary}</p>
        </Card>
      )}

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-4">
        <Link to="/sessions">
          <Card className="p-4 hover:border-slate-600 transition-colors cursor-pointer group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: '#252836' }}>
                <BookOpen className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-100 group-hover:text-blue-400 transition-colors">
                  Session Library
                </p>
                <p className="text-xs text-slate-500">Browse all sessions</p>
              </div>
            </div>
          </Card>
        </Link>
        <Link to="/profile">
          <Card className="p-4 hover:border-slate-600 transition-colors cursor-pointer group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: '#252836' }}>
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-100 group-hover:text-green-400 transition-colors">
                  My Progress
                </p>
                <p className="text-xs text-slate-500">View 30-day history</p>
              </div>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  );
}

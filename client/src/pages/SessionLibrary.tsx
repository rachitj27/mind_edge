import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle, ChevronRight, Brain, Target, Wind, Zap, Shield, Activity } from 'lucide-react';
import { api } from '../lib/api';
import type { Session, SessionCompletion } from '../types';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';

const SESSION_ICONS: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  'breathing': Wind,
  'visualization': Brain,
  'focus': Target,
  'activation': Zap,
  'confidence': Shield,
  'recovery': Activity,
};

const SESSION_COLORS: Record<string, string> = {
  'breathing': '#10B981',
  'visualization': '#3B82F6',
  'focus': '#F59E0B',
  'activation': '#EF4444',
  'confidence': '#8B5CF6',
  'recovery': '#06B6D4',
};

function getSessionIcon(type: string) {
  const key = type.toLowerCase();
  return SESSION_ICONS[key] || Brain;
}

function getSessionColor(type: string) {
  const key = type.toLowerCase();
  return SESSION_COLORS[key] || '#3B82F6';
}

export default function SessionLibrary() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [completions, setCompletions] = useState<SessionCompletion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [sessionsRes, completionsRes] = await Promise.all([
          api.sessions.list(),
          api.sessions.completions(),
        ]);
        setSessions(sessionsRes.sessions);
        setCompletions(completionsRes.completions);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load sessions');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const completedSessionIds = new Set(completions.map(c => c.sessionId));

  const isCompletedToday = (sessionId: number) => {
    const today = new Date().toISOString().split('T')[0];
    return completions.some(
      c => c.sessionId === sessionId && c.completedAt.startsWith(today)
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <Spinner className="w-8 h-8" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-100">Session Library</h1>
        <p className="text-slate-400 text-sm mt-1">
          Mental performance training sessions — {sessions.length} available
        </p>
      </div>

      {error && (
        <div className="mb-6 px-4 py-3 rounded-lg text-sm text-red-400 border border-red-900/40" style={{ background: '#2d1515' }}>
          {error}
        </div>
      )}

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl border border-slate-800 p-4" style={{ background: '#1A1D27' }}>
          <p className="text-2xl font-black text-slate-100">{sessions.length}</p>
          <p className="text-xs text-slate-500 mt-0.5">Total Sessions</p>
        </div>
        <div className="rounded-xl border border-slate-800 p-4" style={{ background: '#1A1D27' }}>
          <p className="text-2xl font-black text-green-400">{completedSessionIds.size}</p>
          <p className="text-xs text-slate-500 mt-0.5">Sessions Tried</p>
        </div>
        <div className="rounded-xl border border-slate-800 p-4" style={{ background: '#1A1D27' }}>
          <p className="text-2xl font-black text-blue-400">{completions.length}</p>
          <p className="text-xs text-slate-500 mt-0.5">Total Completions</p>
        </div>
      </div>

      {/* Session grid */}
      {sessions.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          No sessions available
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sessions
            .sort((a, b) => a.orderIndex - b.orderIndex)
            .map(session => {
              const Icon = getSessionIcon(session.type);
              const color = getSessionColor(session.type);
              const completedToday = isCompletedToday(session.id);
              const everCompleted = completedSessionIds.has(session.id);

              return (
                <Card key={session.id} className="flex flex-col hover:border-slate-600 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${color}20` }}
                      >
                        <Icon className="w-5 h-5" style={{ color }} />
                      </div>
                      <div>
                        <p
                          className="text-xs font-semibold uppercase tracking-wider"
                          style={{ color }}
                        >
                          {session.type}
                        </p>
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <Clock className="w-3 h-3" />
                          <span className="text-xs">{session.durationMinutes} min</span>
                        </div>
                      </div>
                    </div>
                    {completedToday && (
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border border-green-900/40" style={{ background: '#0d2318', color: '#10B981' }}>
                        <CheckCircle className="w-3 h-3" />
                        Done today
                      </div>
                    )}
                    {!completedToday && everCompleted && (
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border border-slate-700" style={{ background: '#252836', color: '#64748b' }}>
                        <CheckCircle className="w-3 h-3" />
                        Completed
                      </div>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-slate-100 mb-2">{session.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">{session.description}</p>

                  <Link to={`/sessions/${session.id}`}>
                    <Button
                      variant={completedToday ? 'secondary' : 'primary'}
                      className="w-full"
                    >
                      {completedToday ? 'View Session' : 'Start Session'}
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </Card>
              );
            })}
        </div>
      )}
    </div>
  );
}

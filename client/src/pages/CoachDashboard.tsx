import { useEffect, useState, useCallback } from 'react';
import { Copy, Check, Users, AlertTriangle, X, Calendar, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { api } from '../lib/api';
import type { AthleteSummary, Checkin, SessionCompletion, Team, User } from '../types';
import Card from '../components/ui/Card';
import ScoreBadge from '../components/ui/ScoreBadge';
import Spinner from '../components/ui/Spinner';
import Button from '../components/ui/Button';
import SparklineChart from '../components/charts/SparklineChart';
import ReadinessTrendChart from '../components/charts/ReadinessTrendChart';

function formatRelativeDate(dateStr: string | null): string {
  if (!dateStr) return 'Never';
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays}d ago`;
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function StarRating({ rating }: { rating: number | null }) {
  if (rating === null) return <span className="text-slate-600 text-xs">—</span>;
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          className="w-3 h-3"
          fill={rating >= star ? '#F59E0B' : 'transparent'}
          style={{ color: rating >= star ? '#F59E0B' : '#475569' }}
        />
      ))}
    </div>
  );
}

interface AthleteModalProps {
  athleteId: number;
  onClose: () => void;
}

function AthleteModal({ athleteId, onClose }: AthleteModalProps) {
  const [athlete, setAthlete] = useState<User | null>(null);
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [completions, setCompletions] = useState<SessionCompletion[]>([]);
  const [trendData, setTrendData] = useState<{ date: string; score: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAllCheckins, setShowAllCheckins] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [detailRes, readinessRes] = await Promise.all([
          api.athletes.get(athleteId),
          api.athletes.readiness(athleteId, 30),
        ]);
        setAthlete(detailRes.athlete);
        setCheckins(detailRes.recentCheckins.filter(c => c.completedAt !== null));
        setCompletions(detailRes.completions);
        setTrendData(readinessRes.scores);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load athlete data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [athleteId]);

  const displayedCheckins = showAllCheckins ? checkins : checkins.slice(0, 5);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] rounded-2xl border border-slate-700 overflow-hidden flex flex-col"
        style={{ background: '#1A1D27' }}
      >
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 flex-shrink-0">
          {loading ? (
            <div className="flex items-center gap-3">
              <Spinner className="w-5 h-5" />
              <span className="text-slate-400 text-sm">Loading...</span>
            </div>
          ) : athlete ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                {athlete.name[0]?.toUpperCase()}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-100">{athlete.name}</h3>
                <p className="text-xs text-slate-500">
                  {athlete.sport ? `${athlete.sport}${athlete.position ? ` · ${athlete.position}` : ''}` : 'Athlete'}
                </p>
              </div>
            </div>
          ) : null}
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal body */}
        <div className="flex-1 overflow-auto p-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Spinner className="w-8 h-8" />
            </div>
          ) : error ? (
            <p className="text-red-400 text-sm">{error}</p>
          ) : (
            <div className="space-y-6">
              {/* 30-day trend */}
              <div>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
                  30-Day Readiness Trend
                </p>
                {trendData.length > 0 ? (
                  <ReadinessTrendChart data={trendData} />
                ) : (
                  <div className="flex items-center justify-center h-24 text-slate-600 text-sm rounded-xl border border-slate-800" style={{ background: '#252836' }}>
                    No readiness data available
                  </div>
                )}
              </div>

              {/* Recent check-ins */}
              <div>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
                  Recent Check-Ins ({checkins.length})
                </p>
                {checkins.length === 0 ? (
                  <p className="text-slate-600 text-sm">No check-ins yet</p>
                ) : (
                  <div className="space-y-3">
                    {displayedCheckins.map(checkin => (
                      <div
                        key={checkin.id}
                        className="rounded-xl border border-slate-800 p-4"
                        style={{ background: '#252836' }}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <ScoreBadge score={checkin.readinessScore} size="sm" />
                            <span className="text-xs text-slate-500">{formatDate(checkin.date)}</span>
                          </div>
                          {checkin.themes && checkin.themes.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 justify-end">
                              {checkin.themes.slice(0, 3).map(theme => (
                                <span
                                  key={theme}
                                  className="px-2 py-0.5 rounded-full text-xs border border-slate-700 text-slate-500"
                                  style={{ background: '#1A1D27' }}
                                >
                                  {theme}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        {checkin.summary && (
                          <p className="text-slate-400 text-xs leading-relaxed">{checkin.summary}</p>
                        )}
                      </div>
                    ))}
                    {checkins.length > 5 && (
                      <button
                        onClick={() => setShowAllCheckins(!showAllCheckins)}
                        className="flex items-center gap-1.5 text-blue-400 text-xs hover:text-blue-300 transition-colors"
                      >
                        {showAllCheckins ? (
                          <>Show less <ChevronUp className="w-3.5 h-3.5" /></>
                        ) : (
                          <>Show {checkins.length - 5} more <ChevronDown className="w-3.5 h-3.5" /></>
                        )}
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Session completions */}
              <div>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
                  Session History ({completions.length})
                </p>
                {completions.length === 0 ? (
                  <p className="text-slate-600 text-sm">No sessions completed yet</p>
                ) : (
                  <div className="space-y-2">
                    {completions.slice(0, 8).map(c => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between py-2.5 border-b border-slate-800 last:border-0"
                      >
                        <div>
                          <p className="text-sm text-slate-300">{c.session?.title || `Session #${c.sessionId}`}</p>
                          <p className="text-xs text-slate-600">{formatDate(c.completedAt)}</p>
                        </div>
                        <StarRating rating={c.rating} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CoachDashboard() {
  const [athletes, setAthletes] = useState<AthleteSummary[]>([]);
  const [team, setTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedAthleteId, setSelectedAthleteId] = useState<number | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [creatingTeam, setCreatingTeam] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [showCreateTeam, setShowCreateTeam] = useState(false);

  const load = useCallback(async () => {
    try {
      const [athletesRes, teamRes] = await Promise.all([
        api.athletes.list(),
        api.teams.my(),
      ]);
      setAthletes(athletesRes.athletes);
      setTeam(teamRes.team);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load roster');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleCopyCode = async () => {
    if (!team) return;
    try {
      await navigator.clipboard.writeText(team.joinCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleCreateTeam = async () => {
    if (!teamName.trim()) return;
    setCreatingTeam(true);
    try {
      const res = await api.teams.create(teamName.trim());
      setTeam(res.team);
      setShowCreateTeam(false);
      setTeamName('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to create team');
    } finally {
      setCreatingTeam(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <Spinner className="w-8 h-8" />
      </div>
    );
  }

  const athletesWithScore = athletes.filter(a => a.todayScore !== null);
  const teamAvgScore = athletesWithScore.length > 0
    ? Math.round(athletesWithScore.reduce((sum, a) => sum + (a.todayScore ?? 0), 0) / athletesWithScore.length)
    : null;

  const alertAthletes = athletes.filter(a => a.alert);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {selectedAthleteId !== null && (
        <AthleteModal
          athleteId={selectedAthleteId}
          onClose={() => setSelectedAthleteId(null)}
        />
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Coach Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {team ? (
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700" style={{ background: '#1A1D27' }}>
            <div>
              <p className="text-xs text-slate-500">Team Code</p>
              <p className="text-sm font-mono font-bold text-slate-100">{team.joinCode}</p>
            </div>
            <button
              onClick={handleCopyCode}
              className="ml-2 p-1.5 rounded-lg hover:bg-slate-700 transition-colors text-slate-400 hover:text-slate-200"
            >
              {copiedCode ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        ) : (
          <div>
            {!showCreateTeam ? (
              <Button onClick={() => setShowCreateTeam(true)}>Create Team</Button>
            ) : (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={teamName}
                  onChange={e => setTeamName(e.target.value)}
                  placeholder="Team name"
                  className="px-3 py-2 rounded-lg text-sm text-slate-100 placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-blue-500"
                  style={{ background: '#252836' }}
                  onKeyDown={e => e.key === 'Enter' && handleCreateTeam()}
                />
                <Button onClick={handleCreateTeam} loading={creatingTeam} size="sm">Create</Button>
                <Button variant="ghost" size="sm" onClick={() => setShowCreateTeam(false)}>Cancel</Button>
              </div>
            )}
          </div>
        )}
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
            <Users className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-slate-500 uppercase tracking-wider">Athletes</span>
          </div>
          <p className="text-2xl font-black text-slate-100">{athletes.length}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-green-400" />
            <span className="text-xs text-slate-500 uppercase tracking-wider">Checked In</span>
          </div>
          <p className="text-2xl font-black text-slate-100">{athletesWithScore.length}</p>
          <p className="text-xs text-slate-600 mt-0.5">today</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Team Avg</span>
          </div>
          <ScoreBadge score={teamAvgScore} size="md" />
          <p className="text-xs text-slate-600 mt-0.5">readiness</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-xs text-slate-500 uppercase tracking-wider">Alerts</span>
          </div>
          <p className="text-2xl font-black" style={{ color: alertAthletes.length > 0 ? '#EF4444' : '#64748b' }}>
            {alertAthletes.length}
          </p>
        </Card>
      </div>

      {/* Alert banner */}
      {alertAthletes.length > 0 && (
        <div className="flex items-start gap-3 px-4 py-3 rounded-xl border border-red-900/40" style={{ background: '#2d1515' }}>
          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-400 text-sm font-medium">Athletes need attention</p>
            <p className="text-red-500/70 text-xs mt-0.5">
              {alertAthletes.map(a => a.name).join(', ')} {alertAthletes.length === 1 ? 'has' : 'have'} low readiness scores.
            </p>
          </div>
        </div>
      )}

      {/* Roster table */}
      <Card className="p-0 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800">
          <h2 className="text-sm font-semibold text-slate-300">Athlete Roster</h2>
        </div>

        {athletes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-6">
            <Users className="w-10 h-10 text-slate-700 mb-3" />
            <p className="text-slate-400 font-medium mb-1">No athletes yet</p>
            {team ? (
              <p className="text-slate-600 text-sm">
                Share your team code <span className="font-mono text-blue-400">{team.joinCode}</span> with athletes to join.
              </p>
            ) : (
              <p className="text-slate-600 text-sm">Create a team first to get a join code.</p>
            )}
          </div>
        ) : (
          <>
            {/* Table header */}
            <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr_80px] gap-4 px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-800">
              <span>Athlete</span>
              <span>Readiness Today</span>
              <span>7-Day Trend</span>
              <span>Last Check-In</span>
              <span>Status</span>
            </div>

            {/* Table rows */}
            <div className="divide-y divide-slate-800">
              {athletes.map(athlete => (
                <button
                  key={athlete.id}
                  onClick={() => setSelectedAthleteId(athlete.id)}
                  className="w-full text-left px-6 py-4 hover:bg-slate-800/50 transition-colors"
                >
                  {/* Mobile layout */}
                  <div className="md:hidden flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {athlete.name[0]?.toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200">{athlete.name}</p>
                        <p className="text-xs text-slate-500">{formatRelativeDate(athlete.lastCheckinDate)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {athlete.alert && (
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                      )}
                      <ScoreBadge score={athlete.todayScore} size="sm" />
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr_80px] gap-4 items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {athlete.name[0]?.toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200">{athlete.name}</p>
                        <p className="text-xs text-slate-500">
                          {athlete.sport ? `${athlete.sport}${athlete.position ? ` · ${athlete.position}` : ''}` : 'Athlete'}
                        </p>
                      </div>
                    </div>

                    <div>
                      <ScoreBadge score={athlete.todayScore} size="sm" />
                    </div>

                    <div>
                      <SparklineChart data={athlete.trend7} />
                    </div>

                    <div className="text-sm text-slate-400">
                      {formatRelativeDate(athlete.lastCheckinDate)}
                    </div>

                    <div className="flex items-center gap-2">
                      {athlete.alert ? (
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs border border-red-900/40" style={{ background: '#2d1515', color: '#EF4444' }}>
                          <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                          Alert
                        </div>
                      ) : athlete.todayScore !== null ? (
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs border border-green-900/40" style={{ background: '#0d2318', color: '#10B981' }}>
                          OK
                        </div>
                      ) : (
                        <span className="text-slate-600 text-xs">—</span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </Card>

      {/* Team info */}
      {team && (
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Team</p>
              <p className="text-slate-100 font-semibold">{team.name}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Join Code</p>
              <div className="flex items-center gap-2">
                <p className="text-slate-100 font-mono font-bold text-lg tracking-widest">{team.joinCode}</p>
                <button
                  onClick={handleCopyCode}
                  className="p-1 rounded-lg hover:bg-slate-700 transition-colors text-slate-400 hover:text-slate-200"
                >
                  {copiedCode ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-slate-600">Share with athletes to join</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

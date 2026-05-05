import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Clock, ArrowLeft, CheckCircle, Star, X, ChevronRight } from 'lucide-react';
import { api } from '../lib/api';
import type { Session, SessionCompletion } from '../types';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';

function parseScript(script: string) {
  // Split script into paragraphs/sections for readable display
  const lines = script.split('\n');
  const sections: { type: 'heading' | 'paragraph' | 'break'; text: string }[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      sections.push({ type: 'break', text: '' });
    } else if (trimmed.startsWith('# ')) {
      sections.push({ type: 'heading', text: trimmed.slice(2) });
    } else if (trimmed.startsWith('## ')) {
      sections.push({ type: 'heading', text: trimmed.slice(3) });
    } else if (trimmed.startsWith('**') && trimmed.endsWith('**') && trimmed.length > 4) {
      sections.push({ type: 'heading', text: trimmed.slice(2, -2) });
    } else {
      sections.push({ type: 'paragraph', text: trimmed });
    }
  }

  // Collapse consecutive breaks
  const collapsed: typeof sections = [];
  let lastWasBreak = false;
  for (const s of sections) {
    if (s.type === 'break') {
      if (!lastWasBreak) collapsed.push(s);
      lastWasBreak = true;
    } else {
      collapsed.push(s);
      lastWasBreak = false;
    }
  }

  return collapsed;
}

interface RatingModalProps {
  onSubmit: (rating: number) => void;
  onClose: () => void;
  loading: boolean;
}

function RatingModal({ onSubmit, onClose, loading }: RatingModalProps) {
  const [hovered, setHovered] = useState(0);
  const [selected, setSelected] = useState(0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)' }}>
      <div
        className="w-full max-w-sm rounded-2xl border border-slate-700 p-6"
        style={{ background: '#1A1D27' }}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-slate-100">Rate this session</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-slate-400 text-sm mb-6">How effective was this session for you?</p>

        <div className="flex items-center justify-center gap-2 mb-6">
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => setSelected(star)}
              className="transition-transform hover:scale-110"
            >
              <Star
                className="w-9 h-9"
                fill={(hovered || selected) >= star ? '#F59E0B' : 'transparent'}
                style={{ color: (hovered || selected) >= star ? '#F59E0B' : '#475569' }}
              />
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <Button
            variant="ghost"
            className="flex-1"
            onClick={onClose}
          >
            Skip
          </Button>
          <Button
            className="flex-1"
            onClick={() => selected > 0 && onSubmit(selected)}
            disabled={selected === 0}
            loading={loading}
          >
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function SessionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [completions, setCompletions] = useState<SessionCompletion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [completedRating, setCompletedRating] = useState<number | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        const [sessionRes, completionsRes] = await Promise.all([
          api.sessions.get(Number(id)),
          api.sessions.completions(),
        ]);
        setSession(sessionRes.session);
        setCompletions(completionsRes.completions);

        // Check if completed today
        const today = new Date().toISOString().split('T')[0];
        const todayCompletion = completionsRes.completions.find(
          c => c.sessionId === Number(id) && c.completedAt.startsWith(today)
        );
        if (todayCompletion) {
          setCompleted(true);
          setCompletedRating(todayCompletion.rating);
        }
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load session');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleMarkComplete = () => {
    setShowRatingModal(true);
  };

  const handleRatingSubmit = async (rating: number) => {
    setCompleting(true);
    try {
      await api.sessions.complete(Number(id), rating);
      setCompleted(true);
      setCompletedRating(rating);
      setShowRatingModal(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to mark complete');
    } finally {
      setCompleting(false);
    }
  };

  const handleSkipRating = async () => {
    setCompleting(true);
    try {
      await api.sessions.complete(Number(id));
      setCompleted(true);
      setShowRatingModal(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to mark complete');
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <Spinner className="w-8 h-8" />
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="p-6">
        <p className="text-red-400">{error || 'Session not found'}</p>
        <Link to="/sessions" className="text-blue-400 text-sm mt-2 inline-block">← Back to sessions</Link>
      </div>
    );
  }

  const scriptSections = parseScript(session.script);
  const totalCompletions = completions.filter(c => c.sessionId === session.id).length;

  return (
    <div className="min-h-full" style={{ background: '#0F1117' }}>
      {showRatingModal && (
        <RatingModal
          onSubmit={handleRatingSubmit}
          onClose={handleSkipRating}
          loading={completing}
        />
      )}

      {/* Header */}
      <div className="sticky top-0 z-10 px-6 py-4 border-b border-slate-800" style={{ background: '#1A1D27' }}>
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link
            to="/sessions"
            className="flex items-center gap-2 text-slate-400 hover:text-slate-100 text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Sessions
          </Link>
          {completed && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border border-green-900/40" style={{ background: '#0d2318', color: '#10B981' }}>
              <CheckCircle className="w-3.5 h-3.5" />
              Completed today
            </div>
          )}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Session header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
              style={{ background: '#1e3a5f', color: '#60a5fa' }}
            >
              {session.type}
            </span>
            <div className="flex items-center gap-1.5 text-slate-500 text-sm">
              <Clock className="w-4 h-4" />
              <span>{session.durationMinutes} min</span>
            </div>
            {totalCompletions > 0 && (
              <span className="text-slate-600 text-xs">{totalCompletions}x completed</span>
            )}
          </div>

          <h1 className="text-3xl font-black text-slate-100 mb-3">{session.title}</h1>
          <p className="text-slate-400 text-base leading-relaxed">{session.description}</p>
        </div>

        {/* Script */}
        <div
          className="rounded-2xl border border-slate-800 p-8 mb-8"
          style={{ background: '#1A1D27' }}
        >
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-6">Session Script</p>
          <div className="space-y-4">
            {scriptSections.map((section, i) => {
              if (section.type === 'break') {
                return <div key={i} className="h-2" />;
              }
              if (section.type === 'heading') {
                return (
                  <h3 key={i} className="text-base font-bold text-slate-200 mt-6 first:mt-0">
                    {section.text}
                  </h3>
                );
              }
              return (
                <p key={i} className="text-slate-300 text-sm leading-relaxed">
                  {section.text}
                </p>
              );
            })}
          </div>
        </div>

        {/* Rating display if rated */}
        {completed && completedRating && (
          <div className="flex items-center gap-2 mb-6">
            <span className="text-slate-500 text-sm">Your rating:</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map(star => (
                <Star
                  key={star}
                  className="w-4 h-4"
                  fill={completedRating >= star ? '#F59E0B' : 'transparent'}
                  style={{ color: completedRating >= star ? '#F59E0B' : '#475569' }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex items-center gap-4">
          {completed ? (
            <>
              <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
                <CheckCircle className="w-5 h-5" />
                Session completed for today
              </div>
              <Link to="/sessions">
                <Button variant="secondary">
                  Back to Library
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </>
          ) : (
            <Button size="lg" onClick={handleMarkComplete} loading={completing}>
              <CheckCircle className="w-5 h-5" />
              Mark as Complete
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

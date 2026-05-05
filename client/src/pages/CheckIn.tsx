import { useEffect, useState, useRef, FormEvent, KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { Brain, Send, CheckCircle, ChevronRight, MessageSquare } from 'lucide-react';
import { api } from '../lib/api';
import type { Checkin, ConversationMessage } from '../types';
import Button from '../components/ui/Button';
import ScoreBadge from '../components/ui/ScoreBadge';
import Spinner from '../components/ui/Spinner';

interface CheckinResult {
  score: number;
  summary: string;
  themes: string[];
  recommendedSessionType: string | null;
}

export default function CheckIn() {
  const [checkin, setCheckin] = useState<Checkin | null>(null);
  const [checkinId, setCheckinId] = useState<number | null>(null);
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<CheckinResult | null>(null);
  const [error, setError] = useState('');
  const [starting, setStarting] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [recommendedSession, setRecommendedSession] = useState<{ id: number; title: string } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, sending]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.checkins.today();
        if (res.checkin) {
          setCheckin(res.checkin);
          if (res.checkin.completedAt) {
            // Already done today
            setIsComplete(true);
            setResult({
              score: res.checkin.readinessScore ?? 0,
              summary: res.checkin.summary ?? '',
              themes: res.checkin.themes ?? [],
              recommendedSessionType: res.checkin.recommendedSessionType ?? null,
            });
            if (res.checkin.conversation) {
              setMessages(res.checkin.conversation);
            }
          } else {
            // In-progress check-in
            setCheckinId(res.checkin.id);
            if (res.checkin.conversation && res.checkin.conversation.length > 0) {
              setMessages(res.checkin.conversation);
              setHasStarted(true);
            }
          }
        }
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load check-in');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    // After complete, fetch recommended session
    if (isComplete && result?.recommendedSessionType) {
      api.sessions.list().then(res => {
        const match = res.sessions.find(
          s => s.type.toLowerCase() === result.recommendedSessionType!.toLowerCase()
        ) || res.sessions[0];
        if (match) setRecommendedSession({ id: match.id, title: match.title });
      }).catch(() => {});
    }
  }, [isComplete, result]);

  const handleStart = async () => {
    setStarting(true);
    setError('');
    try {
      const res = await api.checkins.start();
      setCheckinId(res.checkinId);
      setMessages(res.conversation);
      setHasStarted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to start check-in');
    } finally {
      setStarting(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || !checkinId || sending || isComplete) return;
    const content = input.trim();
    setInput('');
    setSending(true);
    setError('');

    // Optimistically add user message
    setMessages(prev => [...prev, { role: 'user', content }]);

    try {
      const res = await api.checkins.sendMessage(checkinId, content);

      // Add model response
      setMessages(prev => [...prev, { role: 'model', content: res.message }]);

      if (res.isComplete) {
        setIsComplete(true);
        setResult({
          score: res.score ?? 0,
          summary: res.summary ?? '',
          themes: res.themes ?? [],
          recommendedSessionType: res.recommendedSessionType ?? null,
        });
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <Spinner className="w-8 h-8" />
      </div>
    );
  }

  // Completed state with full results
  if (isComplete && result) {
    return (
      <div className="flex flex-col h-full" style={{ background: '#0F1117' }}>
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800" style={{ background: '#1A1D27' }}>
          <h1 className="text-lg font-bold text-slate-100">Daily Check-In</h1>
          <p className="text-sm text-slate-400">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Completion banner */}
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-green-900/40" style={{ background: '#0d2318' }}>
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <p className="text-green-400 text-sm font-medium">Check-in complete for today</p>
            </div>

            {/* Score card */}
            <div
              className="rounded-2xl border border-slate-800 p-8 text-center"
              style={{ background: '#1A1D27' }}
            >
              <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">
                Today's Readiness Score
              </p>
              <ScoreBadge score={result.score} size="lg" />
              <p className="text-slate-400 text-sm mt-2">/ 100</p>

              {/* Score bar */}
              <div className="mt-6 h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${result.score}%`,
                    background: result.score >= 71 ? '#10B981' : result.score >= 41 ? '#F59E0B' : '#EF4444',
                  }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-600 mt-1">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            {/* Summary */}
            {result.summary && (
              <div className="rounded-xl border border-slate-800 p-6" style={{ background: '#1A1D27' }}>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">Summary</p>
                <p className="text-slate-300 text-sm leading-relaxed">{result.summary}</p>
              </div>
            )}

            {/* Themes */}
            {result.themes.length > 0 && (
              <div className="rounded-xl border border-slate-800 p-6" style={{ background: '#1A1D27' }}>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">Themes Identified</p>
                <div className="flex flex-wrap gap-2">
                  {result.themes.map(theme => (
                    <span
                      key={theme}
                      className="px-3 py-1.5 rounded-full text-sm font-medium border border-slate-700 text-slate-300"
                      style={{ background: '#252836' }}
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Recommended session */}
            {recommendedSession && (
              <div className="rounded-xl border border-blue-900/30 p-6" style={{ background: '#0f1e35' }}>
                <p className="text-xs font-medium text-blue-400 uppercase tracking-wider mb-3">Recommended Session</p>
                <div className="flex items-center justify-between">
                  <p className="text-slate-100 font-semibold">{recommendedSession.title}</p>
                  <Link to={`/sessions/${recommendedSession.id}`}>
                    <Button size="sm">
                      Start <ChevronRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {/* Conversation replay */}
            {messages.length > 0 && (
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Conversation</p>
                <div className="space-y-3">
                  {messages.map((msg, i) => (
                    <MessageBubble key={i} message={msg} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Pre-start state
  if (!hasStarted) {
    return (
      <div className="flex flex-col h-full" style={{ background: '#0F1117' }}>
        <div className="px-6 py-4 border-b border-slate-800" style={{ background: '#1A1D27' }}>
          <h1 className="text-lg font-bold text-slate-100">Daily Check-In</h1>
          <p className="text-sm text-slate-400">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-md">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: '#1A1D27' }}
            >
              <Brain className="w-8 h-8" style={{ color: '#3B82F6' }} />
            </div>
            <h2 className="text-2xl font-bold text-slate-100 mb-3">Ready to check in?</h2>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              Your AI mental performance coach will ask you a few questions about how you're feeling today.
              This takes about 2-3 minutes and will help personalize your training.
            </p>
            {error && (
              <p className="text-red-400 text-sm mb-4">{error}</p>
            )}
            <Button size="lg" onClick={handleStart} loading={starting}>
              <MessageSquare className="w-4 h-4" />
              Start Check-In
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Active conversation state
  return (
    <div className="flex flex-col h-screen max-h-screen" style={{ background: '#0F1117' }}>
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-800 flex-shrink-0" style={{ background: '#1A1D27' }}>
        <h1 className="text-lg font-bold text-slate-100">Daily Check-In</h1>
        <p className="text-sm text-slate-400">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-auto px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-4">
          {messages.map((msg, i) => (
            <MessageBubble key={i} message={msg} />
          ))}

          {/* Thinking indicator */}
          {sending && (
            <div className="flex items-start gap-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: '#1A1D27', border: '1px solid #374151' }}
              >
                <Brain className="w-4 h-4" style={{ color: '#3B82F6' }} />
              </div>
              <div
                className="px-4 py-3 rounded-2xl rounded-tl-sm"
                style={{ background: '#1A1D27', border: '1px solid #2d3748' }}
              >
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input bar */}
      {!isComplete && (
        <div className="flex-shrink-0 px-4 py-4 border-t border-slate-800" style={{ background: '#1A1D27' }}>
          {error && (
            <p className="text-red-400 text-xs mb-2 text-center">{error}</p>
          )}
          <div className="max-w-2xl mx-auto flex gap-3 items-end">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your response... (Enter to send)"
              rows={1}
              disabled={sending}
              className="flex-1 resize-none px-4 py-3 rounded-xl text-sm text-slate-100 placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
              style={{
                background: '#252836',
                maxHeight: '120px',
                overflowY: 'auto',
              }}
              onInput={e => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = Math.min(target.scrollHeight, 120) + 'px';
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || sending}
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors disabled:opacity-40 flex-shrink-0"
              style={{ background: '#3B82F6' }}
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MessageBubble({ message }: { message: ConversationMessage }) {
  const isModel = message.role === 'model';

  if (isModel) {
    return (
      <div className="flex items-start gap-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: '#1A1D27', border: '1px solid #374151' }}
        >
          <Brain className="w-4 h-4" style={{ color: '#3B82F6' }} />
        </div>
        <div
          className="max-w-[80%] px-4 py-3 rounded-2xl rounded-tl-sm text-sm text-slate-200 leading-relaxed"
          style={{ background: '#1A1D27', border: '1px solid #2d3748' }}
        >
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 flex-row-reverse">
      <div className="max-w-[80%] px-4 py-3 rounded-2xl rounded-tr-sm text-sm text-white leading-relaxed" style={{ background: '#2563eb' }}>
        {message.content}
      </div>
    </div>
  );
}

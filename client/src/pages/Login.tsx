import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';
import Button from '../components/ui/Button';

type Tab = 'signin' | 'register';

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  role: 'athlete' | 'coach';
  sport: string;
  position: string;
  teamCode: string;
}

export default function Login() {
  const [tab, setTab] = useState<Tab>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, refresh } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<RegisterForm>({
    name: '',
    email: '',
    password: '',
    role: 'athlete',
    sport: '',
    position: '',
    teamCode: '',
  });

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      // After login, check role from auth context via refresh
      const { user } = await api.auth.me();
      if (user) {
        navigate(user.role === 'coach' ? '/coach' : '/dashboard');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload: Parameters<typeof api.auth.register>[0] = {
        email: form.email,
        password: form.password,
        name: form.name,
        role: form.role,
      };
      if (form.role === 'athlete') {
        if (form.sport) payload.sport = form.sport;
        if (form.position) payload.position = form.position;
        if (form.teamCode) payload.teamCode = form.teamCode;
      }
      const { user } = await api.auth.register(payload);
      await refresh();
      navigate(user.role === 'coach' ? '/coach' : '/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: '#0F1117' }}
    >
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Brain className="w-10 h-10" style={{ color: '#3B82F6' }} />
            <span className="text-3xl font-black text-slate-100 tracking-tight">MindEdge</span>
          </div>
          <p className="text-slate-400 text-sm">Sports Mental Performance Platform</p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl border border-slate-800 overflow-hidden"
          style={{ background: '#1A1D27' }}
        >
          {/* Tabs */}
          <div className="flex border-b border-slate-800">
            <button
              onClick={() => { setTab('signin'); setError(''); }}
              className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                tab === 'signin'
                  ? 'text-blue-400 border-b-2 border-blue-500'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setTab('register'); setError(''); }}
              className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                tab === 'register'
                  ? 'text-blue-400 border-b-2 border-blue-500'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              Register
            </button>
          </div>

          <div className="p-6">
            {/* Error */}
            {error && (
              <div className="mb-4 px-4 py-3 rounded-lg text-sm text-red-400 border border-red-900/40" style={{ background: '#2d1515' }}>
                {error}
              </div>
            )}

            {tab === 'signin' ? (
              <>
                {/* Dev quick-login */}
                <div className="mb-4 p-3 rounded-lg border border-slate-700" style={{ background: '#252836' }}>
                  <p className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wide">Quick Login</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Athlete 1', email: 'athlete1@test.com' },
                      { label: 'Athlete 2', email: 'athlete2@test.com' },
                      { label: 'Athlete 3', email: 'athlete3@test.com' },
                      { label: 'Coach', email: 'coach@test.com' },
                    ].map(({ label, email: e }) => (
                      <button
                        key={e}
                        type="button"
                        onClick={() => { setEmail(e); setPassword('test123'); }}
                        className="px-2.5 py-1 text-xs rounded-md border border-slate-600 text-slate-300 hover:border-blue-500 hover:text-blue-400 transition-colors"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              <form onSubmit={handleSignIn} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-slate-100 placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                    style={{ background: '#252836' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-slate-100 placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                    style={{ background: '#252836' }}
                  />
                </div>
                <Button type="submit" className="w-full" size="lg" loading={loading}>
                  Sign In
                </Button>
              </form>
              </>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    required
                    placeholder="Alex Johnson"
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-slate-100 placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                    style={{ background: '#252836' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    required
                    placeholder="you@example.com"
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-slate-100 placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                    style={{ background: '#252836' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
                  <input
                    type="password"
                    value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    required
                    placeholder="Min 8 characters"
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-slate-100 placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                    style={{ background: '#252836' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Role</label>
                  <select
                    value={form.role}
                    onChange={e => setForm(f => ({ ...f, role: e.target.value as 'athlete' | 'coach' }))}
                    className="w-full px-3 py-2.5 rounded-lg text-sm text-slate-100 border border-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                    style={{ background: '#252836' }}
                  >
                    <option value="athlete">Athlete</option>
                    <option value="coach">Coach</option>
                  </select>
                </div>

                {form.role === 'athlete' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Sport <span className="text-slate-500">(optional)</span></label>
                      <input
                        type="text"
                        value={form.sport}
                        onChange={e => setForm(f => ({ ...f, sport: e.target.value }))}
                        placeholder="e.g. Basketball"
                        className="w-full px-3 py-2.5 rounded-lg text-sm text-slate-100 placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                        style={{ background: '#252836' }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Position <span className="text-slate-500">(optional)</span></label>
                      <input
                        type="text"
                        value={form.position}
                        onChange={e => setForm(f => ({ ...f, position: e.target.value }))}
                        placeholder="e.g. Point Guard"
                        className="w-full px-3 py-2.5 rounded-lg text-sm text-slate-100 placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                        style={{ background: '#252836' }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Team Code <span className="text-slate-500">(optional)</span></label>
                      <input
                        type="text"
                        value={form.teamCode}
                        onChange={e => setForm(f => ({ ...f, teamCode: e.target.value }))}
                        placeholder="Enter your team's code"
                        className="w-full px-3 py-2.5 rounded-lg text-sm text-slate-100 placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                        style={{ background: '#252836' }}
                      />
                    </div>
                  </>
                )}

                <Button type="submit" className="w-full" size="lg" loading={loading}>
                  Create Account
                </Button>
              </form>
            )}
          </div>
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          Mental performance training for elite athletes
        </p>
      </div>
    </div>
  );
}

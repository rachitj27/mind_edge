const BASE = '';  // uses vite proxy

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  auth: {
    me: () => request<{ user: import('../types').User | null }>('/auth/me'),
    login: (email: string, password: string) =>
      request<{ user: import('../types').User }>('/auth/login', {
        method: 'POST', body: JSON.stringify({ email, password }),
      }),
    logout: () => request<{ ok: boolean }>('/auth/logout', { method: 'POST' }),
    register: (data: {
      email: string; password: string; name: string; role: string;
      sport?: string; position?: string; teamCode?: string;
    }) => request<{ user: import('../types').User }>('/auth/register', {
      method: 'POST', body: JSON.stringify(data),
    }),
  },
  checkins: {
    today: () => request<{ checkin: import('../types').Checkin | null }>('/checkins/today'),
    start: () => request<{ checkinId: number; message: string; conversation: import('../types').ConversationMessage[] }>('/checkins/start', { method: 'POST' }),
    sendMessage: (id: number, content: string) =>
      request<{
        message: string; isComplete: boolean;
        score?: number; summary?: string; themes?: string[]; recommendedSessionType?: string;
      }>(`/checkins/${id}/message`, { method: 'POST', body: JSON.stringify({ content }) }),
    history: (days = 30) => request<{ checkins: import('../types').Checkin[] }>(`/checkins/history?days=${days}`),
  },
  sessions: {
    list: () => request<{ sessions: import('../types').Session[] }>('/sessions'),
    get: (id: number) => request<{ session: import('../types').Session }>(`/sessions/${id}`),
    complete: (id: number, rating?: number) =>
      request<{ completion: import('../types').SessionCompletion }>(`/sessions/${id}/complete`, {
        method: 'POST', body: JSON.stringify({ rating }),
      }),
    completions: () => request<{ completions: import('../types').SessionCompletion[] }>('/sessions/completions'),
  },
  athletes: {
    list: () => request<{ athletes: import('../types').AthleteSummary[] }>('/athletes'),
    get: (id: number) => request<{
      athlete: import('../types').User;
      recentCheckins: import('../types').Checkin[];
      completions: import('../types').SessionCompletion[];
    }>(`/athletes/${id}`),
    readiness: (id: number, days = 30) =>
      request<{ scores: { date: string; score: number }[] }>(`/athletes/${id}/readiness?days=${days}`),
  },
  teams: {
    my: () => request<{ team: import('../types').Team | null }>('/teams/my'),
    create: (name: string) => request<{ team: import('../types').Team }>('/teams', {
      method: 'POST', body: JSON.stringify({ name }),
    }),
  },
};

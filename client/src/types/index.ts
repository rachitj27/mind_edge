export interface User {
  id: number;
  email: string;
  name: string;
  role: 'coach' | 'athlete';
  sport?: string | null;
  position?: string | null;
  teamId?: number | null;
  createdAt: string;
}

export interface Team {
  id: number;
  name: string;
  coachId: number;
  joinCode: string;
  createdAt: string;
}

export interface Checkin {
  id: number;
  athleteId: number;
  date: string;
  conversation?: ConversationMessage[];
  readinessScore: number | null;
  summary: string | null;
  themes: string[];
  recommendedSessionType: string | null;
  completedAt: string | null;
}

export interface ConversationMessage {
  role: 'model' | 'user';
  content: string;
}

export interface Session {
  id: number;
  type: string;
  title: string;
  durationMinutes: number;
  description: string;
  script: string;
  orderIndex: number;
}

export interface SessionCompletion {
  id: number;
  athleteId: number;
  sessionId: number;
  rating: number | null;
  completedAt: string;
  session?: Session;
}

export interface AthleteSummary {
  id: number;
  email: string;
  name: string;
  role: string;
  sport?: string | null;
  position?: string | null;
  teamId?: number | null;
  createdAt: string;
  todayScore: number | null;
  trend7: { date: string; score: number }[];
  lastCheckinDate: string | null;
  alert: boolean;
}

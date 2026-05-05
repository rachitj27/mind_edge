import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { relations } from 'drizzle-orm';

export const teams = sqliteTable('teams', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  coachId: integer('coach_id').notNull(),
  joinCode: text('join_code').notNull().unique(),
  createdAt: text('created_at').notNull(),
});

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  name: text('name').notNull(),
  role: text('role', { enum: ['coach', 'athlete'] }).notNull(),
  sport: text('sport'),
  position: text('position'),
  teamId: integer('team_id').references(() => teams.id),
  createdAt: text('created_at').notNull(),
});

export const dailyCheckins = sqliteTable('daily_checkins', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  athleteId: integer('athlete_id').notNull().references(() => users.id),
  date: text('date').notNull(), // YYYY-MM-DD
  conversation: text('conversation').notNull().default('[]'), // JSON array
  readinessScore: integer('readiness_score'), // null until complete
  summary: text('summary'),
  themes: text('themes'), // JSON array of strings
  recommendedSessionType: text('recommended_session_type'),
  completedAt: text('completed_at'), // null until complete
});

export const sessions = sqliteTable('sessions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  type: text('type').notNull().unique(),
  title: text('title').notNull(),
  durationMinutes: integer('duration_minutes').notNull(),
  description: text('description').notNull(),
  script: text('script').notNull(),
  orderIndex: integer('order_index').notNull(),
});

export const sessionCompletions = sqliteTable('session_completions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  athleteId: integer('athlete_id').notNull().references(() => users.id),
  sessionId: integer('session_id').notNull().references(() => sessions.id),
  rating: integer('rating'), // 1-5, nullable
  completedAt: text('completed_at').notNull(),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  team: one(teams, { fields: [users.teamId], references: [teams.id] }),
  checkins: many(dailyCheckins),
  completions: many(sessionCompletions),
}));

export const teamsRelations = relations(teams, ({ many }) => ({
  athletes: many(users),
}));

export const dailyCheckinsRelations = relations(dailyCheckins, ({ one }) => ({
  athlete: one(users, { fields: [dailyCheckins.athleteId], references: [users.id] }),
}));

export const sessionCompletionsRelations = relations(sessionCompletions, ({ one }) => ({
  athlete: one(users, { fields: [sessionCompletions.athleteId], references: [users.id] }),
  session: one(sessions, { fields: [sessionCompletions.sessionId], references: [sessions.id] }),
}));

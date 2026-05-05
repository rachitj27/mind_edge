import Database from 'better-sqlite3';
import path from 'path';
import bcrypt from 'bcryptjs';
import { sessionsData } from '../data/sessions-content';
import { seedConversations } from '../data/seed-conversations';

const DB_PATH = path.join(__dirname, '../../mindedge.db');
const db = new Database(DB_PATH);
db.pragma('foreign_keys = ON');

function seed() {
  // Clear existing data
  db.exec(`
    DELETE FROM session_completions;
    DELETE FROM daily_checkins;
    DELETE FROM sessions;
    DELETE FROM users;
    DELETE FROM teams;
  `);

  const now = new Date().toISOString();
  const hash = (pw: string) => bcrypt.hashSync(pw, 10);

  // 1. Create coach (insert first, then create team with coach_id)
  const coachStmt = db.prepare(`
    INSERT INTO users (email, password_hash, name, role, sport, position, created_at)
    VALUES (?, ?, ?, 'coach', ?, ?, ?)
  `);
  const coachResult = coachStmt.run('coach@test.com', hash('test123'), 'Coach Rivera', 'Soccer', 'Head Coach', now);
  const coachId = coachResult.lastInsertRowid as number;

  // 2. Create team
  const teamStmt = db.prepare(`
    INSERT INTO teams (name, coach_id, join_code, created_at)
    VALUES (?, ?, ?, ?)
  `);
  const teamResult = teamStmt.run('Thunder FC', coachId, 'ABC123', now);
  const teamId = teamResult.lastInsertRowid as number;

  // 3. Create athletes
  const athleteData = [
    { email: 'athlete1@test.com', name: 'Jordan Mills', sport: 'Soccer', position: 'Midfielder' },
    { email: 'athlete2@test.com', name: 'Sam Chen', sport: 'Soccer', position: 'Defender' },
    { email: 'athlete3@test.com', name: 'Alex Rivera', sport: 'Soccer', position: 'Forward' },
    { email: 'athlete4@test.com', name: 'Casey Thompson', sport: 'Soccer', position: 'Goalkeeper' },
  ];
  const athleteStmt = db.prepare(`
    INSERT INTO users (email, password_hash, name, role, sport, position, team_id, created_at)
    VALUES (?, ?, ?, 'athlete', ?, ?, ?, ?)
  `);
  const athleteIds: number[] = [];
  for (const a of athleteData) {
    const r = athleteStmt.run(a.email, hash('test123'), a.name, a.sport, a.position, teamId, now);
    athleteIds.push(r.lastInsertRowid as number);
  }

  // 4. Insert sessions from content data
  if (sessionsData.length > 0) {
    const sessionStmt = db.prepare(`
      INSERT OR REPLACE INTO sessions (type, title, duration_minutes, description, script, order_index)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const s of sessionsData) {
      sessionStmt.run(s.type, s.title, s.durationMinutes, s.description, s.script, s.orderIndex);
    }
    console.log(`✓ Inserted ${sessionsData.length} sessions`);
  } else {
    // Fallback minimal sessions
    const fallbackSessions = [
      { type: 'breathing_anxiety', title: 'Breathing & Anxiety Reduction', durationMinutes: 8, description: 'Box breathing, progressive muscle relaxation, grounding technique.', script: 'Session content coming soon.', orderIndex: 1 },
      { type: 'confidence_building', title: 'Confidence Building', durationMinutes: 10, description: 'Past success visualization, positive self-talk, strength affirmations.', script: 'Session content coming soon.', orderIndex: 2 },
      { type: 'focus_sharpening', title: 'Focus Sharpening', durationMinutes: 7, description: 'Attention control, distraction management, pre-performance routine.', script: 'Session content coming soon.', orderIndex: 3 },
      { type: 'pre_game_activation', title: 'Pre-Game Activation', durationMinutes: 12, description: 'Arousal optimization, game visualization, mental warm-up.', script: 'Session content coming soon.', orderIndex: 4 },
      { type: 'recovery_performance', title: 'Recovery After Poor Performance', durationMinutes: 10, description: 'Reframing, self-compassion protocol, reset routine.', script: 'Session content coming soon.', orderIndex: 5 },
      { type: 'visualization', title: 'Visualization', durationMinutes: 15, description: 'Guided imagery for sport-specific performance scenarios.', script: 'Session content coming soon.', orderIndex: 6 },
    ];
    const sessionStmt = db.prepare(`INSERT OR REPLACE INTO sessions (type, title, duration_minutes, description, script, order_index) VALUES (?, ?, ?, ?, ?, ?)`);
    for (const s of fallbackSessions) {
      sessionStmt.run(s.type, s.title, s.durationMinutes, s.description, s.script, s.orderIndex);
    }
    console.log(`✓ Inserted ${fallbackSessions.length} fallback sessions`);
  }

  // 5. Generate 7 days of historical check-ins
  // Score patterns: athlete1=stable high(75-85), athlete2=stable mid(55-65), athlete3=trending down(70->35), athlete4=variable(40-80)
  const scorePatterns = [
    [82, 78, 85, 79, 83, 76, 81],   // athlete1: stable high
    [60, 58, 65, 57, 62, 59, 61],   // athlete2: stable mid
    [70, 64, 57, 50, 43, 38, 35],   // athlete3: trending DOWN (alert!)
    [75, 42, 68, 55, 80, 40, 72],   // athlete4: variable
  ];

  const themes = [
    ['confidence', 'motivation'],
    ['fatigue', 'focus'],
    ['stress', 'anxiety'],
    ['motivation', 'focus'],
    ['confidence', 'motivation', 'focus'],
    ['fatigue', 'stress'],
    ['anxiety', 'confidence'],
  ];

  const checkinStmt = db.prepare(`
    INSERT OR REPLACE INTO daily_checkins
    (athlete_id, date, conversation, readiness_score, summary, themes, recommended_session_type, completed_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (let aIdx = 0; aIdx < 4; aIdx++) {
    const athleteId = athleteIds[aIdx];
    const scores = scorePatterns[aIdx];
    for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
      const date = new Date();
      date.setDate(date.getDate() - (7 - dayIdx));
      const dateStr = date.toISOString().split('T')[0];
      const score = scores[dayIdx];
      const dayThemes = themes[dayIdx % themes.length];

      // Use provided conversation data or generate a minimal one
      const convKey = `athlete${aIdx + 1}_day${dayIdx + 1}`;
      const conversation = seedConversations[convKey] || [
        { role: 'model', content: 'Good morning. How are you feeling mentally going into today?' },
        { role: 'user', content: score > 70 ? 'Feeling pretty good, focused and ready.' : score > 50 ? 'Okay, a bit tired but manageable.' : 'Honestly not great. Feeling a lot of pressure lately.' },
        { role: 'model', content: 'Got it. How would you rate your sleep last night on a scale of 1 to 10?' },
        { role: 'user', content: score > 70 ? 'About an 8. Slept well.' : score > 50 ? 'Maybe a 6. Woke up a couple times.' : '4. Couldn\'t stop thinking about the last game.' },
        { role: 'model', content: 'And your energy level right now, 1 to 10?' },
        { role: 'user', content: score > 70 ? '7 or 8. Feel ready to go.' : score > 50 ? '5. Could use a coffee.' : '3. Running on empty.' },
        { role: 'model', content: 'How\'s your confidence level today?' },
        { role: 'user', content: score > 70 ? 'High. I\'ve been training well.' : score > 50 ? 'Moderate. I know what I need to do.' : 'Low. Not feeling it right now.' },
      ];

      const summary = score > 70
        ? 'Athlete is in a strong mental state with high confidence and good energy. Sleep was adequate and they appear motivated for the day ahead. No significant stressors detected.'
        : score > 50
        ? 'Athlete is in a moderate mental state. Some fatigue present but manageable. Confidence is steady and they are aware of what they need to do. Minor stress indicators noted.'
        : 'Athlete is showing signs of mental fatigue and elevated stress. Sleep quality is poor and confidence is low. Recent performance concerns are weighing on them. Immediate attention recommended.';

      const recType = score > 70
        ? 'pre_game_activation'
        : score > 50
        ? 'focus_sharpening'
        : score <= 40
        ? 'recovery_performance'
        : 'breathing_anxiety';

      checkinStmt.run(
        athleteId,
        dateStr,
        JSON.stringify(conversation),
        score,
        summary,
        JSON.stringify(dayThemes),
        recType,
        date.toISOString()
      );
    }
  }

  console.log('✓ Seed complete');
  console.log('  coach@test.com / test123');
  console.log('  athlete1@test.com through athlete4@test.com / test123');
  console.log('  Team: Thunder FC, Join code: ABC123');
}

seed();
db.close();

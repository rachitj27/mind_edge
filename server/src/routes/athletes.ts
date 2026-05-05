import { Router } from 'express';
import { db } from '../db/index';
import { users, dailyCheckins, sessionCompletions, teams } from '../db/schema';
import { eq, and, gte, desc } from 'drizzle-orm';
import { requireCoach } from '../middleware/requireAuth';

const router = Router();

function getAlertFlag(todayScore: number | null, lastCheckinDate: string | null): boolean {
  if (todayScore !== null && todayScore < 50) return true;
  if (!lastCheckinDate) return true;
  const last = new Date(lastCheckinDate);
  const today = new Date();
  const diffDays = Math.floor((today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays >= 2) return true;
  return false;
}

// GET /api/athletes — all athletes on coach's team
router.get('/', requireCoach, async (req, res) => {
  try {
    const team = await db.select().from(teams).where(eq(teams.coachId, req.session.userId!)).get();
    if (!team) return res.json({ athletes: [] });

    const athletes = await db.select({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      sport: users.sport,
      position: users.position,
      teamId: users.teamId,
      createdAt: users.createdAt,
    }).from(users).where(and(eq(users.teamId, team.id), eq(users.role, 'athlete'))).all();

    const today = new Date().toISOString().split('T')[0];
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const result = await Promise.all(athletes.map(async (athlete) => {
      // Today's score
      const todayCheckin = await db.select().from(dailyCheckins)
        .where(and(eq(dailyCheckins.athleteId, athlete.id), eq(dailyCheckins.date, today)))
        .get();
      const todayScore = todayCheckin?.readinessScore ?? null;

      // 7-day trend
      const recentCheckins = await db.select({
        date: dailyCheckins.date,
        score: dailyCheckins.readinessScore,
      }).from(dailyCheckins)
        .where(and(eq(dailyCheckins.athleteId, athlete.id), gte(dailyCheckins.date, sevenDaysAgo)))
        .orderBy(dailyCheckins.date)
        .all();

      const trend7 = recentCheckins
        .filter(c => c.score !== null)
        .map(c => ({ date: c.date, score: c.score as number }));

      // Last checkin date
      const lastCheckin = await db.select({ date: dailyCheckins.date })
        .from(dailyCheckins)
        .where(eq(dailyCheckins.athleteId, athlete.id))
        .orderBy(desc(dailyCheckins.date))
        .limit(1)
        .get();
      const lastCheckinDate = lastCheckin?.date ?? null;

      const alert = getAlertFlag(todayScore, lastCheckinDate);

      return { ...athlete, todayScore, trend7, lastCheckinDate, alert };
    }));

    res.json({ athletes: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/athletes/:id
router.get('/:id', requireCoach, async (req, res) => {
  try {
    const athleteId = parseInt(req.params.id);
    const athlete = await db.select({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      sport: users.sport,
      position: users.position,
      teamId: users.teamId,
      createdAt: users.createdAt,
    }).from(users).where(eq(users.id, athleteId)).get();
    if (!athlete) return res.status(404).json({ error: 'Athlete not found' });

    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const recentCheckins = await db.select({
      id: dailyCheckins.id,
      date: dailyCheckins.date,
      readinessScore: dailyCheckins.readinessScore,
      summary: dailyCheckins.summary,
      themes: dailyCheckins.themes,
      recommendedSessionType: dailyCheckins.recommendedSessionType,
      completedAt: dailyCheckins.completedAt,
    }).from(dailyCheckins)
      .where(and(eq(dailyCheckins.athleteId, athleteId), gte(dailyCheckins.date, thirtyDaysAgo)))
      .orderBy(desc(dailyCheckins.date))
      .all();

    const completions = await db.query.sessionCompletions.findMany({
      where: eq(sessionCompletions.athleteId, athleteId),
      with: { session: true },
      orderBy: (sc, { desc }) => [desc(sc.completedAt)],
      limit: 20,
    });

    const checkinsFormatted = recentCheckins.map(c => ({
      ...c,
      themes: c.themes ? JSON.parse(c.themes) : [],
    }));

    res.json({ athlete, recentCheckins: checkinsFormatted, completions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/athletes/:id/readiness?days=30
router.get('/:id/readiness', requireCoach, async (req, res) => {
  try {
    const athleteId = parseInt(req.params.id);
    const days = parseInt(req.query.days as string) || 30;
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const scores = await db.select({
      date: dailyCheckins.date,
      score: dailyCheckins.readinessScore,
    }).from(dailyCheckins)
      .where(and(eq(dailyCheckins.athleteId, athleteId), gte(dailyCheckins.date, since)))
      .orderBy(dailyCheckins.date)
      .all();

    res.json({
      scores: scores
        .filter(s => s.score !== null)
        .map(s => ({ date: s.date, score: s.score as number })),
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;

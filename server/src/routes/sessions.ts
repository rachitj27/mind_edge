import { Router } from 'express';
import { db } from '../db/index';
import { sessions, sessionCompletions } from '../db/schema';
import { eq } from 'drizzle-orm';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

// GET /api/sessions
router.get('/', requireAuth, async (req, res) => {
  try {
    const allSessions = await db.select().from(sessions).orderBy(sessions.orderIndex).all();
    res.json({ sessions: allSessions });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/sessions/completions  — must be before /:id
router.get('/completions', requireAuth, async (req, res) => {
  try {
    const completions = await db.query.sessionCompletions.findMany({
      where: eq(sessionCompletions.athleteId, req.session.userId!),
      with: { session: true },
      orderBy: (sc, { desc }) => [desc(sc.completedAt)],
    });
    res.json({ completions });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/sessions/:id
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const session = await db.select().from(sessions).where(eq(sessions.id, parseInt(req.params.id))).get();
    if (!session) return res.status(404).json({ error: 'Session not found' });
    res.json({ session });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/sessions/:id/complete
router.post('/:id/complete', requireAuth, async (req, res) => {
  const { rating } = req.body;
  try {
    const session = await db.select().from(sessions).where(eq(sessions.id, parseInt(req.params.id))).get();
    if (!session) return res.status(404).json({ error: 'Session not found' });

    const result = await db.insert(sessionCompletions).values({
      athleteId: req.session.userId!,
      sessionId: parseInt(req.params.id),
      rating: rating ? Math.min(5, Math.max(1, parseInt(rating))) : null,
      completedAt: new Date().toISOString(),
    }).returning();

    res.status(201).json({ completion: result[0] });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;

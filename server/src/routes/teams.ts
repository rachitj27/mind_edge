import { Router } from 'express';
import { db } from '../db/index';
import { teams, users } from '../db/schema';
import { eq } from 'drizzle-orm';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

function generateJoinCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// GET /api/teams/my
router.get('/my', requireAuth, async (req, res) => {
  try {
    const user = await db.select().from(users).where(eq(users.id, req.session.userId!)).get();
    if (!user) return res.status(404).json({ error: 'User not found' });

    let team;
    if (user.role === 'coach') {
      team = await db.select().from(teams).where(eq(teams.coachId, user.id)).get();
    } else if (user.teamId) {
      team = await db.select().from(teams).where(eq(teams.id, user.teamId)).get();
    }

    res.json({ team: team || null });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/teams
router.post('/', requireAuth, async (req, res) => {
  if (req.session.userRole !== 'coach') {
    return res.status(403).json({ error: 'Only coaches can create teams' });
  }
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Team name required' });

  try {
    const joinCode = generateJoinCode();
    const result = await db.insert(teams).values({
      name,
      coachId: req.session.userId!,
      joinCode,
      createdAt: new Date().toISOString(),
    }).returning();
    res.status(201).json({ team: result[0] });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;

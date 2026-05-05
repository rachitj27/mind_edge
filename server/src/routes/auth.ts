import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../db/index';
import { users, teams } from '../db/schema';
import { eq } from 'drizzle-orm';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

// GET /api/auth/me
router.get('/me', async (req, res) => {
  if (!req.session.userId) {
    return res.json({ user: null });
  }
  try {
    const user = await db.select({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      sport: users.sport,
      position: users.position,
      teamId: users.teamId,
      createdAt: users.createdAt,
    }).from(users).where(eq(users.id, req.session.userId)).get();
    res.json({ user: user || null });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { email, password, name, role, sport, position, teamCode } = req.body;
  if (!email || !password || !name || !role) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    // Check email not taken
    const existing = await db.select().from(users).where(eq(users.email, email)).get();
    if (existing) return res.status(400).json({ error: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 10);
    const now = new Date().toISOString();

    let teamId: number | null = null;
    if (role === 'athlete' && teamCode) {
      const team = await db.select().from(teams).where(eq(teams.joinCode, teamCode.toUpperCase())).get();
      if (!team) return res.status(400).json({ error: 'Invalid team code' });
      teamId = team.id;
    }

    const result = await db.insert(users).values({
      email,
      passwordHash,
      name,
      role,
      sport: sport || null,
      position: position || null,
      teamId,
      createdAt: now,
    }).returning({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      sport: users.sport,
      position: users.position,
      teamId: users.teamId,
      createdAt: users.createdAt,
    });

    const newUser = result[0];

    req.session.userId = newUser.id;
    req.session.userRole = newUser.role as 'coach' | 'athlete';

    res.status(201).json({ user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });

  try {
    const user = await db.select().from(users).where(eq(users.email, email)).get();
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    req.session.userId = user.id;
    req.session.userRole = user.role as 'coach' | 'athlete';

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        sport: user.sport,
        position: user.position,
        teamId: user.teamId,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ ok: true });
  });
});

export default router;

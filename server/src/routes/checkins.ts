import { Router } from 'express';
import { db } from '../db/index';
import { dailyCheckins } from '../db/schema';
import { eq, and, gte, desc } from 'drizzle-orm';
import { requireAuth } from '../middleware/requireAuth';
import { sendMessage, getInitialMessage, ConversationMessage } from '../services/gemini';

const router = Router();

// GET /api/checkins/today
router.get('/today', requireAuth, async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const checkin = await db.select().from(dailyCheckins)
      .where(and(
        eq(dailyCheckins.athleteId, req.session.userId!),
        eq(dailyCheckins.date, today)
      )).get();

    if (!checkin) return res.json({ checkin: null });

    res.json({
      checkin: {
        ...checkin,
        conversation: JSON.parse(checkin.conversation),
        themes: checkin.themes ? JSON.parse(checkin.themes) : [],
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/checkins/start — start a new check-in for today
router.post('/start', requireAuth, async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    // Check if already has a completed checkin today
    const existing = await db.select().from(dailyCheckins)
      .where(and(
        eq(dailyCheckins.athleteId, req.session.userId!),
        eq(dailyCheckins.date, today)
      )).get();

    if (existing && existing.completedAt) {
      return res.status(400).json({
        error: 'Check-in already completed today',
        checkin: {
          ...existing,
          conversation: JSON.parse(existing.conversation),
          themes: existing.themes ? JSON.parse(existing.themes) : [],
        }
      });
    }

    // If in-progress checkin exists, return it
    if (existing && !existing.completedAt) {
      const conversation: ConversationMessage[] = JSON.parse(existing.conversation);
      // Get last model message
      const lastModelMsg = [...conversation].reverse().find(m => m.role === 'model');
      return res.json({
        checkinId: existing.id,
        message: lastModelMsg?.content || "Let's continue your check-in.",
        conversation: conversation,
      });
    }

    // Get Gemini's opening message
    let initialMessage: string;
    try {
      initialMessage = await getInitialMessage();
    } catch (err) {
      console.error('Gemini init error:', err instanceof Error ? err.message : err);
      initialMessage = "Good morning. How are you feeling mentally going into today?";
    }

    const conversation: ConversationMessage[] = [
      { role: 'model', content: initialMessage }
    ];

    const result = await db.insert(dailyCheckins).values({
      athleteId: req.session.userId!,
      date: today,
      conversation: JSON.stringify(conversation),
    }).returning();

    res.status(201).json({
      checkinId: result[0].id,
      message: initialMessage,
      conversation,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/checkins/:id/message — send athlete message, get AI reply
router.post('/:id/message', requireAuth, async (req, res) => {
  const { content } = req.body;
  if (!content || typeof content !== 'string') {
    return res.status(400).json({ error: 'Message content required' });
  }

  try {
    const checkin = await db.select().from(dailyCheckins)
      .where(and(
        eq(dailyCheckins.id, parseInt(req.params.id)),
        eq(dailyCheckins.athleteId, req.session.userId!)
      )).get();

    if (!checkin) return res.status(404).json({ error: 'Check-in not found' });
    if (checkin.completedAt) return res.status(400).json({ error: 'Check-in already completed' });

    const conversation: ConversationMessage[] = JSON.parse(checkin.conversation);

    // Get only previous model messages as history (user message will be sent fresh)
    const historyForGemini = conversation.slice(0, -1); // exclude last model message (it's the prompt)
    // Actually send entire conversation as history, then user message
    // The conversation array has model messages and user messages interleaved
    // The first message is always from model. We send the entire history except the user message we're adding now.
    void historyForGemini; // suppress unused variable warning

    let reply: string;
    let assessment = null;

    try {
      const result = await sendMessage(conversation, content);
      reply = result.reply;
      assessment = result.assessment;
    } catch (err) {
      console.error('Gemini error:', err instanceof Error ? err.message : err);
      reply = "I'm having trouble connecting right now. Please try again in a moment.";
    }

    // Update conversation
    conversation.push({ role: 'user', content });
    conversation.push({ role: 'model', content: reply });

    const updateData: {
      conversation: string;
      themes?: string;
      readinessScore?: number;
      summary?: string;
      recommendedSessionType?: string;
      completedAt?: string;
    } = {
      conversation: JSON.stringify(conversation),
    };

    if (assessment) {
      updateData.readinessScore = assessment.readiness_score;
      updateData.summary = assessment.summary;
      updateData.themes = JSON.stringify(assessment.themes);
      updateData.recommendedSessionType = assessment.recommended_session_type;
      updateData.completedAt = new Date().toISOString();
    }

    await db.update(dailyCheckins)
      .set(updateData)
      .where(eq(dailyCheckins.id, checkin.id));

    res.json({
      message: reply,
      isComplete: !!assessment,
      score: assessment?.readiness_score,
      summary: assessment?.summary,
      themes: assessment?.themes,
      recommendedSessionType: assessment?.recommended_session_type,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/checkins/history?days=30
router.get('/history', requireAuth, async (req, res) => {
  try {
    const days = parseInt(req.query.days as string) || 30;
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const checkins = await db.select({
      id: dailyCheckins.id,
      athleteId: dailyCheckins.athleteId,
      date: dailyCheckins.date,
      readinessScore: dailyCheckins.readinessScore,
      summary: dailyCheckins.summary,
      themes: dailyCheckins.themes,
      recommendedSessionType: dailyCheckins.recommendedSessionType,
      completedAt: dailyCheckins.completedAt,
    }).from(dailyCheckins)
      .where(and(
        eq(dailyCheckins.athleteId, req.session.userId!),
        gte(dailyCheckins.date, since)
      ))
      .orderBy(desc(dailyCheckins.date))
      .all();

    const formatted = checkins.map(c => ({
      ...c,
      themes: c.themes ? JSON.parse(c.themes) : [],
    }));

    res.json({ checkins: formatted });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;

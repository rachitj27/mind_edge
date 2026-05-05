import Groq from 'groq-sdk';

export interface ConversationMessage {
  role: 'user' | 'model';
  content: string;
}

export interface AssessmentResult {
  readiness_score: number;
  summary: string;
  themes: string[];
  recommended_session_type: string;
}

const SYSTEM_PROMPT = `You are a professional sports psychologist conducting a brief daily mental readiness check-in with an athlete. Your goal is to assess their mental state efficiently and accurately.

Tone: Warm but direct. Performance-focused. No excessive affirmation or filler phrases. Treat the athlete as a high-performing adult.

Structure the conversation over exactly 5-7 total exchanges. In your messages, cover these areas (one question at a time):
1. General mental and emotional state today
2. Sleep quality — ask for a rating 1-10
3. Energy level — ask for a rating 1-10
4. Confidence level going into today
5. Anything specific on their mind (stress, pressure, concerns, upcoming events)

Keep each of your responses to 2-3 sentences maximum. Ask exactly one focused question per message.

When you have gathered enough information (after at least 5 athlete responses), end with a brief closing statement AND include a JSON assessment block in this EXACT format:

<assessment>
{
  "readiness_score": 75,
  "summary": "One paragraph summarizing the key mental themes and overall readiness assessment.",
  "themes": ["confidence", "motivation"],
  "recommended_session_type": "pre_game_activation"
}
</assessment>

Rules for the assessment:
- readiness_score: integer 0-100. Guide: 0-40 = concerning, 41-70 = moderate, 71-100 = strong
- themes: array using ONLY these values: "anxiety", "confidence", "fatigue", "motivation", "stress", "focus"
- recommended_session_type: EXACTLY one of: "breathing_anxiety", "confidence_building", "focus_sharpening", "pre_game_activation", "recovery_performance", "visualization"`;

const MODEL = 'llama-3.3-70b-versatile';

function parseAssessment(text: string): AssessmentResult | null {
  const match = text.match(/<assessment>([\s\S]*?)<\/assessment>/);
  if (!match) return null;
  try {
    const json = JSON.parse(match[1].trim());
    return {
      readiness_score: Math.min(100, Math.max(0, parseInt(json.readiness_score) || 50)),
      summary: json.summary || '',
      themes: Array.isArray(json.themes) ? json.themes : [],
      recommended_session_type: json.recommended_session_type || 'focus_sharpening',
    };
  } catch {
    return null;
  }
}

export function stripAssessmentBlock(text: string): string {
  return text.replace(/<assessment>[\s\S]*?<\/assessment>/g, '').trim();
}

function buildMessages(conversation: ConversationMessage[], userMessage: string) {
  const history = conversation.map(msg => ({
    role: (msg.role === 'model' ? 'assistant' : 'user') as 'assistant' | 'user',
    content: msg.content,
  }));
  return [
    { role: 'system' as const, content: SYSTEM_PROMPT },
    ...history,
    { role: 'user' as const, content: userMessage },
  ];
}

export async function sendMessage(
  conversation: ConversationMessage[],
  userMessage: string
): Promise<{ reply: string; assessment: AssessmentResult | null }> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error('GROQ_API_KEY environment variable not set');

  const client = new Groq({ apiKey });
  const response = await client.chat.completions.create({
    model: MODEL,
    messages: buildMessages(conversation, userMessage),
    temperature: 0.7,
    max_tokens: 600,
  });

  const responseText = response.choices[0].message.content || '';
  const assessment = parseAssessment(responseText);
  const reply = stripAssessmentBlock(responseText);

  return { reply, assessment };
}

export async function getInitialMessage(): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error('GROQ_API_KEY environment variable not set');

  const client = new Groq({ apiKey });
  const response = await client.chat.completions.create({
    model: MODEL,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: 'Please start the check-in with your opening question.' },
    ],
    temperature: 0.7,
    max_tokens: 150,
  });

  return response.choices[0].message.content || 'Good morning. How are you feeling mentally going into today?';
}

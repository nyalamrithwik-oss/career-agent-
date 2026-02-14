import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { getSystemPromptWithTier, getChatCompletion } from '@/lib/openai/client';
import { getAgeTier } from '@/utils/helpers';

const MAX_HISTORY = 20;

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { message } = await request.json();
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message required' }, { status: 400 });
    }

    // Get profile and age tier
    const { data: profile } = await supabase.from('profiles').select('date_of_birth, full_name').eq('id', user.id).single();
    const ageTier = profile?.date_of_birth ? getAgeTier(profile.date_of_birth) : 'discoverer';
    let systemPrompt = getSystemPromptWithTier(ageTier);

    // Inject assessment profile context if available (Phase 4 enhancement)
    const { data: assessmentProfile } = await supabase
      .from('assessment_profiles')
      .select('riasec, gardner, big_five, completed_games, assessment_progress')
      .eq('user_id', user.id)
      .single();

    if (assessmentProfile && assessmentProfile.assessment_progress > 0) {
      const profileContext = buildProfileContext(assessmentProfile, profile?.full_name);
      systemPrompt += `\n\n${profileContext}`;
    }

    // Load chat history
    const { data: recentMessages } = await supabase
      .from('chat_messages')
      .select('role, content')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
      .limit(MAX_HISTORY);

    const history = (recentMessages ?? []).map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content }));
    const apiMessages: { role: 'system' | 'user' | 'assistant'; content: string }[] = [
      { role: 'system', content: systemPrompt },
      ...history,
      { role: 'user', content: message },
    ];

    const reply = await getChatCompletion(apiMessages, { temperature: 0.8, max_tokens: 500 });

    // Save messages
    await supabase.from('chat_messages').insert([
      { user_id: user.id, role: 'user', content: message },
      { user_id: user.id, role: 'assistant', content: reply },
    ]);

    // Trigger assessment extraction every 10 messages (Phase 4)
    const messageCount = (recentMessages?.length ?? 0) + 2;
    if (messageCount % 10 === 0 && messageCount > 0) {
      extractAssessmentFromChat(user.id, recentMessages ?? []).catch(console.error);
    }

    return NextResponse.json({ message: reply });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json({ error: 'Failed to get response' }, { status: 500 });
  }
}

/**
 * Build profile context string for the system prompt
 */
function buildProfileContext(
  assessment: { riasec: Record<string, number>; gardner: Record<string, number>; big_five: Record<string, number>; completed_games: string[]; assessment_progress: number },
  name?: string
): string {
  const parts: string[] = [
    `STUDENT ASSESSMENT PROFILE${name ? ` (${name})` : ''}:`,
    `Progress: ${assessment.assessment_progress}% complete (${assessment.completed_games?.length || 0} games played)`,
  ];

  if (assessment.riasec) {
    const topRiasec = Object.entries(assessment.riasec)
      .sort(([, a], [, b]) => (b as number) - (a as number))
      .slice(0, 3)
      .map(([k, v]) => `${k}: ${v}`);
    if (topRiasec.length > 0) parts.push(`Top RIASEC: ${topRiasec.join(', ')}`);
  }

  if (assessment.gardner) {
    const topGardner = Object.entries(assessment.gardner)
      .sort(([, a], [, b]) => (b as number) - (a as number))
      .slice(0, 3)
      .map(([k, v]) => `${k}: ${v}`);
    if (topGardner.length > 0) parts.push(`Top Intelligences: ${topGardner.join(', ')}`);
  }

  parts.push('Use this profile to personalize your guidance. Reference their strengths naturally in conversation.');

  return parts.join('\n');
}

/**
 * Background: extract RIASEC/Gardner signals from chat history
 */
async function extractAssessmentFromChat(userId: string, messages: { role: string; content: string }[]) {
  try {
    const recentUserMessages = messages
      .filter(m => m.role === 'user')
      .slice(-10)
      .map(m => m.content)
      .join('\n');

    if (recentUserMessages.length < 100) return; // Not enough data

    const extractionPrompt = `Based on this student's chat messages, estimate their psychological profile scores (0-100).
Return ONLY valid JSON with these exact keys:

{
  "riasec": { "realistic": N, "investigative": N, "artistic": N, "social": N, "enterprising": N, "conventional": N },
  "gardner": { "linguistic": N, "logical_mathematical": N, "spatial": N, "musical": N, "bodily_kinesthetic": N, "interpersonal": N, "intrapersonal": N, "naturalistic": N },
  "big_five": { "openness": N, "conscientiousness": N, "extraversion": N, "agreeableness": N, "neuroticism": N }
}

Student messages:
${recentUserMessages}`;

    const result = await getChatCompletion(
      [{ role: 'system', content: 'You are a psychometric assessment AI. Return ONLY valid JSON.' }, { role: 'user', content: extractionPrompt }],
      { temperature: 0.3, max_tokens: 400 }
    );

    const parsed = JSON.parse(result);

    const supabase = createServerSupabaseClient();
    await supabase
      .from('assessment_profiles')
      .update({
        riasec: parsed.riasec,
        gardner: parsed.gardner,
        big_five: parsed.big_five,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId);
  } catch {
    // Silent fail — extraction is best-effort
  }
}

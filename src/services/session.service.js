import { supabase } from '../config/supabase';
import { USE_MOCK_DATA, MOCK_SESSIONS, MOCK_MESSAGES } from '../utils/constants';

function generateId() {
  // Hardcoding the ID the user inserted in Supabase to ensure n8n can find the message history.
  return 'b2c3d4e5-0001-4000-8000-000000000001';
}

export async function createSession(userId, scenarioId) {
  const id = generateId();
  if (USE_MOCK_DATA) {
    return { data: { id, user_id: userId, scenario_id: scenarioId, status: 'active', total_turns: 0, started_at: new Date().toISOString() }, error: null };
  }
  const { data, error } = await supabase.from('sessions').insert({
    user_id: userId,
    scenario_id: scenarioId,
    status: 'active',
    total_turns: 0,
    started_at: new Date().toISOString(),
  }).select().single();
  return { data, error };
}

export async function updateSession(sessionId, updates) {
  if (USE_MOCK_DATA) {
    return { data: { id: sessionId, ...updates }, error: null };
  }
  const { data, error } = await supabase.from('sessions').update(updates).eq('id', sessionId).select().single();
  return { data, error };
}

export async function fetchSession(sessionId) {
  if (USE_MOCK_DATA) {
    const session = MOCK_SESSIONS.find(s => s.id === sessionId) || { id: sessionId, status: 'active', total_turns: 0, scenario_id: 'scenario-1', started_at: new Date().toISOString() };
    return { data: session, error: null };
  }
  const { data, error } = await supabase.from('sessions').select('*, scenarios(*)').eq('id', sessionId).single();
  return { data, error };
}

export async function fetchSessionHistory(userId) {
  if (USE_MOCK_DATA) {
    await new Promise(r => setTimeout(r, 300));
    return { data: MOCK_SESSIONS, error: null };
  }
  const { data, error } = await supabase
    .from('sessions')
    .select('*, scenarios(*), evaluations(*)')
    .eq('user_id', userId)
    .order('started_at', { ascending: false });
  return { data, error };
}

export async function fetchMessages(sessionId) {
  if (USE_MOCK_DATA) {
    return { data: MOCK_MESSAGES, error: null };
  }
  const { data, error } = await supabase.from('messages').select('*').eq('session_id', sessionId).order('turn_number', { ascending: true });
  return { data, error };
}

export async function addMessage(sessionId, role, content, turnNumber) {
  if (USE_MOCK_DATA) {
    return { data: { id: 'msg-' + Date.now(), session_id: sessionId, role, content, turn_number: turnNumber, created_at: new Date().toISOString() }, error: null };
  }
  const { data, error } = await supabase.from('messages').insert({
    session_id: sessionId,
    role,
    content,
    turn_number: turnNumber,
  }).select().single();
  return { data, error };
}

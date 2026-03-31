import { supabase } from '../config/supabase';
import { USE_MOCK_DATA } from '../utils/constants';

export async function fetchCoachingMessages(sessionId) {
  if (USE_MOCK_DATA) {
    return { data: [], error: null };
  }
  const { data, error } = await supabase.from('coaching_messages').select('*').eq('session_id', sessionId).order('created_at', { ascending: true });
  return { data, error };
}

export async function addCoachingMessage(sessionId, role, content) {
  if (USE_MOCK_DATA) {
    return { data: { id: 'cmsg-' + Date.now(), session_id: sessionId, role, content, created_at: new Date().toISOString() }, error: null };
  }
  const { data, error } = await supabase.from('coaching_messages').insert({
    session_id: sessionId,
    role,
    content,
  }).select().single();
  return { data, error };
}

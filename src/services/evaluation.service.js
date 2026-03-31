import { supabase } from '../config/supabase';
import { USE_MOCK_DATA, MOCK_EVALUATION } from '../utils/constants';

export async function fetchEvaluation(sessionId) {
  const { data, error } = await supabase.from('evaluations').select('*').eq('session_id', sessionId).single();
  return { data, error };
}

export async function storeEvaluation(sessionId, evaluationData) {
  if (USE_MOCK_DATA) {
    return { data: { id: 'eval-' + Date.now(), session_id: sessionId, ...evaluationData }, error: null };
  }
  const { data, error } = await supabase.from('evaluations').insert({
    session_id: sessionId,
    ...evaluationData,
  }).select().single();
  return { data, error };
}

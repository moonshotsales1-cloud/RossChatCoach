import { supabase } from '../config/supabase';
import { USE_MOCK_DATA, MOCK_SCENARIOS } from '../utils/constants';

export async function fetchScenarios() {
  // Keeping mock scenarios per user request while other services switch to live
  await new Promise(r => setTimeout(r, 300));
  return { data: MOCK_SCENARIOS, error: null };
}

export async function fetchScenarioById(id) {
  if (USE_MOCK_DATA) {
    const scenario = MOCK_SCENARIOS.find(s => s.id === id);
    return { data: scenario || MOCK_SCENARIOS[0], error: null };
  }
  const { data, error } = await supabase.from('scenarios').select('*').eq('id', id).single();
  return { data, error };
}

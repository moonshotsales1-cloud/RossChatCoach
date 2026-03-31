import { supabase } from '../config/supabase';
import { USE_MOCK_DATA } from '../utils/constants';

export async function signIn(email, password) {
  // Bypassing real auth for testing phase so chat/n8n can be tested without valid Supabase secrets.
  await new Promise(r => setTimeout(r, 500));
  return { user: { id: '2030a277-325f-45fa-aaf9-3e2741c0fbd8', email, user_metadata: { full_name: 'Test Rep' } }, error: null };
}

export async function signUp(email, password, fullName) {
  if (USE_MOCK_DATA) {
    await new Promise(r => setTimeout(r, 500));
    return { user: { id: '550e8400-e29b-41d4-a716-446655440000', email, user_metadata: { full_name: fullName } }, error: null };
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });
  return { user: data?.user, error };
}

export async function signOut() {
  if (USE_MOCK_DATA) return { error: null };
  const { error } = await supabase.auth.signOut();
  return { error };
}

export async function getUser() {
  if (USE_MOCK_DATA) {
    return { user: { id: '550e8400-e29b-41d4-a716-446655440000', email: 'alex@ross-ai.io', user_metadata: { full_name: 'Alex Harrison' } } };
  }
  const { data } = await supabase.auth.getUser();
  return { user: data?.user };
}

export async function getSession() {
  if (USE_MOCK_DATA) {
    return { session: { user: { id: '2030a277-325f-45fa-aaf9-3e2741c0fbd8', email: 'test@rosscoach.com', user_metadata: { full_name: 'Test Rep' } } } };
  }
  const { data } = await supabase.auth.getSession();
  return { session: data?.session };
}

export async function updateUser(updates) {
  if (USE_MOCK_DATA) {
    await new Promise(r => setTimeout(r, 500));
    return { user: { id: '550e8400-e29b-41d4-a716-446655440000', ...updates }, error: null };
  }
  const { data, error } = await supabase.auth.updateUser(updates);
  return { user: data?.user, error };
}

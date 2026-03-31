export const N8N_WEBHOOKS = {
  PROSPECT_CHAT: import.meta.env.VITE_N8N_PROSPECT_WEBHOOK || 'https://your-n8n-instance.com/webhook/prospect-chat',
  ANALYZE_SESSION: import.meta.env.VITE_N8N_ANALYZER_WEBHOOK || 'https://your-n8n-instance.com/webhook/analyze-session',
  COACH_CHAT: import.meta.env.VITE_N8N_COACH_WEBHOOK || 'https://your-n8n-instance.com/webhook/coach-chat',
};

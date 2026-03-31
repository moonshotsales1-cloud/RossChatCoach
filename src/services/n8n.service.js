import { N8N_WEBHOOKS } from '../config/n8n';
import { USE_MOCK_DATA } from '../utils/constants';

const MOCK_PROSPECT_RESPONSES = [
  "I see the potential, but our board just approved a cost-reduction initiative. How would you position this internally as a cost-saving measure rather than a new expense?",
  "That's interesting. But we've been burned before by vendors who promised automation and delivered complexity. Can you walk me through the implementation risk?",
  "I'll give you credit for doing your homework. But my CTO is very protective of our current stack. How would you handle his concerns about integration overhead?",
  "The ROI numbers look compelling on paper, but I need to see a case study from a similar company in our vertical. Do you have one?",
  "Let me be direct — we're also evaluating two other solutions. What would make you the clear winner if I put all three proposals side by side?",
];

let mockResponseIndex = 0;

export async function sendProspectMessage(sessionId, userId, message, scenarioId) {
  // Always live for testing phase
  console.log('Testing Phase: Calling LIVE prospect webhook');
  const response = await fetch(N8N_WEBHOOKS.PROSPECT_CHAT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id: sessionId, user_id: userId, message, scenario_id: scenarioId }),
  });
  if (!response.ok) throw new Error('Prospect bot request failed');
  return response.json();
}

export async function sendAnalyzerMessage(sessionId, userId, message, scenarioId) {
  // Always live for testing phase
  console.log('Testing Phase: Calling LIVE analyzer webhook');
  const response = await fetch(N8N_WEBHOOKS.ANALYZE_SESSION, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id: sessionId, user_id: userId, message, scenario_id: scenarioId }),
  });
  if (!response.ok) throw new Error('Analyzer request failed');
  return response.json();
}

const MOCK_COACH_RESPONSES = [
  "Great question! When facing price objections, the **\"Value Mirror\"** technique is very effective. Instead of defending the price, reflect the prospect's own business goals back at them. For example: \"I understand flexibility is key for your growth. Our model guarantees no hidden scale-up costs, saving you 15% annually.\"",
  "Let's practice that scenario. I'll be the skeptical buyer. Pitch me your solution focusing on ROI rather than features. Remember — lead with the outcome, not the product. Ready when you are!",
  "Excellent attempt! You improved your data-driven approach significantly. One more thing — try adding a **closing question** at the end of each response to maintain control of the conversation flow.",
];

let mockCoachIndex = 0;

export async function sendCoachMessage(sessionId, userId, message) {
  // Always live for testing phase
  console.log('Testing Phase: Calling LIVE coach webhook');
  const response = await fetch(N8N_WEBHOOKS.COACH_CHAT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id: sessionId, user_id: userId, message }),
  });
  if (!response.ok) throw new Error('Coach bot request failed');
  return response.json();
}

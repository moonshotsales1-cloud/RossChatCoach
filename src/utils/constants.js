export const MAX_TURNS = 15;

export const SCORING_DIMENSIONS = [
  { key: 'relevance', label: 'Relevance' },
  { key: 'structure', label: 'Structure' },
  { key: 'persuasiveness', label: 'Persuasiveness' },
  { key: 'tone', label: 'Tone' },
  { key: 'conciseness', label: 'Conciseness' },
];

export const STAGES = [
  { key: 'cold_call', label: 'Cold Call', icon: 'phone_callback', color: 'primary' },
  { key: 'discovery', label: 'Discovery', icon: 'search_check', color: 'tertiary' },
  { key: 'objection_handling', label: 'Objection', icon: 'shield_question', color: 'secondary' },
  { key: 'closing', label: 'Closing', icon: 'verified', color: 'primary-container' },
];

export const DIFFICULTY_CONFIG = {
  easy: { label: 'Easy', bg: 'bg-primary/10', border: 'border-primary/20', text: 'text-primary' },
  medium: { label: 'Medium', bg: 'bg-primary/10', border: 'border-primary/20', text: 'text-primary' },
  hard: { label: 'Hard', bg: 'bg-error-container/20', border: 'border-error/30', text: 'text-error' },
};

export const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';

export const MOCK_SCENARIOS = [
  {
    id: '0234b63c-edd1-4edc-8058-933a28082423',
    title: 'The Skeptical CFO',
    description: 'Negotiate a 24-month enterprise contract with a CFO who is laser-focused on immediate ROI and overhead reduction.',
    industry: 'Fintech',
    stage: 'objection_handling',
    difficulty: 'hard',
    prospect_name: 'Marcus Vane',
    prospect_title: 'CFO',
    prospect_avatar_url: null,
    estimated_minutes: 15,
    max_turns: 15,
    icon: 'account_balance',
    icon_color: 'primary',
  },
  {
    id: '11111111-1111-1111-1111-111111111111',
    title: 'Agile Founder',
    description: 'Pitch a seed-stage founder on why your premium solution is worth the equity-burn compared to open-source alternatives.',
    industry: 'SaaS',
    stage: 'discovery',
    difficulty: 'medium',
    prospect_name: 'Sarah Chen',
    prospect_title: 'CEO & Founder',
    prospect_avatar_url: null,
    estimated_minutes: 10,
    max_turns: 15,
    icon: 'rocket_launch',
    icon_color: 'tertiary',
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    title: 'The Security Auditor',
    description: 'Navigate a rigorous technical vetting process where the stakeholder is highly protective of their legacy infrastructure.',
    industry: 'Cybersecurity',
    stage: 'objection_handling',
    difficulty: 'hard',
    prospect_name: 'Elena Rodriguez',
    prospect_title: 'CISO',
    prospect_avatar_url: null,
    estimated_minutes: 20,
    max_turns: 15,
    icon: 'security',
    icon_color: 'secondary',
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    title: 'Pharma Director',
    description: 'A warm lead looking to modernize clinical trials. Focus on compliance features and ease of data migration.',
    industry: 'Healthcare',
    stage: 'closing',
    difficulty: 'easy',
    prospect_name: 'Dr. Aris Thorne',
    prospect_title: 'Director of Clinical Ops',
    prospect_avatar_url: null,
    estimated_minutes: 8,
    max_turns: 15,
    icon: 'clinical_notes',
    icon_color: 'primary-container',
  },
];

export const MOCK_SESSIONS = [
  {
    id: 'session-1',
    scenario_id: 'scenario-1',
    status: 'completed',
    total_turns: 12,
    started_at: '2023-10-24T14:30:00Z',
    completed_at: '2023-10-24T15:00:00Z',
    scenario: MOCK_SCENARIOS[0],
    evaluation: { overall_score: 88 },
  },
  {
    id: 'session-2',
    scenario_id: 'scenario-2',
    status: 'abandoned',
    total_turns: 5,
    started_at: '2023-10-22T09:15:00Z',
    completed_at: null,
    scenario: MOCK_SCENARIOS[1],
    evaluation: { overall_score: 42 },
  },
  {
    id: 'session-3',
    scenario_id: 'scenario-3',
    status: 'completed',
    total_turns: 14,
    started_at: '2023-10-20T16:45:00Z',
    completed_at: '2023-10-20T17:15:00Z',
    scenario: MOCK_SCENARIOS[2],
    evaluation: { overall_score: 94 },
  },
  {
    id: 'session-4',
    scenario_id: 'scenario-4',
    status: 'completed',
    total_turns: 10,
    started_at: '2023-10-18T11:00:00Z',
    completed_at: '2023-10-18T11:20:00Z',
    scenario: MOCK_SCENARIOS[3],
    evaluation: { overall_score: 76 },
  },
];

export const MOCK_EVALUATION = {
  id: 'eval-1',
  session_id: 'session-1',
  overall_score: 84,
  scores: { relevance: 92, structure: 78, persuasiveness: 64, tone: 88, conciseness: 74 },
  key_moments: [
    { turn: 4, type: 'positive', quote: 'While I understand the budget constraints, our solution reduces operational overhead by 24% in the first quarter alone.', note: 'Excellent data-driven pivot. You addressed the objection by immediately shifting to quantifiable value.' },
    { turn: 7, type: 'negative', quote: "If you're not ready to commit now, we can maybe circle back next month when you have more bandwidth.", note: 'Passive language detected. "Maybe" and "Circle back" reduce authority. Try an assumptive close instead.' },
    { turn: 12, type: 'positive', quote: 'Which implementation timeline aligns better with your Q4 goals: a standard 4-week rollout or the expedited 10-day sprint?', note: 'Strong choice-architecture technique. You guided the prospect toward a decision rather than a yes/no.' },
  ],
  improvement_areas: ['objection handling', 'closing technique'],
  coaching_points: ['Lead with data when addressing budget concerns', 'Use assumptive closes instead of passive language'],
};

export const MOCK_MESSAGES = [
  { id: 'm1', role: 'prospect', content: "I appreciate the presentation, but I'm still not seeing how this \"AI-first\" approach justifies the 40% premium over our current vendor. We have a mandate to cut OpEx, not inflate it. What specifically makes this worth the risk?", turn_number: 1 },
  { id: 'm2', role: 'rep', content: "That's a fair point, Sarah. Most of our clients initially see this as an added cost. However, the 40% premium is actually an investment in reducing your total cost of ownership. By automating the triage layer, we're seeing teams like yours reduce manual ticket volume by 65% within the first quarter. Would you be open to looking at the ROI projection for your specific headcount?", turn_number: 2 },
  { id: 'm3', role: 'prospect', content: '"Automation" is a buzzword every vendor uses. We\'ve tried automated triage before and it just ended up frustrating our high-tier accounts. How is your logic different? I\'m worried about the \'soft costs\' of a degraded customer experience.', turn_number: 3 },
];

// ─── Level System ────────────────────────────────────────────────────────────
export function calculateLevel(xp) {
  return Math.floor(Math.sqrt(xp / 100)) + 1
}

export function xpForLevel(level) {
  return (level - 1) * (level - 1) * 100
}

export function xpForNextLevel(level) {
  return level * level * 100
}

export function xpProgress(xp) {
  const level = calculateLevel(xp)
  const currentLevelXP = xpForLevel(level)
  const nextLevelXP = xpForNextLevel(level)
  const progress = xp - currentLevelXP
  const required = nextLevelXP - currentLevelXP
  return { progress, required, percentage: Math.min(Math.round((progress / required) * 100), 100) }
}

// ─── Level Titles ────────────────────────────────────────────────────────────
export const LEVEL_TIERS = [
  { min: 1, max: 2, title: 'Penny Starter', color: '#cd7f32', gradient: 'linear-gradient(135deg, #cd7f32, #b8860b)' },
  { min: 3, max: 5, title: 'Budget Apprentice', color: '#c0c0c0', gradient: 'linear-gradient(135deg, #c0c0c0, #a8a8a8)' },
  { min: 6, max: 9, title: 'Savings Warrior', color: '#ffd700', gradient: 'linear-gradient(135deg, #ffd700, #ffb020)' },
  { min: 10, max: 14, title: 'Wealth Builder', color: '#00d4aa', gradient: 'linear-gradient(135deg, #00d4aa, #10b981)' },
  { min: 15, max: 19, title: 'Finance Master', color: '#7c5cfc', gradient: 'linear-gradient(135deg, #7c5cfc, #a78bfa)' },
  { min: 20, max: 999, title: 'Money Legend', color: '#ff6b9d', gradient: 'linear-gradient(135deg, #ff6b9d, #c084fc, #60a5fa, #34d399)' },
]

export function getLevelTier(level) {
  return LEVEL_TIERS.find(t => level >= t.min && level <= t.max) || LEVEL_TIERS[0]
}

// ─── XP Awards ───────────────────────────────────────────────────────────────
export const XP_AWARDS = {
  ADD_TRANSACTION: 5,
  UNDER_BUDGET_CATEGORY: 50,
  COMPLETE_GOAL: 200,
  CONTRIBUTE_GOAL: 10,
  QUIZ_CORRECT: 15,
  DAILY_LOGIN: 10,
  RISK_PROFILE: 50,
  COMPLETE_LESSON: 25,
}

// ─── Achievement Definitions ─────────────────────────────────────────────────
export const ACHIEVEMENTS = [
  { key: 'first_transaction', name: 'First Step', desc: 'Log your first transaction', icon: '👣', xp: 25 },
  { key: 'budget_set', name: 'Budget Boss', desc: 'Set your first budget', icon: '📋', xp: 25 },
  { key: 'under_budget_1', name: 'Penny Pincher', desc: 'Stay under budget for 1 category', icon: '🪙', xp: 50 },
  { key: 'under_budget_all', name: 'Master Budgeter', desc: 'Stay under ALL budgets in a month', icon: '🏆', xp: 100 },
  { key: 'goal_created', name: 'Dream Starter', desc: 'Create your first savings goal', icon: '🌟', xp: 25 },
  { key: 'goal_25', name: 'Quarter Way', desc: 'Reach 25% of a savings goal', icon: '🔋', xp: 30 },
  { key: 'goal_50', name: 'Halfway Hero', desc: 'Reach 50% of a savings goal', icon: '⚡', xp: 50 },
  { key: 'goal_complete', name: 'Goal Crusher', desc: 'Complete a savings goal', icon: '🎯', xp: 200 },
  { key: 'streak_3', name: "Three's a Charm", desc: '3-day login streak', icon: '🔥', xp: 30 },
  { key: 'streak_7', name: 'Week Warrior', desc: '7-day streak', icon: '💪', xp: 70 },
  { key: 'streak_30', name: 'Monthly Maven', desc: '30-day streak', icon: '👑', xp: 300 },
  { key: 'quiz_perfect', name: 'Big Brain', desc: 'Score 100% on a quiz', icon: '🧠', xp: 50 },
  { key: 'quiz_5', name: 'Knowledge Seeker', desc: 'Complete 5 quizzes', icon: '📖', xp: 75 },
  { key: 'level_5', name: 'Rising Star', desc: 'Reach Level 5', icon: '⭐', xp: 0 },
  { key: 'level_10', name: 'Double Digits', desc: 'Reach Level 10', icon: '🌟', xp: 0 },
  { key: 'saver_1k', name: 'First Grand', desc: 'Save ₹1,000 total in goals', icon: '💎', xp: 50 },
  { key: 'saver_10k', name: 'Ten K Club', desc: 'Save ₹10,000 total in goals', icon: '💰', xp: 100 },
  { key: 'no_spend_day', name: 'No Spend Day', desc: 'Log zero expenses in a day', icon: '🧘', xp: 25 },
  { key: 'invest_quiz', name: 'Investor Mindset', desc: 'Complete risk assessment', icon: '📊', xp: 50 },
  { key: 'literacy_all', name: 'Finance Scholar', desc: 'Complete all lessons', icon: '🎓', xp: 200 },
]

// ─── Financial Tips ──────────────────────────────────────────────────────────
export const FINANCIAL_TIPS = [
  "The 50/30/20 rule: 50% needs, 30% wants, 20% savings.",
  "Start an emergency fund with 3-6 months of expenses.",
  "Automate your savings — set up a recurring transfer on payday.",
  "The best time to start investing was yesterday. The second best is today.",
  "Track every rupee for a month. You'll be surprised where your money goes.",
  "Compound interest is the 8th wonder of the world. Start your SIP early.",
  "Pay yourself first — save before you spend, not after.",
  "A budget isn't about restriction — it's about giving every rupee a purpose.",
  "Avoid lifestyle inflation when you get a raise. Save the difference.",
  "Review your subscriptions quarterly. Cancel what you don't use.",
  "Insurance protects your wealth. Get adequate term and health coverage.",
  "Don't invest in anything you don't understand.",
  "An emergency fund should be liquid — keep it in a savings account or liquid fund.",
  "Your credit score matters. Pay credit card bills in full every month.",
  "The latte factor: Small daily expenses add up to lakhs over years.",
]

// ─── Lessons ─────────────────────────────────────────────────────────────────
export const LESSONS = [
  {
    id: 'budgeting-basics',
    title: 'Budgeting Basics',
    subtitle: 'The 50/30/20 Rule',
    icon: '📊',
    difficulty: 'Beginner',
    duration: '5 min',
    content: `The 50/30/20 rule is the simplest budgeting framework:\n\n• **50% Needs** — Rent, groceries, utilities, insurance, EMIs\n• **30% Wants** — Dining out, entertainment, shopping, subscriptions\n• **20% Savings** — Emergency fund, investments, debt repayment\n\n**Example**: If you earn ₹50,000/month:\n- ₹25,000 for needs\n- ₹15,000 for wants\n- ₹10,000 for savings\n\n**Key takeaway**: Start by tracking where your money goes. You can't manage what you don't measure.`,
    quiz: [
      { q: 'In the 50/30/20 rule, what percentage goes to wants?', options: ['50%', '30%', '20%', '10%'], correct: 1 },
      { q: 'Which category does rent fall under?', options: ['Wants', 'Savings', 'Needs', 'Investments'], correct: 2 },
      { q: 'If you earn ₹60,000, how much should you save?', options: ['₹6,000', '₹12,000', '₹18,000', '₹30,000'], correct: 1 },
    ]
  },
  {
    id: 'emergency-fund',
    title: 'Emergency Funds',
    subtitle: 'Your Financial Safety Net',
    icon: '🛡️',
    difficulty: 'Beginner',
    duration: '4 min',
    content: `An emergency fund is money set aside for unexpected expenses — job loss, medical bills, or urgent repairs.\n\n**How much?** 3-6 months of expenses. If your monthly expenses are ₹30,000, aim for ₹90,000 - ₹1,80,000.\n\n**Where to keep it?**\n- Savings account (instant access)\n- Liquid mutual fund (slightly better returns)\n- NOT in stocks or FDs (too volatile or locked in)\n\n**How to build it:**\n1. Start with a goal of ₹10,000\n2. Automate ₹2,000-5,000/month\n3. Use windfalls (bonus, tax refund) to boost it\n\n**Rule**: Never touch it for non-emergencies. A sale on Amazon is NOT an emergency.`,
    quiz: [
      { q: 'How many months of expenses should your emergency fund cover?', options: ['1-2 months', '3-6 months', '12 months', '24 months'], correct: 1 },
      { q: 'Where should you keep your emergency fund?', options: ['Stocks', 'Fixed Deposit', 'Savings Account / Liquid Fund', 'Gold'], correct: 2 },
      { q: 'Which is NOT an emergency?', options: ['Job loss', 'Medical bill', 'Amazon sale', 'Car repair'], correct: 2 },
    ]
  },
  {
    id: 'compounding',
    title: 'Power of Compounding',
    subtitle: 'Time is Money, Literally',
    icon: '📈',
    difficulty: 'Beginner',
    duration: '5 min',
    content: `Compound interest means earning interest on your interest. Over time, this creates exponential growth.\n\n**Example**: ₹5,000/month SIP at 12% annual return:\n- After 10 years: ₹11.6 lakhs (invested ₹6 lakhs)\n- After 20 years: ₹49.9 lakhs (invested ₹12 lakhs)\n- After 30 years: ₹1.76 crores (invested ₹18 lakhs)\n\n**The earlier you start, the less you need to invest.**\n\nStarting at 25 vs 35 for the same retirement corpus means investing almost HALF the amount.\n\n**Rule of 72**: Divide 72 by your annual return to find how many years it takes to double your money. At 12%, your money doubles every 6 years.`,
    quiz: [
      { q: 'What does compound interest earn interest on?', options: ['Only the principal', 'Principal + accumulated interest', 'Only the last year', 'Government bonds'], correct: 1 },
      { q: 'Using the Rule of 72, at 12% return, money doubles in...', options: ['4 years', '6 years', '8 years', '12 years'], correct: 1 },
      { q: 'Why is starting early better for compounding?', options: ['More tax benefits', 'Time multiplies your gains exponentially', 'Banks give higher rates', 'Less paperwork'], correct: 1 },
    ]
  },
  {
    id: 'credit-score',
    title: 'Credit Score 101',
    subtitle: 'Your Financial Reputation',
    icon: '📋',
    difficulty: 'Intermediate',
    duration: '5 min',
    content: `Your credit score (CIBIL score in India) ranges from 300-900. Above 750 is considered good.\n\n**What affects it:**\n- **Payment history (35%)** — Pay bills on time, always\n- **Credit utilization (30%)** — Use less than 30% of credit limit\n- **Credit age (15%)** — Don't close old credit cards\n- **Credit mix (10%)** — Mix of cards, loans is good\n- **New credit (10%)** — Don't apply for too many at once\n\n**Why it matters:**\n- Loan approvals and interest rates\n- Rental applications\n- Insurance premiums\n- Some job applications\n\n**Quick fixes:**\n1. Set up auto-pay for all bills\n2. Keep credit utilization under 30%\n3. Check your report for errors annually`,
    quiz: [
      { q: 'What is considered a good CIBIL score?', options: ['Above 500', 'Above 650', 'Above 750', 'Above 900'], correct: 2 },
      { q: 'What impacts your credit score the MOST?', options: ['Credit mix', 'Payment history', 'New credit applications', 'Account age'], correct: 1 },
      { q: 'What percentage of your credit limit should you ideally use?', options: ['Less than 30%', 'Less than 50%', 'Less than 80%', '100%'], correct: 0 },
    ]
  },
  {
    id: 'tax-planning',
    title: 'Tax Planning Basics',
    subtitle: 'Legal Ways to Save Tax',
    icon: '🏛️',
    difficulty: 'Intermediate',
    duration: '6 min',
    content: `Tax planning isn't about tax evasion — it's using legal provisions to minimize your tax liability.\n\n**Old Regime Deductions:**\n- **Section 80C (₹1.5L)**: PPF, ELSS, LIC, EPF, Home loan principal\n- **Section 80D (₹25K-75K)**: Health insurance premiums\n- **Section 80E**: Education loan interest (no limit)\n- **Section 24 (₹2L)**: Home loan interest\n- **NPS (₹50K extra)**: Section 80CCD(1B)\n\n**New Regime**: Lower tax rates but no deductions.\n\n**Which to choose?** If your deductions exceed ₹3-4L, old regime is usually better. Use an online calculator to compare.\n\n**Pro tip**: Don't invest just for tax saving. Choose instruments that align with your goals (ELSS for equity, PPF for safety).`,
    quiz: [
      { q: 'What is the maximum deduction under Section 80C?', options: ['₹1 lakh', '₹1.5 lakh', '₹2 lakh', '₹2.5 lakh'], correct: 1 },
      { q: 'Which is NOT covered under Section 80C?', options: ['ELSS', 'PPF', 'Health Insurance', 'EPF'], correct: 2 },
      { q: 'When is old tax regime generally better?', options: ['Always', 'When deductions exceed ₹3-4L', 'For salaried employees only', 'Never'], correct: 1 },
    ]
  },
  {
    id: 'mutual-funds',
    title: 'Mutual Funds 101',
    subtitle: 'SIPs and How to Start',
    icon: '🏦',
    difficulty: 'Intermediate',
    duration: '6 min',
    content: `Mutual funds pool money from many investors to invest in stocks, bonds, or both.\n\n**Types:**\n- **Equity funds**: Invest in stocks. Higher risk, higher returns (12-15% long-term)\n- **Debt funds**: Invest in bonds. Lower risk (6-8%)\n- **Hybrid funds**: Mix of both\n- **Index funds**: Track market indices like Nifty 50. Low fees, great returns\n\n**SIP (Systematic Investment Plan):**\n- Invest a fixed amount monthly (as low as ₹500)\n- Rupee cost averaging removes the need to time the market\n- Automatic and disciplined\n\n**How to start:**\n1. Get KYC done (takes 15 min online)\n2. Choose a platform (Groww, Zerodha, Kuvera)\n3. Start with a Nifty 50 index fund SIP\n4. Increase SIP amount when your income grows`,
    quiz: [
      { q: 'What is a SIP?', options: ['One-time investment', 'Monthly fixed investment', 'Stock trading strategy', 'Bank FD'], correct: 1 },
      { q: 'Which fund type is generally lowest risk?', options: ['Equity fund', 'Debt fund', 'Small cap fund', 'Sector fund'], correct: 1 },
      { q: 'What is the minimum SIP amount in most mutual funds?', options: ['₹100', '₹500', '₹5,000', '₹10,000'], correct: 1 },
    ]
  },
  {
    id: 'insurance',
    title: 'Insurance Essentials',
    subtitle: 'Protection Before Investing',
    icon: '🛡️',
    difficulty: 'Intermediate',
    duration: '5 min',
    content: `Insurance is the foundation of financial planning. Get adequate coverage BEFORE investing.\n\n**Term Life Insurance:**\n- Pure protection — pays lump sum if you pass away\n- Cover: 10-15x annual income\n- ₹1 crore cover costs just ₹800-1,000/month at age 25\n- Buy early when premiums are lowest\n\n**Health Insurance:**\n- Cover: Minimum ₹10-15 lakhs (₹25L in metro cities)\n- Get a family floater plan\n- Don't rely only on employer insurance — it stops when you leave\n- Super top-up policies are cost-effective for extra coverage\n\n**What to AVOID:**\n- ULIPs (expensive, complicated)\n- Endowment plans (poor returns)\n- Investment-cum-insurance plans (bad at both)\n\n**Rule**: Buy term insurance + invest separately. Always.`,
    quiz: [
      { q: 'How much term life insurance cover should you ideally have?', options: ['1-2x income', '5x income', '10-15x income', '50x income'], correct: 2 },
      { q: 'Which should you avoid?', options: ['Term insurance', 'Health insurance', 'ULIPs', 'Super top-up'], correct: 2 },
      { q: 'Should you rely only on employer health insurance?', options: ['Yes, it is sufficient', 'No, get your own plan too', 'Only if in a metro city', 'Only after age 40'], correct: 1 },
    ]
  },
  {
    id: 'debt-traps',
    title: 'Avoiding Debt Traps',
    subtitle: 'Smart Borrowing, No Regrets',
    icon: '⚠️',
    difficulty: 'Advanced',
    duration: '5 min',
    content: `Debt isn't inherently bad — a home loan appreciates your wealth. But consumer debt can destroy finances.\n\n**Good debt vs Bad debt:**\n- ✅ Home loan (asset appreciation + tax benefits)\n- ✅ Education loan (career investment)\n- ❌ Credit card revolving debt (36-42% interest!)\n- ❌ Personal loans for vacations\n- ❌ Buy-now-pay-later for impulse purchases\n\n**Credit Card Rules:**\n1. ALWAYS pay the full bill. Never just the minimum due\n2. Minimum due = maximum trap (interest on entire bill)\n3. EMI conversions have hidden charges\n4. Never withdraw cash from credit cards\n\n**Debt Snowball Method:**\n1. List all debts, smallest to largest\n2. Pay minimums on all except the smallest\n3. Put maximum extra on the smallest debt\n4. Once paid, roll that payment to the next one\n\n**Rule**: If you can't buy it twice in cash, you can't afford it.`,
    quiz: [
      { q: 'What interest rate do credit cards typically charge?', options: ['12-15%', '18-24%', '36-42%', '5-10%'], correct: 2 },
      { q: 'Which is considered "good debt"?', options: ['Credit card debt', 'Personal loan for vacation', 'Home loan', 'BNPL for gadgets'], correct: 2 },
      { q: 'What should you always do with credit card bills?', options: ['Pay minimum due', 'Pay full amount', 'Convert to EMI', 'Ignore the first month'], correct: 1 },
    ]
  },
]

// ─── Risk Profile Questions ──────────────────────────────────────────────────
export const RISK_QUESTIONS = [
  {
    q: 'What is your age range?',
    options: [
      { text: '18-25 years', score: 4 },
      { text: '26-35 years', score: 3 },
      { text: '36-45 years', score: 2 },
      { text: '46+ years', score: 1 },
    ]
  },
  {
    q: 'What is your investment time horizon?',
    options: [
      { text: 'More than 10 years', score: 4 },
      { text: '5-10 years', score: 3 },
      { text: '2-5 years', score: 2 },
      { text: 'Less than 2 years', score: 1 },
    ]
  },
  {
    q: 'How would you react if your investment dropped 20% in a month?',
    options: [
      { text: 'Buy more — great opportunity!', score: 4 },
      { text: 'Hold and wait for recovery', score: 3 },
      { text: 'Sell some to reduce risk', score: 2 },
      { text: 'Sell everything immediately', score: 1 },
    ]
  },
  {
    q: 'What percentage of your savings are you willing to invest?',
    options: [
      { text: 'More than 70%', score: 4 },
      { text: '40-70%', score: 3 },
      { text: '20-40%', score: 2 },
      { text: 'Less than 20%', score: 1 },
    ]
  },
  {
    q: 'Do you have an emergency fund in place?',
    options: [
      { text: 'Yes, 6+ months of expenses', score: 4 },
      { text: 'Yes, 3-6 months', score: 3 },
      { text: 'Building one currently', score: 2 },
      { text: 'No, not yet', score: 1 },
    ]
  },
  {
    q: 'What is your primary financial goal?',
    options: [
      { text: 'Aggressive wealth creation', score: 4 },
      { text: 'Long-term growth with moderate risk', score: 3 },
      { text: 'Steady income with capital safety', score: 2 },
      { text: 'Capital preservation, no losses', score: 1 },
    ]
  },
  {
    q: 'What is your experience with investing?',
    options: [
      { text: 'Expert — I actively manage investments', score: 4 },
      { text: 'Moderate — I have some investments', score: 3 },
      { text: 'Beginner — I know the basics', score: 2 },
      { text: 'None — I am new to investing', score: 1 },
    ]
  },
]

export const RISK_PROFILES = {
  conservative: {
    name: 'Conservative',
    desc: 'You prioritize capital safety over returns. Focus on low-risk instruments.',
    color: '#3b82f6',
    allocation: [
      { name: 'Fixed Deposits', value: 40, color: '#3b82f6' },
      { name: 'Debt Mutual Funds', value: 30, color: '#06b6d4' },
      { name: 'Gold/SGBs', value: 15, color: '#f59e0b' },
      { name: 'Large Cap Equity', value: 10, color: '#00d4aa' },
      { name: 'PPF/EPF', value: 5, color: '#8b5cf6' },
    ]
  },
  moderate: {
    name: 'Moderate',
    desc: 'You seek a balance between growth and safety. A diversified portfolio suits you best.',
    color: '#f59e0b',
    allocation: [
      { name: 'Large Cap Equity', value: 30, color: '#00d4aa' },
      { name: 'Debt Mutual Funds', value: 25, color: '#3b82f6' },
      { name: 'Index Funds', value: 20, color: '#7c5cfc' },
      { name: 'Gold/SGBs', value: 10, color: '#f59e0b' },
      { name: 'Fixed Deposits', value: 15, color: '#06b6d4' },
    ]
  },
  aggressive: {
    name: 'Aggressive',
    desc: 'You\'re comfortable with risk and aim for maximum long-term returns.',
    color: '#00d4aa',
    allocation: [
      { name: 'Equity (Large + Mid Cap)', value: 40, color: '#00d4aa' },
      { name: 'Small Cap / Sectoral', value: 20, color: '#7c5cfc' },
      { name: 'Index Funds', value: 20, color: '#3b82f6' },
      { name: 'International Equity', value: 10, color: '#f59e0b' },
      { name: 'Debt / Gold', value: 10, color: '#6b7280' },
    ]
  },
}

export function getRiskProfile(totalScore) {
  if (totalScore <= 14) return 'conservative'
  if (totalScore <= 21) return 'moderate'
  return 'aggressive'
}

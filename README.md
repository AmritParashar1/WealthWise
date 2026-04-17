# 💰 WealthWise — Gamified Personal Finance Dashboard

> **Track budgets, crush savings goals, and master financial literacy — all while earning XP, leveling up, and unlocking achievements. Finance made fun.**

![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

---

## ✨ Features

### 📊 Dashboard
- Real-time **Net Worth** tracker
- Monthly income vs expenses overview
- **Savings rate** indicator
- Spending breakdown pie chart (by category)
- 6-month income vs expense trend chart
- Recent transactions list
- Budget overview with progress bars
- Savings goals widget
- Daily finance tip

### 💸 Budget & Transactions
- Set category-wise monthly budgets
- Add, categorize, and delete transactions
- Real-time budget utilization with color-coded alerts (green → orange → red)
- Month-over-month spending trend chart

### 🎯 Savings Goals
- Create goals with custom name, icon, color, target amount & deadline
- Contribute to goals and track progress visually
- Milestone unlocks at 25% and 50% progress

### 🧠 AI Spending Insights *(Rule-based Intelligence)*
- **Financial Health Score** (0–100) based on savings rate, budget adherence, goal progress & streak
- **10 insight types**: spending pace, MoM category spikes, budget breaches, savings rate, 3-month trend, goal urgency, subscription audit, no-spend days, and more
- Interactive **radar chart** (category MoM comparison) and **area chart** (6-month cash flow)
- Filterable insight cards by type (warnings, positive, tips, etc.)

### 📚 Financial Literacy
- Bite-sized **lessons** on budgeting, investing, credit, and more
- **Quizzes** with instant feedback and XP rewards
- Daily rotating finance tips

### 📈 Investment Guidance
- **Risk profile quiz** → personalized portfolio suggestions (conservative / moderate / aggressive)
- **SIP Calculator** with compound growth projections
- Investment tips and best practices

### 🏆 Gamification Engine
- **XP system** — earn points for adding transactions, completing goals, quiz scores, etc.
- **Levels & tiers** — level up with a celebration modal
- **Daily streak** tracking with longest streak record
- **20+ achievements** to unlock (first transaction, perfect quiz, streak milestones, etc.)
- Animated XP bar in the sidebar

### 🌗 Dark / Light Theme
- Instant toggle via the ☀️ / 🌙 button in the top bar
- Smooth 400ms color transition across all UI elements
- Preference persisted to `localStorage`

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Build Tool | Vite 8 |
| Routing | React Router v7 |
| Charts | Recharts |
| Icons | Lucide React |
| Styling | Vanilla CSS (custom design system) |
| State | React Context API |
| Auth / Data | Local state + demo data (no backend required) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/AmritParashar1/WealthWise.git
cd WealthWise

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── budget/          # Transaction list, category cards, add modal
│   ├── common/          # AnimatedCounter, shared components
│   ├── dashboard/       # Net worth, charts, streak widget, insights panel
│   ├── gamification/    # XP bar, level badge, level-up modal, achievements
│   ├── goals/           # Goal card, create goal modal
│   ├── invest/          # Risk quiz, portfolio suggestion, SIP calculator
│   ├── layout/          # Sidebar, TopBar
│   └── learn/           # Lesson card, quiz card, tip of the day
├── context/
│   ├── AuthContext.jsx  # User auth & profile state
│   ├── FinanceContext.jsx # Transactions, budgets, goals, XP logic
│   └── ThemeContext.jsx # Dark/light theme with localStorage
├── data/
│   └── demoData.js      # Rich demo dataset (3 months of transactions)
├── hooks/
│   └── useFinanceStats.js # Derived stats (income, expenses, trends, etc.)
├── lib/
│   ├── financeUtils.js  # Currency formatting, date helpers, categories
│   ├── gamification.js  # XP tables, level calculation, achievements, tips
│   └── insights.js      # AI insights engine + financial health score
└── pages/
    ├── AchievementsPage.jsx
    ├── AuthPage.jsx
    ├── BudgetPage.jsx
    ├── DashboardPage.jsx
    ├── GoalsPage.jsx
    ├── InsightsPage.jsx
    ├── InvestPage.jsx
    ├── LandingPage.jsx
    └── LearnPage.jsx
```

---

## 🎮 Demo Mode

Click **"Try Demo"** on the landing page or auth screen to load a pre-populated dataset with:
- 3 months of realistic transactions (salary, food, transport, shopping, etc.)
- Pre-set budgets and savings goals
- XP, level, and streak already in progress
- Completed achievements to explore

No sign-up required.

---

## 📸 Screenshots

| Dashboard | AI Insights | Goals |
|---|---|---|
| Budget overview, charts, streak | Health score, MoM radar, insight cards | Goal cards with progress |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to open a PR.

---

## 📄 License

MIT © [Amrit Parashar](https://github.com/AmritParashar1)

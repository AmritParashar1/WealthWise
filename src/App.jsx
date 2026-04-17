import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { useFinance } from './context/FinanceContext'
import Sidebar from './components/layout/Sidebar'
import LevelUpModal from './components/gamification/LevelUpModal'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import BudgetPage from './pages/BudgetPage'
import GoalsPage from './pages/GoalsPage'
import LearnPage from './pages/LearnPage'
import InvestPage from './pages/InvestPage'
import AchievementsPage from './pages/AchievementsPage'
import InsightsPage from './pages/InsightsPage'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/auth" replace />
}

function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-content">
        {children}
      </div>
    </div>
  )
}

function AppRoutes() {
  const { user } = useAuth()
  const { levelUpInfo, dismissLevelUp } = useFinance()

  return (
    <>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
        <Route path="/auth" element={user ? <Navigate to="/dashboard" replace /> : <AuthPage />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <AppLayout><DashboardPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/budget" element={
          <ProtectedRoute>
            <AppLayout><BudgetPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/goals" element={
          <ProtectedRoute>
            <AppLayout><GoalsPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/learn" element={
          <ProtectedRoute>
            <AppLayout><LearnPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/invest" element={
          <ProtectedRoute>
            <AppLayout><InvestPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/achievements" element={
          <ProtectedRoute>
            <AppLayout><AchievementsPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/insights" element={
          <ProtectedRoute>
            <AppLayout><InsightsPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Level Up Celebration */}
      {levelUpInfo && (
        <LevelUpModal
          isOpen={true}
          onClose={dismissLevelUp}
          newLevel={levelUpInfo.newLevel}
        />
      )}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

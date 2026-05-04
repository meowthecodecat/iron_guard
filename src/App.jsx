import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import { WorkoutProvider } from './context/WorkoutContext.jsx'
import { RPGProvider } from './context/RPGContext.jsx'
import GameShell from './components/GameShell.jsx'
import Home from './pages/Home.jsx'
import Profile from './pages/Profile.jsx'
import AchievementsScreen from './components/AchievementsScreen.jsx'
import BossScreen from './components/BossScreen.jsx'
import LoginScreen from './components/LoginScreen.jsx'

function LoadingScreen() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-[var(--bg-base)] px-4">
      <div
        className="pixel-card border px-5 py-4 text-center"
        style={{ borderColor: 'var(--border)', boxShadow: '4px 4px 0 var(--accent-red)' }}
      >
        <div className="font-pixel text-[12px] text-[var(--text-primary)]">CHARGEMENT...</div>
      </div>
    </div>
  )
}

function AuthenticatedRoutes() {
  const { user, authLoading } = useAuth()

  if (authLoading) return <LoadingScreen />
  if (!user) return <LoginScreen />

  return (
    <Routes>
      <Route element={<GameShell />}>
        <Route index element={<Home />} />
        <Route path="profile" element={<Profile />} />
        <Route path="achievements" element={<AchievementsScreen />} />
        <Route path="boss" element={<BossScreen />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function RpgKeyed() {
  const { user } = useAuth()
  return (
    <RPGProvider key={user?.id ?? 'guest'}>
      <AuthenticatedRoutes />
    </RPGProvider>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <WorkoutProvider>
        <RpgKeyed />
      </WorkoutProvider>
    </AuthProvider>
  )
}

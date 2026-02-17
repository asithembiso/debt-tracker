import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import DebtsPage from './pages/DebtsPage'
import StrategyAnalyzer from './pages/StrategyAnalyzer'
import Profile from './pages/Profile'

// Protected route wrapper
function ProtectedRoute({ children }) {
  const { user, isGuest } = useAuth()
  
  if (!user && !isGuest) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route path="/app" element={<Layout />}>
        <Route index element={<Navigate to="/app/dashboard" replace />} />
        <Route 
          path="dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="debts" 
          element={
            <ProtectedRoute>
              <DebtsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="analyzer" 
          element={
            <ProtectedRoute>
              <StrategyAnalyzer />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="profile" 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />
      </Route>
    </Routes>
  )
}

export default App

import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { DollarSign, LayoutDashboard, CreditCard, LineChart, User, LogOut, AlertCircle } from 'lucide-react'

export default function Layout() {
  const { user, isGuest, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navItems = [
    { to: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/app/debts', icon: CreditCard, label: 'Debts' },
    { to: '/app/analyzer', icon: LineChart, label: 'Strategy Analyzer' },
  ]

  if (!isGuest) {
    navItems.push({ to: '/app/profile', icon: User, label: 'Profile' })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-6 h-6 text-primary-600" />
              <span className="text-xl font-bold text-gray-900">Debt Tracker</span>
            </div>

            <div className="flex items-center space-x-4">
              {isGuest ? (
                <span className="text-sm text-gray-600">Guest Mode</span>
              ) : (
                <span className="text-sm text-gray-600">Hi, {user?.name}</span>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Guest Mode Banner */}
      {isGuest && (
        <div className="bg-yellow-50 border-b border-yellow-200">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-yellow-800">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">
                  You're using Guest Mode. Your data is stored locally. 
                  <NavLink to="/register" className="font-medium underline ml-1">
                    Create an account
                  </NavLink>
                  {' '}to save across devices.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isGuest, setIsGuest] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for saved token and validate
    const checkAuth = async () => {
      const token = localStorage.getItem('token')
      const guestMode = localStorage.getItem('guestMode')
      
      if (guestMode === 'true') {
        setIsGuest(true)
        setLoading(false)
        return
      }
      
      if (token) {
        try {
          const response = await authAPI.getMe()
          setUser(response.data)
        } catch (error) {
          localStorage.removeItem('token')
        }
      }
      setLoading(false)
    }

    checkAuth()
  }, [])

  const login = async (email, password) => {
    const response = await authAPI.login({ email, password })
    const { token, ...userData } = response.data
    localStorage.setItem('token', token)
    localStorage.removeItem('guestMode')
    setUser(userData)
    setIsGuest(false)
    return response.data
  }

  const register = async (name, email, password) => {
    const response = await authAPI.register({ name, email, password })
    const { token, ...userData } = response.data
    localStorage.setItem('token', token)
    localStorage.removeItem('guestMode')
    setUser(userData)
    setIsGuest(false)
    return response.data
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('guestMode')
    setUser(null)
    setIsGuest(false)
  }

  const continueAsGuest = () => {
    localStorage.setItem('guestMode', 'true')
    setIsGuest(true)
    setUser(null)
  }

  const value = {
    user,
    isGuest,
    loading,
    login,
    register,
    logout,
    continueAsGuest
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

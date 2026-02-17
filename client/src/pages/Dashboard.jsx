import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { debtsAPI } from '../services/api'
import { localStorageDebts } from '../utils/localStorage'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingDown, CreditCard, DollarSign, Percent } from 'lucide-react'

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4']

export default function Dashboard() {
  const { isGuest } = useAuth()
  const [debts, setDebts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDebts()
  }, [isGuest])

  const fetchDebts = async () => {
    try {
      setLoading(false)
      if (isGuest) {
        const localDebts = localStorageDebts.getAll()
        setDebts(localDebts)
      } else {
        const response = await debtsAPI.getAll()
        setDebts(response.data)
      }
    } catch (err) {
      console.error('Failed to load debts', err)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  // Calculate statistics
  const totalDebt = debts.reduce((sum, debt) => sum + debt.currentBalance, 0)
  const totalMinPayment = debts.reduce((sum, debt) => sum + debt.minimumPayment, 0)
  const weightedAvgInterest = debts.length > 0
    ? debts.reduce((sum, debt) => sum + (debt.interestRate * debt.currentBalance), 0) / totalDebt
    : 0

  // Data for category pie chart
  const categoryData = debts.reduce((acc, debt) => {
    const category = debt.category.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
    const existing = acc.find(item => item.name === category)
    if (existing) {
      existing.value += debt.currentBalance
    } else {
      acc.push({ name: category, value: debt.currentBalance })
    }
    return acc
  }, [])

  // Data for interest rate bar chart
  const interestData = debts
    .sort((a, b) => b.interestRate - a.interestRate)
    .map(debt => ({
      name: debt.name.length > 15 ? debt.name.substring(0, 15) + '...' : debt.name,
      rate: debt.interestRate,
      balance: debt.currentBalance
    }))

  // Highest interest debt
  const highestInterestDebt = debts.length > 0
    ? debts.reduce((max, debt) => debt.interestRate > max.interestRate ? debt : max, debts[0])
    : null

  // Smallest balance debt
  const smallestDebt = debts.length > 0
    ? debts.reduce((min, debt) => debt.currentBalance < min.currentBalance ? debt : min, debts[0])
    : null

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-600">Loading dashboard...</div>
      </div>
    )
  }

  if (debts.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold mb-4">Welcome to Debt Tracker!</h1>
        <p className="text-gray-600 mb-8">Start by adding your debts to see your personalized dashboard</p>
        <Link to="/app/debts" className="btn btn-primary">
          Add Your First Debt
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-red-500 to-red-600 text-white">
          <div className="flex items-center justify-between mb-2">
            <TrendingDown className="w-8 h-8 text-red-100" />
          </div>
          <p className="text-red-100 text-sm mb-1">Total Debt</p>
          <p className="text-3xl font-bold">{formatCurrency(totalDebt)}</p>
        </div>

        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 text-blue-100" />
          </div>
          <p className="text-blue-100 text-sm mb-1">Monthly Payment</p>
          <p className="text-3xl font-bold">{formatCurrency(totalMinPayment)}</p>
        </div>

        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between mb-2">
            <Percent className="w-8 h-8 text-purple-100" />
          </div>
          <p className="text-purple-100 text-sm mb-1">Avg Interest Rate</p>
          <p className="text-3xl font-bold">{weightedAvgInterest.toFixed(2)}%</p>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between mb-2">
            <CreditCard className="w-8 h-8 text-green-100" />
          </div>
          <p className="text-green-100 text-sm mb-1">Number of Debts</p>
          <p className="text-3xl font-bold">{debts.length}</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Pie Chart - Debt by Category */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Debt by Category</h2>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-12">No data available</p>
          )}
        </div>

        {/* Bar Chart - Interest Rates */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Interest Rates by Debt</h2>
          {interestData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={interestData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis label={{ value: 'APR %', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Bar dataKey="rate" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-12">No data available</p>
          )}
        </div>
      </div>

      {/* Strategy Recommendations */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200">
          <h3 className="text-lg font-semibold mb-3 text-orange-900">Snowball Method</h3>
          <p className="text-sm text-orange-800 mb-4">
            Focus on paying off your smallest debt first for psychological wins
          </p>
          {smallestDebt && (
            <div className="bg-white rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-600 mb-1">Target Debt:</p>
              <p className="font-semibold">{smallestDebt.name}</p>
              <p className="text-2xl font-bold text-orange-600 mt-2">
                {formatCurrency(smallestDebt.currentBalance)}
              </p>
            </div>
          )}
          <Link to="/app/analyzer" className="btn btn-primary w-full">
            Analyze Snowball Strategy
          </Link>
        </div>

        <div className="card bg-gradient-to-br from-indigo-50 to-indigo-100 border border-indigo-200">
          <h3 className="text-lg font-semibold mb-3 text-indigo-900">Avalanche Method</h3>
          <p className="text-sm text-indigo-800 mb-4">
            Focus on paying off your highest interest debt first to save money
          </p>
          {highestInterestDebt && (
            <div className="bg-white rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-600 mb-1">Target Debt:</p>
              <p className="font-semibold">{highestInterestDebt.name}</p>
              <p className="text-2xl font-bold text-indigo-600 mt-2">
                {highestInterestDebt.interestRate}% APR
              </p>
            </div>
          )}
          <Link to="/app/analyzer" className="btn btn-primary w-full">
            Analyze Avalanche Strategy
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Link to="/app/debts" className="btn btn-secondary">
            Manage Debts
          </Link>
          <Link to="/app/analyzer" className="btn btn-secondary">
            Strategy Analyzer
          </Link>
          <button className="btn btn-secondary" disabled>
            Export Report (Coming Soon)
          </button>
        </div>
      </div>
    </div>
  )
}

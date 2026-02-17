import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { debtsAPI } from '../services/api'
import { localStorageDebts } from '../utils/localStorage'
import { compareStrategies } from '../utils/debtCalculator'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingDown, Calendar, DollarSign, Clock } from 'lucide-react'
import ExportButtons from '../components/ExportButtons'

export default function StrategyAnalyzer() {
  const { isGuest } = useAuth()
  const [debts, setDebts] = useState([])
  const [extraPayment, setExtraPayment] = useState(0)
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [calculating, setCalculating] = useState(false)

  useEffect(() => {
    fetchDebts()
  }, [isGuest])

  useEffect(() => {
    if (debts.length > 0) {
      calculateStrategies()
    }
  }, [debts, extraPayment])

  const fetchDebts = async () => {
    try {
      setLoading(true)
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

  const calculateStrategies = async () => {
    if (debts.length === 0) return

    setCalculating(true)
    try {
      if (isGuest) {
        // Use client-side calculator
        const debtData = debts.map(d => ({
          name: d.name,
          currentBalance: d.currentBalance,
          interestRate: d.interestRate,
          minimumPayment: d.minimumPayment
        }))
        const result = compareStrategies(debtData, extraPayment)
        setAnalysis(result)
      } else {
        // Use server-side calculator
        const response = await debtsAPI.calculate({
          method: 'compare',
          extraPayment
        })
        setAnalysis(response.data)
      }
    } catch (err) {
      console.error('Failed to calculate', err)
    } finally {
      setCalculating(false)
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-600">Loading analyzer...</div>
      </div>
    )
  }

  if (debts.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold mb-4">Strategy Analyzer</h1>
        <p className="text-gray-600 mb-8">Add debts first to analyze payoff strategies</p>
        <a href="/app/debts" className="btn btn-primary">
          Add Debts
        </a>
      </div>
    )
  }

  // Prepare chart data (sample every 6 months for readability)
  const timelineChartData = analysis?.snowball.timeline
    .filter((_, index) => index % 6 === 0 || index === analysis.snowball.timeline.length - 1)
    .map(month => ({
      month: month.month,
      snowball: month.totalBalance,
      avalanche: analysis.avalanche.timeline[month.month - 1]?.totalBalance || 0
    })) || []

  const interestChartData = [
    {
      method: 'Snowball',
      interest: analysis?.snowball.totalInterestPaid || 0
    },
    {
      method: 'Avalanche',
      interest: analysis?.avalanche.totalInterestPaid || 0
    }
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Strategy Analyzer</h1>
        {!isGuest && debts.length > 0 && <ExportButtons extraPayment={extraPayment} />}
      </div>

      {/* Extra Payment Slider */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold mb-4">Extra Monthly Payment</h2>
        <div className="flex items-center space-x-4">
          <input
            type="range"
            min="0"
            max="2000"
            step="50"
            value={extraPayment}
            onChange={(e) => setExtraPayment(Number(e.target.value))}
            className="flex-1"
          />
          <div className="w-32">
            <input
              type="number"
              value={extraPayment}
              onChange={(e) => setExtraPayment(Number(e.target.value))}
              min="0"
              step="50"
              className="input text-center"
            />
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Add {formatCurrency(extraPayment)} extra per month to accelerate debt payoff
        </p>
      </div>

      {calculating && (
        <div className="text-center py-4 text-gray-600">
          Calculating strategies...
        </div>
      )}

      {analysis && (
        <>
          {/* Comparison Summary */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Snowball Method */}
            <div className="card bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200">
              <h2 className="text-2xl font-bold text-orange-900 mb-4">Snowball Method</h2>
              <p className="text-sm text-orange-800 mb-6">
                Pay smallest debts first for psychological momentum
              </p>
              
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">Debt Free Date</span>
                  </div>
                  <p className="text-xl font-bold text-orange-600">
                    {formatDate(analysis.snowball.debtFreeDate)}
                  </p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Time to Payoff</span>
                  </div>
                  <p className="text-xl font-bold text-orange-600">
                    {analysis.snowball.totalMonths} months
                  </p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm">Total Interest Paid</span>
                  </div>
                  <p className="text-xl font-bold text-orange-600">
                    {formatCurrency(analysis.snowball.totalInterestPaid)}
                  </p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-2">Payoff Order:</p>
                  <ol className="list-decimal list-inside space-y-1">
                    {analysis.snowball.payoffOrder.map((name, index) => (
                      <li key={index} className="text-sm">{name}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* Avalanche Method */}
            <div className="card bg-gradient-to-br from-indigo-50 to-indigo-100 border-2 border-indigo-200">
              <h2 className="text-2xl font-bold text-indigo-900 mb-4">Avalanche Method</h2>
              <p className="text-sm text-indigo-800 mb-6">
                Pay highest interest first to save the most money
              </p>
              
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">Debt Free Date</span>
                  </div>
                  <p className="text-xl font-bold text-indigo-600">
                    {formatDate(analysis.avalanche.debtFreeDate)}
                  </p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Time to Payoff</span>
                  </div>
                  <p className="text-xl font-bold text-indigo-600">
                    {analysis.avalanche.totalMonths} months
                  </p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm">Total Interest Paid</span>
                  </div>
                  <p className="text-xl font-bold text-indigo-600">
                    {formatCurrency(analysis.avalanche.totalInterestPaid)}
                  </p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-2">Payoff Order:</p>
                  <ol className="list-decimal list-inside space-y-1">
                    {analysis.avalanche.payoffOrder.map((name, index) => (
                      <li key={index} className="text-sm">{name}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Winner Card */}
          {analysis.comparison.interestSavings !== 0 && (
            <div className={`card mb-8 ${
              analysis.comparison.recommendation === 'avalanche' 
                ? 'bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300'
                : 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-yellow-300'
            }`}>
              <div className="flex items-center space-x-3 mb-4">
                <TrendingDown className="w-8 h-8 text-green-600" />
                <h2 className="text-2xl font-bold">
                  {analysis.comparison.recommendation === 'avalanche' ? 'Avalanche' : 'Snowball'} Saves You More!
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-700 font-medium">Interest Savings:</p>
                  <p className="text-3xl font-bold text-green-600">
                    {formatCurrency(Math.abs(analysis.comparison.interestSavings))}
                  </p>
                </div>
                <div>
                  <p className="text-gray-700 font-medium">Time Savings:</p>
                  <p className="text-3xl font-bold text-green-600">
                    {Math.abs(analysis.comparison.timeSavings)} months
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Debt Over Time */}
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Debt Balance Over Time</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={timelineChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="month" 
                    label={{ value: 'Month', position: 'insideBottom', offset: -5 }}
                  />
                  <YAxis 
                    label={{ value: 'Balance ($)', angle: -90, position: 'insideLeft' }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="snowball" 
                    stroke="#f97316" 
                    strokeWidth={2}
                    name="Snowball"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="avalanche" 
                    stroke="#6366f1" 
                    strokeWidth={2}
                    name="Avalanche"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Interest Comparison */}
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Total Interest Paid</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={interestChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="method" />
                  <YAxis 
                    label={{ value: 'Interest ($)', angle: -90, position: 'insideLeft' }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Bar dataKey="interest" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

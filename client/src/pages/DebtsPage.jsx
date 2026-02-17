import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { debtsAPI } from '../services/api'
import { localStorageDebts } from '../utils/localStorage'
import DebtCard from '../components/DebtCard'
import DebtForm from '../components/DebtForm'
import ExportButtons from '../components/ExportButtons'

export default function DebtsPage() {
  const { isGuest } = useAuth()
  const [debts, setDebts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingDebt, setEditingDebt] = useState(null)

  useEffect(() => {
    fetchDebts()
  }, [isGuest])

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
      setError('Failed to load debts')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddDebt = () => {
    setEditingDebt(null)
    setShowForm(true)
  }

  const handleEditDebt = (debt) => {
    setEditingDebt(debt)
    setShowForm(true)
  }

  const handleDeleteDebt = async (debt) => {
    if (!confirm(`Are you sure you want to delete "${debt.name}"?`)) {
      return
    }

    try {
      if (isGuest) {
        localStorageDebts.delete(debt._id)
      } else {
        await debtsAPI.delete(debt._id)
      }
      fetchDebts()
    } catch (err) {
      setError('Failed to delete debt')
      console.error(err)
    }
  }

  const handleSubmit = async (debtData) => {
    try {
      if (editingDebt) {
        if (isGuest) {
          localStorageDebts.update(editingDebt._id, debtData)
        } else {
          await debtsAPI.update(editingDebt._id, debtData)
        }
      } else {
        if (isGuest) {
          localStorageDebts.create(debtData)
        } else {
          await debtsAPI.create(debtData)
        }
      }
      setShowForm(false)
      setEditingDebt(null)
      fetchDebts()
    } catch (err) {
      setError('Failed to save debt')
      console.error(err)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingDebt(null)
  }

  const totalDebt = debts.reduce((sum, debt) => sum + debt.currentBalance, 0)
  const totalMinPayment = debts.reduce((sum, debt) => sum + debt.minimumPayment, 0)

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-600">Loading debts...</div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Debts</h1>
          <p className="text-gray-600">Manage all your debt accounts</p>
        </div>
        <div className="flex space-x-3">
          {!isGuest && debts.length > 0 && <ExportButtons />}
          <button
            onClick={handleAddDebt}
            className="btn btn-primary flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Debt</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      {debts.length > 0 && (
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-red-500 to-red-600 text-white">
            <p className="text-red-100 text-sm mb-1">Total Debt</p>
            <p className="text-3xl font-bold">{formatCurrency(totalDebt)}</p>
          </div>
          <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <p className="text-blue-100 text-sm mb-1">Monthly Minimum</p>
            <p className="text-3xl font-bold">{formatCurrency(totalMinPayment)}</p>
          </div>
          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <p className="text-green-100 text-sm mb-1">Number of Debts</p>
            <p className="text-3xl font-bold">{debts.length}</p>
          </div>
        </div>
      )}

      {/* Debts Grid */}
      {debts.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 mb-4">No debts added yet</p>
          <button
            onClick={handleAddDebt}
            className="btn btn-primary inline-flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Your First Debt</span>
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {debts.map(debt => (
            <DebtCard
              key={debt._id}
              debt={debt}
              onEdit={handleEditDebt}
              onDelete={handleDeleteDebt}
            />
          ))}
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <DebtForm
          debt={editingDebt}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}
    </div>
  )
}

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

const CATEGORIES = [
  { value: 'credit_card', label: 'Credit Card' },
  { value: 'student_loan', label: 'Student Loan' },
  { value: 'personal_loan', label: 'Personal Loan' },
  { value: 'auto_loan', label: 'Auto Loan' },
  { value: 'mortgage', label: 'Mortgage' },
  { value: 'medical', label: 'Medical' },
  { value: 'other', label: 'Other' }
]

export default function DebtForm({ debt, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    principal: '',
    currentBalance: '',
    interestRate: '',
    minimumPayment: '',
    dueDate: '',
    category: 'other',
    notes: ''
  })

  useEffect(() => {
    if (debt) {
      setFormData({
        name: debt.name || '',
        principal: debt.principal || '',
        currentBalance: debt.currentBalance || '',
        interestRate: debt.interestRate || '',
        minimumPayment: debt.minimumPayment || '',
        dueDate: debt.dueDate ? debt.dueDate.split('T')[0] : '',
        category: debt.category || 'other',
        notes: debt.notes || ''
      })
    }
  }, [debt])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const submitData = {
      ...formData,
      principal: parseFloat(formData.principal),
      currentBalance: parseFloat(formData.currentBalance),
      interestRate: parseFloat(formData.interestRate),
      minimumPayment: parseFloat(formData.minimumPayment),
      dueDate: formData.dueDate || null
    }
    onSubmit(submitData)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold">
            {debt ? 'Edit Debt' : 'Add New Debt'}
          </h2>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Debt Name *</label>
              <input
                type="text"
                name="name"
                className="input"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="e.g., Chase Credit Card"
              />
            </div>

            <div>
              <label className="label">Category</label>
              <select
                name="category"
                className="input"
                value={formData.category}
                onChange={handleChange}
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">Original Amount *</label>
              <input
                type="number"
                name="principal"
                className="input"
                value={formData.principal}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                placeholder="5000.00"
              />
            </div>

            <div>
              <label className="label">Current Balance *</label>
              <input
                type="number"
                name="currentBalance"
                className="input"
                value={formData.currentBalance}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                placeholder="4500.00"
              />
            </div>

            <div>
              <label className="label">Interest Rate (% APR) *</label>
              <input
                type="number"
                name="interestRate"
                className="input"
                value={formData.interestRate}
                onChange={handleChange}
                required
                min="0"
                max="100"
                step="0.01"
                placeholder="18.99"
              />
            </div>

            <div>
              <label className="label">Minimum Monthly Payment *</label>
              <input
                type="number"
                name="minimumPayment"
                className="input"
                value={formData.minimumPayment}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                placeholder="150.00"
              />
            </div>

            <div>
              <label className="label">Due Date (Optional)</label>
              <input
                type="date"
                name="dueDate"
                className="input"
                value={formData.dueDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="label">Notes (Optional)</label>
            <textarea
              name="notes"
              className="input"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              maxLength="500"
              placeholder="Any additional information..."
            ></textarea>
            <p className="text-xs text-gray-500 mt-1">
              {formData.notes.length}/500 characters
            </p>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              {debt ? 'Update Debt' : 'Add Debt'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

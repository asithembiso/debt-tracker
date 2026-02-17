import { Edit2, Trash2, Calendar } from 'lucide-react'

const CATEGORY_COLORS = {
  credit_card: 'bg-red-100 text-red-800',
  student_loan: 'bg-blue-100 text-blue-800',
  personal_loan: 'bg-purple-100 text-purple-800',
  auto_loan: 'bg-green-100 text-green-800',
  mortgage: 'bg-yellow-100 text-yellow-800',
  medical: 'bg-pink-100 text-pink-800',
  other: 'bg-gray-100 text-gray-800'
}

export default function DebtCard({ debt, onEdit, onDelete }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatCategory = (category) => {
    return category.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ')
  }

  const progressPercentage = ((debt.principal - debt.currentBalance) / debt.principal) * 100

  return (
    <div className="card hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2">{debt.name}</h3>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${CATEGORY_COLORS[debt.category]}`}>
            {formatCategory(debt.category)}
          </span>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(debt)}
            className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition"
            title="Edit"
          >
            <Edit2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(debt)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Delete"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-600">Current Balance:</span>
          <span className="font-bold text-lg">{formatCurrency(debt.currentBalance)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Original Amount:</span>
          <span>{formatCurrency(debt.principal)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Interest Rate:</span>
          <span className="font-medium text-red-600">{debt.interestRate}% APR</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Minimum Payment:</span>
          <span className="font-medium">{formatCurrency(debt.minimumPayment)}/mo</span>
        </div>

        {debt.dueDate && (
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>Due: {new Date(debt.dueDate).toLocaleDateString()}</span>
          </div>
        )}

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>Progress</span>
            <span>{progressPercentage.toFixed(1)}% paid</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            ></div>
          </div>
        </div>

        {debt.notes && (
          <div className="pt-2 border-t">
            <p className="text-sm text-gray-600 italic">{debt.notes}</p>
          </div>
        )}
      </div>
    </div>
  )
}

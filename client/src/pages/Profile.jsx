import { useAuth } from '../context/AuthContext'
import { User, Mail, Calendar } from 'lucide-react'

export default function Profile() {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Profile is only available for registered users</p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Profile</h1>

      <div className="max-w-2xl">
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-6">Account Information</h2>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
              <User className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">Name</p>
                <p className="font-medium">{user.name}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
              <Mail className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
              <Calendar className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">Member Since</p>
                <p className="font-medium">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-blue-50 border border-blue-200">
          <h3 className="text-lg font-semibold mb-3 text-blue-900">Account Features</h3>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-center space-x-2">
              <span className="text-green-600">✓</span>
              <span>Sync debts across all devices</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-600">✓</span>
              <span>Secure cloud storage</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-600">✓</span>
              <span>Export to CSV and Excel</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-600">✓</span>
              <span>Advanced debt analysis</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

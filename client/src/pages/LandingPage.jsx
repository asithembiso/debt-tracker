import { Link } from 'react-router-dom'
import { DollarSign, TrendingDown, BarChart3, Download, CheckCircle } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 to-primary-700">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="flex items-center space-x-2 text-white">
            <DollarSign className="w-8 h-8" />
            <span className="text-2xl font-bold">Debt Tracker</span>
          </div>
          <div className="space-x-4">
            <Link to="/login" className="text-white hover:text-primary-100 transition">
              Login
            </Link>
            <Link to="/register" className="bg-white text-primary-600 px-6 py-2 rounded-lg font-medium hover:bg-primary-50 transition">
              Sign Up
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Take Control of Your Debt
        </h1>
        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Analyze your debt, visualize payoff strategies, and become debt-free faster with smart planning
        </p>
        <div className="flex justify-center space-x-4">
          <Link to="/register" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-medium text-lg hover:bg-primary-50 transition">
            Get Started Free
          </Link>
          <Link to="/login" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-medium text-lg hover:bg-primary-700 transition border-2 border-white">
            Try as Guest
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Powerful Features to Help You Succeed</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingDown className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Debt Strategies</h3>
              <p className="text-gray-600">
                Compare Snowball and Avalanche methods to find the best payoff strategy
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Visual Analytics</h3>
              <p className="text-gray-600">
                Interactive charts showing your progress and debt-free timeline
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Export Reports</h3>
              <p className="text-gray-600">
                Download detailed analysis as CSV or Excel files
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No Login Required</h3>
              <p className="text-gray-600">
                Use as guest with local storage or create account to sync
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-primary-600 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Add Your Debts</h3>
                <p className="text-gray-600">
                  Enter each debt with its balance, interest rate, and minimum payment
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary-600 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Analyze Strategies</h3>
                <p className="text-gray-600">
                  See side-by-side comparison of Snowball vs Avalanche methods
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary-600 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
                <p className="text-gray-600">
                  Watch your debt decrease with visual charts and timelines
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary-600 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Become Debt Free</h3>
                <p className="text-gray-600">
                  Follow your plan and celebrate as you pay off each debt
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Become Debt Free?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Start tracking your debts today - it's free!
          </p>
          <Link to="/register" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-medium text-lg hover:bg-primary-50 transition inline-block">
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-800 text-primary-200 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2026 Debt Tracker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

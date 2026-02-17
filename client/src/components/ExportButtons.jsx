import { useState } from 'react'
import { Download, FileSpreadsheet, FileText } from 'lucide-react'
import { exportAPI } from '../services/api'

export default function ExportButtons({ extraPayment = 0 }) {
  const [loading, setLoading] = useState(false)

  const handleExportCSV = async () => {
    try {
      setLoading(true)
      const response = await exportAPI.debtsCSV()
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `debts-${Date.now()}.csv`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Export CSV error:', error)
      alert('Failed to export CSV. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleExportExcel = async () => {
    try {
      setLoading(true)
      const response = await exportAPI.strategyExcel({ extraPayment })
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `debt-analysis-${Date.now()}.xlsx`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Export Excel error:', error)
      alert('Failed to export Excel. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex space-x-3">
      <button
        onClick={handleExportCSV}
        disabled={loading}
        className="btn btn-secondary flex items-center space-x-2"
        title="Export debt list as CSV"
      >
        <FileText className="w-5 h-5" />
        <span>{loading ? 'Exporting...' : 'Export CSV'}</span>
      </button>

      <button
        onClick={handleExportExcel}
        disabled={loading}
        className="btn btn-success flex items-center space-x-2"
        title="Export full analysis as Excel"
      >
        <FileSpreadsheet className="w-5 h-5" />
        <span>{loading ? 'Exporting...' : 'Export Excel'}</span>
      </button>
    </div>
  )
}

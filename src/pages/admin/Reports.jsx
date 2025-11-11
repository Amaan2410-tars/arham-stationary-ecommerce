import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { Download } from 'lucide-react'
import { exportToCSV } from '../../utils/csvUtils'
import toast from 'react-hot-toast'

const Reports = () => {
  const [reports, setReports] = useState({
    daily: [],
    monthly: []
  })
  const [loading, setLoading] = useState(true)
  const [dateRange, setDateRange] = useState({
    start: new Date().toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    fetchReports()
  }, [dateRange])

  const fetchReports = async () => {
    try {
      const { data: orders, error } = await supabase
        .from('orders')
        .select('*')
        .gte('created_at', dateRange.start)
        .lte('created_at', dateRange.end + 'T23:59:59')
        .order('created_at', { ascending: false })

      if (error) throw error

      // Group by date
      const dailyMap = {}
      orders.forEach(order => {
        const date = new Date(order.created_at).toISOString().split('T')[0]
        if (!dailyMap[date]) {
          dailyMap[date] = {
            date,
            orders: 0,
            sales: 0
          }
        }
        dailyMap[date].orders += 1
        dailyMap[date].sales += parseFloat(order.total || 0)
      })

      const daily = Object.values(dailyMap).sort((a, b) => new Date(b.date) - new Date(a.date))

      // Group by month
      const monthlyMap = {}
      orders.forEach(order => {
        const date = new Date(order.created_at)
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        if (!monthlyMap[monthKey]) {
          monthlyMap[monthKey] = {
            month: monthKey,
            orders: 0,
            sales: 0
          }
        }
        monthlyMap[monthKey].orders += 1
        monthlyMap[monthKey].sales += parseFloat(order.total || 0)
      })

      const monthly = Object.values(monthlyMap).sort((a, b) => b.month.localeCompare(a.month))

      setReports({ daily, monthly })
    } catch (error) {
      console.error('Error fetching reports:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleExport = (type) => {
    const data = type === 'daily' ? reports.daily : reports.monthly
    const csvData = data.map(item => ({
      Date: item.date || item.month,
      Orders: item.orders,
      Sales: item.sales.toFixed(2)
    }))
    exportToCSV(csvData, `${type}-sales-report.csv`)
    toast.success('Report exported successfully')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const totalSales = reports.daily.reduce((sum, item) => sum + item.sales, 0)
  const totalOrders = reports.daily.reduce((sum, item) => sum + item.orders, 0)

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Sales Reports</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Total Sales</h2>
            <button
              onClick={() => handleExport('daily')}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>
          <p className="text-3xl font-bold text-blue-600">₹{totalSales.toFixed(2)}</p>
          <p className="text-gray-600 mt-2">Total Orders: {totalOrders}</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Monthly Summary</h2>
            <button
              onClick={() => handleExport('monthly')}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>
          <div className="space-y-2">
            {reports.monthly.slice(0, 5).map((item) => (
              <div key={item.month} className="flex justify-between">
                <span>{item.month}</span>
                <span className="font-semibold">₹{item.sales.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold mb-4">Daily Sales Report</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Date</th>
                <th className="text-left py-2">Orders</th>
                <th className="text-left py-2">Sales</th>
              </tr>
            </thead>
            <tbody>
              {reports.daily.map((item) => (
                <tr key={item.date} className="border-b">
                  <td className="py-2">{item.date}</td>
                  <td className="py-2">{item.orders}</td>
                  <td className="py-2">₹{item.sales.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Reports


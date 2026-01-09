import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosClient from '../api/axiosClient.js'
import Navbar from '../components/Navbar.jsx'
import SummaryCards from '../components/SummaryCards.jsx'
import toast from 'react-hot-toast'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'

const DashboardPage = () => {
  const navigate = useNavigate()
  const [pnl, setPnl] = useState({ totalIncome: 0, totalExpense: 0, netPnl: 0 })
  const [recentExpenses, setRecentExpenses] = useState([])
  const [recentIncomes, setRecentIncomes] = useState([])

  const loadPnL = async () => {
    try {
      const res = await axiosClient.get('/dashboard/pnl')
      setPnl(res.data)
    } catch (error) {
      toast.error('Failed to load summary')
    }
  }

  const loadRecentTransactions = async () => {
    try {
      const [expenseRes, incomeRes] = await Promise.all([
        axiosClient.get('/expenses', { params: { page: 0, size: 5, sort: 'date,desc' } }),
        axiosClient.get('/incomes', { params: { page: 0, size: 5, sort: 'date,desc' } })
      ])
      setRecentExpenses(expenseRes.data.content)
      setRecentIncomes(incomeRes.data.content)
    } catch (error) {
      toast.error('Failed to load recent transactions')
    }
  }

  useEffect(() => {
    loadPnL()
    loadRecentTransactions()
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto p-4 lg:p-6 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-100 mb-2">Dashboard Overview</h1>
            <p className="text-slate-400">Welcome back! Here's your financial summary.</p>
          </div>

          <SummaryCards pnl={pnl} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/dashboard/expenses')}
              className="bg-gradient-to-br from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 rounded-xl p-6 text-left transition-all hover:scale-105 shadow-lg"
            >
              <TrendingDown className="w-8 h-8 mb-3" />
              <h3 className="text-xl font-bold mb-1">Manage Expenses</h3>
              <p className="text-slate-100 opacity-90">Track and categorize your spending</p>
            </button>

            <button
              onClick={() => navigate('/dashboard/incomes')}
              className="bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 rounded-xl p-6 text-left transition-all hover:scale-105 shadow-lg"
            >
              <TrendingUp className="w-8 h-8 mb-3" />
              <h3 className="text-xl font-bold mb-1">Manage Incomes</h3>
              <p className="text-slate-100 opacity-90">Record your income sources</p>
            </button>

            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-6 shadow-lg">
              <Wallet className="w-8 h-8 mb-3" />
              <h3 className="text-xl font-bold mb-1">Net Balance</h3>
              <p className="text-2xl font-bold">
                {pnl.netPnl >= 0 ? '+' : ''}
                ₹{pnl.netPnl.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-slate-100">Recent Expenses</h3>
                <button
                  onClick={() => navigate('/dashboard/expenses')}
                  className="text-sm text-rose-400 hover:text-rose-300"
                >
                  View All →
                </button>
              </div>
              <div className="space-y-2">
                {recentExpenses.length === 0 ? (
                  <p className="text-slate-500 text-center py-4">No expenses yet</p>
                ) : (
                  recentExpenses.map((expense) => (
                    <div key={expense.id} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-200">{expense.description}</p>
                        <p className="text-xs text-slate-400">{expense.category} • {new Date(expense.date).toLocaleDateString()}</p>
                      </div>
                      <p className="font-semibold text-rose-400">-₹{expense.amount.toFixed(2)}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-slate-100">Recent Incomes</h3>
                <button
                  onClick={() => navigate('/dashboard/incomes')}
                  className="text-sm text-emerald-400 hover:text-emerald-300"
                >
                  View All →
                </button>
              </div>
              <div className="space-y-2">
                {recentIncomes.length === 0 ? (
                  <p className="text-slate-500 text-center py-4">No incomes yet</p>
                ) : (
                  recentIncomes.map((income) => (
                    <div key={income.id} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-200">{income.description}</p>
                        <p className="text-xs text-slate-400">{income.source} • {new Date(income.date).toLocaleDateString()}</p>
                      </div>
                      <p className="font-semibold text-emerald-400">+₹{income.amount.toFixed(2)}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default DashboardPage

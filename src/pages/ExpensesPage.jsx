import { useEffect, useState } from 'react'
import axiosClient from '../api/axiosClient.js'
import Navbar from '../components/Navbar.jsx'
import Filters from '../components/Filters.jsx'
import ExpenseList from '../components/ExpenseList.jsx'
import AddExpenseModal from '../components/AddExpenseModal.jsx'
import toast from 'react-hot-toast'

const ExpensesPage = () => {
  const [expenses, setExpenses] = useState([])
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [filters, setFilters] = useState({
    type: 'EXPENSE',
    category: '',
    startDate: '',
    endDate: '',
    minAmount: '',
    maxAmount: '',
    sort: 'date,desc',
  })
  const [showModal, setShowModal] = useState(false)

  const loadExpenses = async () => {
    try {
      const params = {
        page,
        size: 10,
        sort: filters.sort,
      }
      if (filters.category) params.category = filters.category
      if (filters.startDate) params.startDate = filters.startDate
      if (filters.endDate) params.endDate = filters.endDate
      if (filters.minAmount) params.minAmount = filters.minAmount
      if (filters.maxAmount) params.maxAmount = filters.maxAmount

      const res = await axiosClient.get('/expenses', { params })
      setExpenses(res.data.content)
      setTotalPages(res.data.totalPages)
    } catch (error) {
      toast.error('Failed to load expenses')
    }
  }

  useEffect(() => {
    loadExpenses()
  }, [page, filters])

  const handleDelete = async (id) => {
    try {
      await axiosClient.delete(`/expenses/${id}`)
      toast.success('Expense deleted')
      loadExpenses()
    } catch (error) {
      toast.error('Failed to delete expense')
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto p-4 lg:p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-100">Expenses</h1>
            <button
              onClick={() => setShowModal(true)}
              className="px-4 py-2 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-900 font-medium transition-colors"
            >
              + Add Expense
            </button>
          </div>

          <Filters filters={filters} setFilters={setFilters} />

          <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-6">
            <ExpenseList
              items={expenses}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </main>

      <AddExpenseModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onAdded={loadExpenses}
      />
    </div>
  )
}

export default ExpensesPage

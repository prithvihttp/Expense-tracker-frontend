import { useEffect, useState } from 'react'
import axiosClient from '../api/axiosClient.js'
import Navbar from '../components/Navbar.jsx'
import Filters from '../components/Filters.jsx'
import IncomeList from '../components/IncomeList.jsx'
import AddIncomeModal from '../components/AddIncomeModal.jsx'
import toast from 'react-hot-toast'

const IncomesPage = () => {
  const [incomes, setIncomes] = useState([])
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [filters, setFilters] = useState({
    type: 'INCOME',
    source: '',
    startDate: '',
    endDate: '',
    minAmount: '',
    maxAmount: '',
    sort: 'date,desc',
  })
  const [showModal, setShowModal] = useState(false)

  const loadIncomes = async () => {
    try {
      const params = {
        page,
        size: 10,
        sort: filters.sort,
      }
      if (filters.source) params.source = filters.source
      if (filters.startDate) params.startDate = filters.startDate
      if (filters.endDate) params.endDate = filters.endDate
      if (filters.minAmount) params.minAmount = filters.minAmount
      if (filters.maxAmount) params.maxAmount = filters.maxAmount

      const res = await axiosClient.get('/incomes', { params })
      setIncomes(res.data.content)
      setTotalPages(res.data.totalPages)
    } catch (error) {
      toast.error('Failed to load incomes')
    }
  }

  useEffect(() => {
    loadIncomes()
  }, [page, filters])

  const handleDelete = async (id) => {
    try {
      await axiosClient.delete(`/incomes/${id}`)
      toast.success('Income deleted')
      loadIncomes()
    } catch (error) {
      toast.error('Failed to delete income')
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto p-4 lg:p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-100">Incomes</h1>
            <button
              onClick={() => setShowModal(true)}
              className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-medium transition-colors"
            >
              + Add Income
            </button>
          </div>

          <Filters filters={filters} setFilters={setFilters} />

          <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-6">
            <IncomeList
              items={incomes}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </main>

      <AddIncomeModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onAdded={loadIncomes}
      />
    </div>
  )
}

export default IncomesPage

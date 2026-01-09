import { Dialog } from '@headlessui/react'
import { useState } from 'react'
import axiosClient from '../api/axiosClient.js'
import toast from 'react-hot-toast'

const AddExpenseModal = ({ open, onClose, onAdded }) => {
  const [form, setForm] = useState({
    description: '',
    category: 'PERSONAL',
    amount: '',
    date: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axiosClient.post('/expenses', {
        ...form,
        amount: parseFloat(form.amount),
      })
      toast.success('Expense added')
      onAdded?.()
      onClose()
      setForm({ description: '', category: 'PERSONAL', amount: '', date: '' })
    } catch (err) {
      toast.error('Failed to add expense')
    }
  }

  if (!open) return null

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-md rounded-xl bg-slate-900 border border-slate-800 p-6">
          <Dialog.Title className="text-lg font-semibold text-slate-100 mb-4">Add Expense</Dialog.Title>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              required
              className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
            />
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
            >
              <option value="PERSONAL">Personal</option>
              <option value="SURVIVAL_LIVELIHOOD">Survival/Livelihood</option>
              <option value="INVESTMENT">Investment</option>
            </select>
            <input
              name="amount"
              type="number"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              placeholder="Amount"
              required
              className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
            />
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-2 text-xs rounded-md bg-slate-800 text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs rounded-md bg-rose-500 hover:bg-rose-400 text-slate-900 font-medium"
              >
                Save
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  )
}

export default AddExpenseModal

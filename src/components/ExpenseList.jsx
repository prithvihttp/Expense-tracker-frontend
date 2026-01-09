const ExpenseList = ({ items, page, totalPages, onPageChange, onDelete }) => {
  return (
    <div className="space-y-2">
      <div className="divide-y divide-slate-800">
        {items.map((e) => (
          <div key={e.id} className="flex items-center justify-between py-2 text-sm">
            <div>
              <p className="font-medium text-slate-100">{e.description}</p>
              <p className="text-xs text-slate-400">
                {e.category} · {e.date}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-rose-300 font-semibold">-₹ {e.amount.toFixed(2)}</span>
              <button
                onClick={() => onDelete(e.id)}
                className="text-xs px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="py-4 text-xs text-slate-500 text-center">No expenses found</p>
        )}
      </div>
      <div className="flex justify-between items-center pt-2 text-xs text-slate-400">
        <span>
          Page {page + 1} of {Math.max(totalPages, 1)}
        </span>
        <div className="space-x-2">
          <button
            onClick={() => onPageChange(Math.max(page - 1, 0))}
            disabled={page === 0}
            className="px-2 py-1 rounded-md border border-slate-700 disabled:opacity-40"
          >
            Prev
          </button>
          <button
            onClick={() => onPageChange(Math.min(page + 1, totalPages - 1))}
            disabled={page >= totalPages - 1}
            className="px-2 py-1 rounded-md border border-slate-700 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExpenseList

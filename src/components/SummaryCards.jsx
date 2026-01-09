const SummaryCards = ({ pnl }) => {
  const { totalIncome = 0, totalExpense = 0, netPnl = 0 } = pnl || {}

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-xl p-4">
        <p className="text-xs text-emerald-300 uppercase">Total Income</p>
        <p className="mt-2 text-2xl font-semibold text-emerald-100">₹ {totalIncome.toFixed(2)}</p>
      </div>
      <div className="bg-rose-500/10 border border-rose-500/40 rounded-xl p-4">
        <p className="text-xs text-rose-300 uppercase">Total Expense</p>
        <p className="mt-2 text-2xl font-semibold text-rose-100">₹ {totalExpense.toFixed(2)}</p>
      </div>
      <div className="bg-cyan-500/10 border border-cyan-500/40 rounded-xl p-4">
        <p className="text-xs text-cyan-300 uppercase">Net PnL</p>
        <p className={`mt-2 text-2xl font-semibold ${netPnl >= 0 ? 'text-emerald-200' : 'text-rose-200'}`}>
          ₹ {netPnl.toFixed(2)}
        </p>
      </div>
    </div>
  )
}

export default SummaryCards

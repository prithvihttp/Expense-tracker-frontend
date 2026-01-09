const Filters = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-wrap gap-3 items-end">
      <div>
        <label className="block text-xs text-slate-400">Type</label>
        <select
          name="type"
          value={filters.type}
          onChange={handleChange}
          className="px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
        >
          <option value="ALL">All</option>
          <option value="EXPENSE">Expense</option>
          <option value="INCOME">Income</option>
        </select>
      </div>
      <div>
        <label className="block text-xs text-slate-400">Expense Category</label>
        <select
          name="category"
          value={filters.category}
          onChange={handleChange}
          className="px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
        >
          <option value="">Any</option>
          <option value="PERSONAL">Personal</option>
          <option value="SURVIVAL_LIVELIHOOD">Survival/Livelihood</option>
          <option value="INVESTMENT">Investment</option>
        </select>
      </div>
      <div>
        <label className="block text-xs text-slate-400">Income Source</label>
        <select
          name="source"
          value={filters.source}
          onChange={handleChange}
          className="px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
        >
          <option value="">Any</option>
          <option value="SALARY">Salary</option>
          <option value="FROM_INVESTMENT">From Investment</option>
          <option value="FROM_TRADING">From Trading</option>
        </select>
      </div>
      <div>
        <label className="block text-xs text-slate-400">Start Date</label>
        <input
          type="date"
          name="startDate"
          value={filters.startDate}
          onChange={handleChange}
          className="px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs text-slate-400">End Date</label>
        <input
          type="date"
          name="endDate"
          value={filters.endDate}
          onChange={handleChange}
          className="px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs text-slate-400">Min Amount</label>
        <input
          type="number"
          step="0.01"
          name="minAmount"
          value={filters.minAmount}
          onChange={handleChange}
          className="w-24 px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs text-slate-400">Max Amount</label>
        <input
          type="number"
          step="0.01"
          name="maxAmount"
          value={filters.maxAmount}
          onChange={handleChange}
          className="w-24 px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
        />
      </div>
      <div>
        <label className="block text-xs text-slate-400">Sort</label>
        <select
          name="sort"
          value={filters.sort}
          onChange={handleChange}
          className="px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-100 text-sm"
        >
          <option value="date,desc">Date (newest)</option>
          <option value="date,asc">Date (oldest)</option>
          <option value="amount,asc">Amount (low to high)</option>
          <option value="amount,desc">Amount (high to low)</option>
        </select>
      </div>
    </div>
  )
}

export default Filters

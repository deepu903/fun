import { Plus, Search, Filter, MoreVertical, Target, TrendingUp, TrendingDown } from 'lucide-react'

const budgets = [
  { id: 'BDG-001', name: 'Q1 Marketing Budget', period: 'Jan - Mar 2026', budget: '₹5,00,000', actual: '₹4,85,000', variance: '+₹15,000', status: 'On Track' },
  { id: 'BDG-002', name: 'IT Infrastructure', period: 'FY 2025-26', budget: '₹12,00,000', actual: '₹13,20,000', variance: '-₹1,20,000', status: 'Over Budget' },
  { id: 'BDG-003', name: 'Employee Benefits', period: 'FY 2025-26', budget: '₹25,00,000', actual: '₹18,00,000', variance: '+₹7,00,000', status: 'Under Budget' },
]

export function BudgetVsActual() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black text-(--text-primary) tracking-tight">
            Budget <span className="text-(--brand-color)">vs Actual</span>
          </h1>
          <p className="text-(--text-secondary) mt-2 font-medium">Monitor your spending against defined budgets in real-time.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-primary">
            <Plus size={16} /> Create Budget
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Budgeted', value: '₹42,00,000', color: 'text-(--brand-color)', icon: Target },
          { label: 'Total Actual', value: '₹36,05,000', color: 'text-emerald-500', icon: TrendingDown },
          { label: 'Variance', value: '+₹5,95,000', color: 'text-amber-500', icon: TrendingUp },
        ].map(stat => (
          <div key={stat.label} className="premium-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-bold text-(--text-tertiary) uppercase tracking-widest mb-1">{stat.label}</p>
                <h3 className={`text-3xl font-black ${stat.color}`}>{stat.value}</h3>
              </div>
              <div className={`p-2 rounded-xl bg-(--bg-tertiary) ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="premium-card p-0 overflow-hidden">
        <div className="p-6 border-b border-(--border-color) flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-(--bg-secondary)">
          <div className="flex gap-1 overflow-x-auto pb-2 xl:pb-0 scrollbar-hide">
             <button className="text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-xl bg-(--brand-color) text-white shadow-lg">Active Budgets</button>
          </div>
          <div className="flex gap-3">
            <div className="relative group w-full sm:w-64">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-(--text-tertiary) group-focus-within:text-(--brand-color) transition-colors" />
              <input type="text" placeholder="Search budgets..." className="w-full bg-(--bg-tertiary) border border-(--border-color) rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-(--brand-color) outline-none transition-all text-(--text-primary)" />
            </div>
            <button className="p-2.5 bg-(--bg-tertiary) hover:bg-(--bg-secondary) text-(--text-secondary) rounded-xl border border-(--border-color) cursor-pointer transition-all"><Filter size={18} /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Budget Details</th>
                <th>Budgeted</th>
                <th>Actual</th>
                <th className="text-right">Variance</th>
                <th className="text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {budgets.map(budget => (
                <tr key={budget.id}>
                  <td>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                        <Target size={18} />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-(--text-primary)">{budget.name}</span>
                        <p className="text-[10px] font-bold text-(--text-tertiary) uppercase tracking-widest mt-0.5">{budget.period} • {budget.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-sm font-bold text-(--text-primary)">{budget.budget}</td>
                  <td className="text-sm font-bold text-(--text-primary)">{budget.actual}</td>
                  <td className="text-right">
                    <div className={`flex items-center justify-end gap-1.5 text-sm font-black ${budget.variance.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                       {budget.variance.startsWith('+') ? <TrendingDown size={14}/> : <TrendingUp size={14}/>}
                       {budget.variance}
                    </div>
                  </td>
                  <td className="text-right pr-6">
                    <button className="p-2 text-(--text-tertiary) hover:text-(--text-primary) bg-transparent border-none cursor-pointer"><MoreVertical size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

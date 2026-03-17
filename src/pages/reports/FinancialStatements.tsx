import { FileText, DownloadCloud, ArrowUpRight, ArrowDownRight, Printer } from 'lucide-react'

const reports = [
  { name: 'Balance Sheet', description: 'What you own and what you owe.', category: 'Financial' },
  { name: 'Profit and Loss', description: 'Summary of income and expenses.', category: 'Financial' },
  { name: 'Cash Flow Statement', description: 'The movement of cash in and out.', category: 'Financial' },
  { name: 'Income Statement', description: 'Revenues, costs, and expenses.', category: 'Financial' },
]

export function FinancialStatements() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-(--text-primary) tracking-tight">
            Financial <span className="text-(--brand-color)">Reports</span>
          </h1>
          <p className="text-(--text-secondary) mt-1 text-sm font-medium">Business health and financial compliance insights.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary">
             <DownloadCloud size={14} /> Export All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Revenue (MTD)', value: '₹12.5L', up: true, trend: '12%', color: 'bg-emerald-500' },
          { label: 'Operating Costs', value: '₹5.2L', up: false, trend: '2%', color: 'bg-rose-500' },
          { label: 'Net Margin', value: '58%', up: true, trend: '5%', color: 'bg-blue-500' },
          { label: 'Taxes Due', value: '₹1.8L', up: false, trend: '0%', color: 'bg-indigo-500' },
        ].map((stat, i) => (
          <div key={i} className="premium-card">
            <p className="text-[10px] font-bold text-(--text-tertiary) uppercase tracking-widest">{stat.label}</p>
            <div className="flex items-end justify-between mt-2">
              <h3 className="text-xl font-extrabold text-(--text-primary)">{stat.value}</h3>
              <div className={`flex items-center text-[11px] font-bold ${stat.up ? 'text-emerald-500' : 'text-rose-500'}`}>
                {stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {stat.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="premium-card p-0 overflow-hidden">
        <div className="p-4 border-b border-(--border-color) bg-(--bg-secondary)">
          <h3 className="font-bold text-xs uppercase tracking-widest text-(--text-tertiary)">Standard Reports</h3>
        </div>
        <div className="divide-y divide-(--border-color)">
          {reports.map((report) => (
            <div key={report.name} className="p-4 flex items-center justify-between hover:bg-(--bg-tertiary) transition-colors group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-(--bg-tertiary) text-(--brand-color) flex items-center justify-center group-hover:bg-(--brand-color) group-hover:text-white transition-all shadow-sm">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-(--text-primary)">{report.name}</h4>
                  <p className="text-[11px] text-(--text-secondary) font-medium">{report.description}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button className="p-2 text-(--text-tertiary) hover:text-(--text-primary) bg-transparent border-none cursor-pointer"><Printer size={16} /></button>
                <button className="p-2 text-(--text-tertiary) hover:text-(--brand-color) bg-transparent border-none cursor-pointer"><DownloadCloud size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

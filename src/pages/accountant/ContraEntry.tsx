import { Plus, Search, Filter, MoreVertical, ArrowRightLeft } from 'lucide-react'

const entries = [
  { id: 'CE-001', date: '15 Mar 2026', from: 'Cash in Hand', to: 'HDFC Bank', amount: '₹50,000', status: 'Completed' },
  { id: 'CE-002', date: '12 Mar 2026', from: 'ICICI Bank', to: 'Petty Cash', amount: '₹5,000', status: 'Completed' },
  { id: 'CE-003', date: '10 Mar 2026', from: 'HDFC Bank', to: 'ICICI Bank', amount: '₹1,00,000', status: 'Completed' },
]

export function ContraEntry() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black text-(--text-primary) tracking-tight">
            Contra <span className="text-(--brand-color)">Entries</span>
          </h1>
          <p className="text-(--text-secondary) mt-2 font-medium">Record transfers between your cash and bank accounts.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-primary">
            <Plus size={16} /> New Entry
          </button>
        </div>
      </div>

      <div className="premium-card p-0 overflow-hidden">
        <div className="p-6 border-b border-(--border-color) flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-(--bg-secondary)">
          <div className="flex gap-1 overflow-x-auto pb-2 xl:pb-0 scrollbar-hide">
             <button className="text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-xl bg-(--brand-color) text-white shadow-lg">All Entries</button>
          </div>
          <div className="flex gap-3">
            <div className="relative group w-full sm:w-64">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-(--text-tertiary) group-focus-within:text-(--brand-color) transition-colors" />
              <input type="text" placeholder="Search entries..." className="w-full bg-(--bg-tertiary) border border-(--border-color) rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-(--brand-color) outline-none transition-all text-(--text-primary)" />
            </div>
            <button className="p-2.5 bg-(--bg-tertiary) hover:bg-(--bg-secondary) text-(--text-secondary) rounded-xl border border-(--border-color) cursor-pointer transition-all"><Filter size={18} /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Entry Details</th>
                <th>From Account</th>
                <th>To Account</th>
                <th className="text-right">Amount</th>
                <th className="text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {entries.map(entry => (
                <tr key={entry.id}>
                  <td>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0">
                        <ArrowRightLeft size={18} />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-(--text-primary)">{entry.id}</span>
                        <p className="text-[10px] font-bold text-(--text-tertiary) uppercase tracking-widest mt-0.5">{entry.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-sm font-bold text-(--text-primary)">{entry.from}</td>
                  <td className="text-sm font-bold text-(--text-primary)">{entry.to}</td>
                  <td className="text-right font-black text-(--text-primary)">
                    {entry.amount}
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

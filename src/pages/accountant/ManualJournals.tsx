import { useState } from 'react'
import { Plus, Search, Filter, MoreVertical, BookOpen, Calendar, DownloadCloud, CheckCircle2, AlertCircle } from 'lucide-react'

const journals = [
  { id: 'JN-2001', date: '15 Mar 2026', reference: 'REF-8842', amount: '₹12,450', status: 'Published', note: 'Office Rent Accrual' },
  { id: 'JN-2000', date: '12 Mar 2026', reference: 'REF-8841', amount: '₹45,000', status: 'Draft', note: 'Depreciation - Q1' },
  { id: 'JN-1999', date: '10 Mar 2026', reference: 'REF-8840', amount: '₹2,100', status: 'Published', note: 'Interest Earned' },
  { id: 'JN-1998', date: '08 Mar 2026', reference: 'REF-8839', amount: '₹4,500', status: 'Void', note: 'Correction Entry' },
  { id: 'JN-1997', date: '05 Mar 2026', reference: 'REF-8838', amount: '₹8,900', status: 'Published', note: 'Electricity Bill' },
]

const tabs = ['All', 'Published', 'Draft', 'Void']

export function ManualJournals() {
  const [activeTab, setActiveTab] = useState('All')

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black text-(--text-primary) tracking-tight">
            Manual <span className="text-(--brand-color)">Journals</span>
          </h1>
          <p className="text-(--text-secondary) mt-2 font-medium">Record adjustments and recurring entries for accurate accounting.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary">
            <DownloadCloud size={16} /> Export
          </button>
          <button className="btn-primary">
            <Plus size={16} /> New Entry
          </button>
        </div>
      </div>

      <div className="premium-card p-0 overflow-hidden">
        <div className="p-6 border-b border-(--border-color) flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-(--bg-secondary)">
          <div className="flex gap-1 overflow-x-auto pb-2 xl:pb-0 scrollbar-hide">
            {tabs.map(tab => (
              <button 
                key={tab} 
                className={`text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-all border-none cursor-pointer shrink-0 ${activeTab === tab ? 'bg-(--brand-color) text-white shadow-lg' : 'text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-tertiary)'}`} 
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <div className="relative group w-full sm:w-64">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-(--text-tertiary) group-focus-within:text-(--brand-color) transition-colors" />
              <input type="text" placeholder="Search journals..." className="w-full bg-(--bg-tertiary) border border-(--border-color) rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-(--brand-color) outline-none transition-all text-(--text-primary)" />
            </div>
            <button className="p-2.5 bg-(--bg-tertiary) hover:bg-(--bg-secondary) text-(--text-secondary) rounded-xl border border-(--border-color) cursor-pointer transition-all"><Filter size={18} /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Journal Details</th>
                <th>Reference</th>
                <th>Status</th>
                <th className="text-right">Amount</th>
                <th className="text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {journals.map(jn => (
                <tr key={jn.id}>
                  <td>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0">
                        <BookOpen size={18} />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-(--text-primary)">{jn.id}</span>
                        <p className="text-[10px] font-bold text-(--text-tertiary) uppercase tracking-widest mt-0.5">{jn.note} • {jn.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-sm font-bold text-(--text-secondary)">{jn.reference}</td>
                  <td>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                      jn.status === 'Published' ? 'bg-emerald-500/10 text-emerald-500' :
                      jn.status === 'Void' ? 'bg-rose-500/10 text-rose-500' :
                      'bg-slate-500/10 text-slate-500'
                    }`}>
                       {jn.status === 'Published' ? <CheckCircle2 size={12}/> : 
                        jn.status === 'Void' ? <AlertCircle size={12}/> :
                        <Calendar size={12}/>}
                       {jn.status}
                    </span>
                  </td>
                  <td className="text-right font-black text-(--text-primary)">
                    {jn.amount}
                  </td>
                  <td className="text-right pr-6">
                    <button className="p-2 text-(--text-tertiary) hover:text-(--text-primary) bg-transparent border-none cursor-pointer"><MoreVertical size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 border-t border-(--border-color) flex flex-col sm:flex-row justify-between items-center gap-4 bg-(--bg-secondary)">
          <p className="text-[10px] font-bold text-(--text-tertiary) uppercase tracking-widest">Showing {journals.length} journal entries</p>
          <div className="flex gap-2">
            <button className="btn-secondary py-2">Previous</button>
            <button className="btn-primary py-2">Next Page</button>
          </div>
        </div>
      </div>
    </div>
  )
}

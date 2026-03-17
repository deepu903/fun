import { useState } from 'react'
import { Plus, Search, MoreVertical, DownloadCloud, Calendar, FileText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const invoices = [
  { id: 'INV-2041', date: '2024-03-12', client: 'Acme Corp', amount: '₹42,000', status: 'Draft', type: 'Invoice' },
  { id: 'INV-2040', date: '2024-03-10', client: 'Globex Inc', amount: '₹18,500', status: 'Paid', type: 'Invoice' },
  { id: 'INV-2039', date: '2024-03-08', client: 'Stark Ind.', amount: '₹92,000', status: 'Awaiting Payment', type: 'Invoice' },
  { id: 'INV-2038', date: '2024-03-01', client: 'Wayne Ent.', amount: '₹21,000', status: 'Overdue', type: 'Invoice' },
  { id: 'CN-1002', date: '2024-02-28', client: 'Umbrella Corp', amount: '₹15,000', status: 'Approved', type: 'Credit Note' },
  { id: 'INV-2037', date: '2024-02-25', client: 'LexCorp', amount: '₹65,000', status: 'Partially Paid', type: 'Invoice' },
]

const tabs = ['All', 'Draft', 'Awaiting Approval', 'Awaiting Payment', 'Partially Paid', 'Paid', 'Credit Notes']

export function SalesReceipts() {
  const [activeTab, setActiveTab] = useState('All')
  const navigate = useNavigate()

  const getStatusStyle = (status: string) => {
    switch(status.toLowerCase()) {
      case 'paid': return 'bg-emerald-500/10 text-emerald-500'
      case 'overdue': return 'bg-rose-500/10 text-rose-500'
      case 'draft': return 'bg-slate-500/10 text-slate-500'
      case 'awaiting payment': return 'bg-blue-500/10 text-blue-500'
      case 'partially paid': return 'bg-amber-500/10 text-amber-500'
      default: return 'bg-indigo-500/10 text-indigo-500'
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-(--text-primary) tracking-tight">
            Sales <span className="text-(--brand-color)">Receipts</span>
          </h1>
          <p className="text-(--text-secondary) mt-1 text-sm font-medium">Generate, track, and manage all client invoices.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary" onClick={() => window.print()}>
            <DownloadCloud size={14} /> Export
          </button>
          <button className="btn-primary" onClick={() => navigate('/sales/receipts/new')}>
            <Plus size={14} /> New Receipt
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="premium-card p-0 overflow-hidden">
        <div className="p-4 border-b border-(--border-color) flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-(--bg-secondary)">
          <div className="flex gap-1 overflow-x-auto pb-2 xl:pb-0 scrollbar-hide">
            {tabs.map(tab => (
              <button 
                key={tab} 
                className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all border-none cursor-pointer shrink-0 ${activeTab === tab ? 'bg-(--brand-color) text-white shadow-sm' : 'text-(--text-tertiary) hover:text-(--text-primary) hover:bg-(--bg-tertiary)'}`} 
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <div className="relative group w-full sm:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-(--text-tertiary) group-focus-within:text-(--brand-color) transition-colors" />
              <input type="text" placeholder="Search invoices..." className="bg-(--bg-tertiary) border border-(--border-color) rounded-lg py-1.5 pl-9 pr-4 text-xs focus:border-(--brand-color) outline-none w-full transition-all text-(--text-primary)" />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Invoice Details</th>
                <th>Status</th>
                <th>Due Date</th>
                <th className="text-right">Total Amount</th>
                <th className="text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(inv => (
                <tr key={inv.id} className="group">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${inv.type === 'Credit Note' ? 'bg-rose-500/10 text-rose-500' : 'bg-blue-500/10 text-blue-500'}`}>
                        <FileText size={16} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-(--text-primary)">{inv.id}</span>
                          {inv.type === 'Credit Note' && <span className="text-[8px] font-bold uppercase tracking-widest bg-rose-500/20 text-rose-500 px-1 py-0.5 rounded">Credit Note</span>}
                        </div>
                        <p className="text-[10px] font-bold text-(--text-tertiary) uppercase tracking-tight mt-0.5">{inv.client} • {inv.date}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${getStatusStyle(inv.status)}`}>
                       {inv.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2 text-xs font-bold text-(--text-secondary)">
                      <Calendar size={12} className="text-(--text-tertiary)" />
                      <span>{inv.date}</span>
                    </div>
                  </td>
                  <td className="text-right">
                    <span className={`text-sm font-bold ${inv.status === 'Overdue' ? 'text-rose-500' : 'text-(--text-primary)'}`}>{inv.amount}</span>
                  </td>
                  <td className="text-right pr-6">
                    <div className="flex items-center justify-end gap-2">
                      <button className="px-2 py-1 hover:bg-(--brand-color) hover:text-white text-[10px] font-bold text-(--text-secondary) rounded-md transition-all border border-(--border-color) cursor-pointer" onClick={() => alert(`Viewing ${inv.id}`)}>View</button>
                      <button className="p-1.5 text-(--text-tertiary) hover:text-(--text-primary) hover:bg-(--bg-tertiary) rounded-md bg-transparent border-none cursor-pointer"><MoreVertical size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-(--border-color) flex flex-col sm:flex-row justify-between items-center gap-4 bg-(--bg-secondary)">
          <p className="text-[10px] font-bold text-(--text-tertiary) uppercase tracking-widest">Showing 6 of 128 results</p>
          <div className="flex gap-2">
            <button className="btn-secondary py-1.5 px-3 text-xs" onClick={() => alert('Previous Page')}>Previous</button>
            <button className="btn-primary py-1.5 px-3 text-xs" onClick={() => alert('Next Page')}>Next Page</button>
          </div>
        </div>
      </div>
    </div>
  )
}

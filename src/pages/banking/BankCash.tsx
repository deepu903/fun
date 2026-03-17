import { useState } from 'react'
import { Plus, Upload, Search, MoreVertical, Landmark, Wallet, CheckCircle2, Clock, FileSpreadsheet, FileText, ArrowUpRight, ArrowDownRight, LayoutGrid, List } from 'lucide-react'

const accounts = [
  { id: 1, name: 'HDFC Current Account', type: 'Bank', balance: '₹3,45,000', status: 'connected', color: 'bg-blue-500' },
  { id: 2, name: 'ICICI Savings', type: 'Bank', balance: '₹85,000', status: 'connected', color: 'bg-orange-500' },
  { id: 3, name: 'Petty Cash', type: 'Cash', balance: '₹14,000', status: 'manual', color: 'bg-emerald-500' },
]

const transactions = [
  { id: 'TXN001', date: '2024-03-15', desc: 'Amazon Web Services', category: 'Infrastructure', amount: '-₹12,400', status: 'confirmed', type: 'expense' },
  { id: 'TXN002', date: '2024-03-14', desc: 'Client Payment - Acme Corp', category: 'Sales', amount: '+₹85,000', status: 'draft', type: 'income' },
  { id: 'TXN003', date: '2024-03-13', desc: 'Office Rent - WeWork', category: 'Rent', amount: '-₹45,000', status: 'confirmed', type: 'expense' },
]

export function BankCash() {
  const [activeTab, setActiveTab] = useState('accounts')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-(--text-primary) tracking-tight">
            Bank & <span className="text-(--brand-color)">Cash</span>
          </h1>
          <p className="text-(--text-secondary) mt-1 text-sm font-medium">Manage liquid assets and connected banks.</p>
        </div>
        <div className="flex gap-2">
          <div className="flex bg-(--bg-secondary) rounded-lg p-1 border border-(--border-color) shadow-sm">
             <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md transition-all border-none cursor-pointer ${viewMode === 'grid' ? 'bg-(--brand-color) text-white shadow-sm' : 'text-(--text-tertiary) hover:text-(--text-primary)'}`}>
               <LayoutGrid size={16} />
             </button>
             <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-md transition-all border-none cursor-pointer ${viewMode === 'list' ? 'bg-(--brand-color) text-white shadow-sm' : 'text-(--text-tertiary) hover:text-(--text-primary)'}`}>
               <List size={16} />
             </button>
          </div>
          <button className="btn-secondary">
            <Upload size={14} /> <span className="hidden sm:inline">Import</span>
          </button>
          <button className="btn-primary">
            <Plus size={14} /> <span className="hidden sm:inline">Add Account</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-(--border-color)">
        {[
          { id: 'accounts', label: 'Financial Accounts', icon: Landmark },
          { id: 'transactions', label: 'History', icon: Clock },
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 py-3 text-xs font-bold transition-all relative bg-transparent border-none cursor-pointer ${activeTab === tab.id ? 'text-(--brand-color)' : 'text-(--text-tertiary) hover:text-(--text-secondary)'}`}
          >
            <tab.icon size={16} />
            {tab.label}
            {activeTab === tab.id && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-(--brand-color) rounded-full shadow-[0_0_8px_rgba(37,99,235,0.2)]"></div>}
          </button>
        ))}
      </div>

      {activeTab === 'accounts' && (
        <>
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {accounts.map(acc => (
                <div key={acc.id} className="premium-card group hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-xl bg-(--bg-tertiary) flex items-center justify-center text-(--brand-color) shadow-sm group-hover:bg-(--brand-color) group-hover:text-white transition-all">
                      {acc.type === 'Bank' ? <Landmark size={20} /> : <Wallet size={20} />}
                    </div>
                    <div className="flex flex-col items-end">
                      <span className={`px-2 py-0.5 rounded-md text-[8px] font-bold uppercase tracking-widest border border-transparent ${acc.status === 'connected' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-500/10 text-slate-500'}`}>
                        {acc.status}
                      </span>
                      <p className="text-[9px] text-(--text-tertiary) mt-1 font-bold uppercase tracking-widest">{acc.type}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-(--text-primary) tracking-tight">{acc.name}</h3>
                    <p className="text-xl font-extrabold mt-1 text-(--text-primary) tracking-tight">{acc.balance}</p>
                  </div>
                  <div className="mt-5 flex gap-2">
                    <button className="flex-1 btn-secondary py-1 text-[10px] uppercase font-bold tracking-widest">View</button>
                    <button className="p-1.5 bg-(--bg-tertiary) hover:bg-(--bg-secondary) text-(--text-secondary) rounded-md border border-(--border-color) cursor-pointer transition-all"><MoreVertical size={14} /></button>
                  </div>
                </div>
              ))}
              <button className="premium-card border-dashed border-(--border-color) bg-transparent flex flex-col items-center justify-center gap-2 group hover:border-(--brand-color) transition-all cursor-pointer min-h-[160px]">
                <div className="w-10 h-10 rounded-full bg-(--bg-tertiary) flex items-center justify-center text-(--text-tertiary) group-hover:bg-(--brand-color) group-hover:text-white transition-all">
                  <Plus size={20} />
                </div>
                <span className="text-xs font-bold text-(--text-tertiary) group-hover:text-(--text-primary)">Add Account</span>
              </button>
            </div>
          ) : (
            <div className="premium-card p-0 overflow-hidden">
              <table className="premium-table">
                <thead>
                  <tr>
                    <th>Account</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th className="text-right">Balance</th>
                    <th className="text-right pr-6">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {accounts.map(acc => (
                    <tr key={acc.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-(--bg-tertiary) text-(--brand-color) flex items-center justify-center">
                            {acc.type === 'Bank' ? <Landmark size={16} /> : <Wallet size={16} />}
                          </div>
                          <span className="font-bold text-sm text-(--text-primary)">{acc.name}</span>
                        </div>
                      </td>
                      <td><span className="text-[9px] font-bold text-(--text-tertiary) uppercase tracking-widest">{acc.type}</span></td>
                      <td>
                        <span className={`px-2 py-0.5 rounded-md text-[8px] font-bold uppercase tracking-widest ${acc.status === 'connected' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-500/10 text-slate-500'}`}>
                          {acc.status}
                        </span>
                      </td>
                      <td className="text-right font-extrabold text-(--text-primary)">{acc.balance}</td>
                      <td className="text-right pr-6">
                         <button className="p-1.5 text-(--text-tertiary) hover:text-(--text-primary) bg-transparent border-none cursor-pointer"><MoreVertical size={16} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {activeTab === 'transactions' && (
        <div className="premium-card p-0 overflow-hidden">
          <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-3 border-b border-(--border-color) bg-(--bg-secondary)">
            <div className="relative group flex-1 max-w-sm w-full">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-(--text-tertiary) group-focus-within:text-(--brand-color) transition-colors" />
              <input type="text" placeholder="Search..." className="w-full bg-(--bg-tertiary) border border-(--border-color) rounded-lg py-1.5 pl-9 pr-4 text-xs focus:border-(--brand-color) outline-none transition-all text-(--text-primary)" />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
               <button className="flex-1 md:flex-none btn-secondary py-1.5 px-3 text-xs">
                 <FileSpreadsheet size={14} /> Excel
               </button>
               <button className="flex-1 md:flex-none btn-secondary py-1.5 px-3 text-xs">
                 <FileText size={14} /> PDF
               </button>
            </div>
          </div>
          <table className="premium-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Category</th>
                <th>Status</th>
                <th className="text-right">Amount</th>
                <th className="text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(txn => (
                <tr key={txn.id}>
                  <td>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-(--text-primary)">{txn.desc}</span>
                      <span className="text-[9px] font-bold text-(--text-tertiary) mt-0.5 uppercase tracking-widest">{txn.date} • {txn.id}</span>
                    </div>
                  </td>
                  <td>
                    <span className="text-[9px] font-bold text-(--text-secondary) bg-(--bg-tertiary) px-2 py-0.5 rounded-md uppercase tracking-wider">{txn.category}</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-(--bg-tertiary) w-fit">
                      {txn.status === 'confirmed' ? (
                        <CheckCircle2 size={12} className="text-emerald-500" />
                      ) : (
                        <Clock size={12} className="text-amber-500" />
                      )}
                      <span className={`text-[9px] font-bold uppercase tracking-widest ${txn.status === 'confirmed' ? 'text-emerald-500' : 'text-amber-500'}`}>
                        {txn.status}
                      </span>
                    </div>
                  </td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <span className={`text-sm font-extrabold ${txn.type === 'expense' ? 'text-(--text-primary)' : 'text-emerald-500'}`}>
                        {txn.amount}
                      </span>
                      {txn.type === 'expense' ? <ArrowUpRight size={12} className="text-rose-500" /> : <ArrowDownRight size={12} className="text-emerald-500" />}
                    </div>
                  </td>
                  <td className="text-right pr-6">
                    <button className="p-1.5 text-(--text-tertiary) hover:text-(--text-primary) bg-transparent border-none cursor-pointer"><MoreVertical size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-4 border-t border-(--border-color) flex justify-center bg-(--bg-secondary)">
            <button className="text-[10px] font-bold text-(--brand-color) hover:underline uppercase tracking-widest transition-colors border-none bg-transparent cursor-pointer">Load more</button>
          </div>
        </div>
      )}
    </div>
  )
}

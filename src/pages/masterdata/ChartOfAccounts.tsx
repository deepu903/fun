import { useState } from 'react'
import { Plus, Search, Filter, BookOpen, ChevronRight, MoreVertical, Wallet, Landmark, CreditCard, TrendingUp, TrendingDown, Layers } from 'lucide-react'

const accountTypes = ['All', 'Bank', 'Credit Card', 'Assets', 'Liabilities', 'Equity', 'Revenue', 'Expenses']

const accounts = [
  { code: '1000', name: 'Cash on Hand', type: 'Assets', subType: 'Cash', balance: '₹45,000' },
  { code: '1010', name: 'HDFC Current Account', type: 'Bank', subType: 'Bank', balance: '₹3,45,000' },
  { code: '2000', name: 'Accounts Payable', type: 'Liabilities', subType: 'Liabilities', balance: '₹1,12,000' },
  { code: '3000', name: 'Retained Earnings', type: 'Equity', subType: 'Equity', balance: '₹8,50,000' },
  { code: '4000', name: 'Sales Revenue', type: 'Revenue', subType: 'Revenue', balance: '₹12,40,000' },
  { code: '5000', name: 'Office Rent', type: 'Expenses', subType: 'Expenses', balance: '₹2,40,000' },
]

export function ChartOfAccounts() {
  const [activeTab, setActiveTab] = useState('All')

  return (
    <div className="space-y-8 animate-fade-in p-2">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
            Chart of <span className="text-brand-600">Accounts</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">Full chart of accounts with 220 pre-configured accounts.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-gray-900 border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2 text-xs font-bold shadow-sm">
          <Plus size={14} /> Add New Account
        </button>
      </div>

      {/* Filters & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Assets', value: '₹12,50,000', icon: Wallet, color: 'text-brand-400' },
          { label: 'Total Liabilities', value: '₹4,12,000', icon: CreditCard, color: 'text-red-600' },
          { label: 'Equity', value: '₹8,38,000', icon: Layers, color: 'text-green-600' },
          { label: 'Accounts', value: '220', icon: BookOpen, color: 'text-sky-400' },
        ].map(stat => (
          <div key={stat.label} className="zentra-card p-4 flex items-center gap-4">
             <div className={`p-2 rounded-xl bg-white ${stat.color}`}>
                <stat.icon size={20} />
             </div>
             <div>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
               <p className="text-lg font-black text-gray-900">{stat.value}</p>
             </div>
          </div>
        ))}
      </div>

      {/* Main Panel */}
      <div className="zentra-card overflow-hidden">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between p-4 gap-6 border-b border-gray-100">
          <div className="flex gap-1 overflow-x-auto pb-2 xl:pb-0 scrollbar-hide">
            {accountTypes.map(tab => (
              <button 
                key={tab} 
                className={`text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl transition-all border-none cursor-pointer shrink-0 ${activeTab === tab ? 'bg-blue-50 text-blue-600 shadow-sm font-bold' : 'text-gray-400 hover:text-gray-600 hover:bg-white'}`} 
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <div className="relative group max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
              <input type="text" placeholder="Search accounts..." className="bg-white border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:ring-1 focus:ring-brand-500 outline-none w-64 transition-all" />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th>Code & Account Name</th>
                <th>Category</th>
                <th>Sub-Type</th>
                <th className="text-right">Balance</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map(acc => (
                <tr key={acc.code} className="hover:bg-gray-50 transition-colors">
                  <td>
                    <div className="flex items-center gap-4">
                      <div className="w-9 h-9 rounded-lg bg-white border border-gray-100 flex items-center justify-center text-gray-400 font-bold text-[10px]">
                        {acc.code}
                      </div>
                      <span className="text-sm font-bold text-gray-900 tracking-tight">{acc.name}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                       {acc.type === 'Assets' || acc.type === 'Bank' ? <TrendingUp size={12} className="text-green-600" /> : <TrendingDown size={12} className="text-gray-400" />}
                       <span className="text-[10px] font-bold text-gray-700 uppercase tracking-widest">{acc.type}</span>
                    </div>
                  </td>
                  <td>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter bg-white px-2 py-1 rounded-lg">{acc.subType}</span>
                  </td>
                  <td className="text-right">
                    <span className="text-sm font-black text-gray-900">{acc.balance}</span>
                  </td>
                  <td className="text-right">
                    <button className="p-2 text-gray-400 hover:text-gray-900 bg-transparent border-none cursor-pointer"><MoreVertical size={16} /></button>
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

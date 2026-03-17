import { useState } from 'react'
import { Plus, Search, Filter, MoreVertical, FileText, Send, XCircle, CheckCircle2, Clock, Ban } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const quotes = [
  { id: 'QT-1015', date: '14 Mar 2026', client: 'Alpha Industries', amount: '₹1,50,000', status: 'Accepted' },
  { id: 'QT-1014', date: '12 Mar 2026', client: 'Omega Corp', amount: '₹85,000', status: 'Sent' },
  { id: 'QT-1013', date: '08 Mar 2026', client: 'Zeta LLC', amount: '₹42,000', status: 'Declined' },
  { id: 'QT-1012', date: '05 Mar 2026', client: 'Stark Ind.', amount: '₹2,10,000', status: 'Invoiced' },
  { id: 'QT-1011', date: '01 Mar 2026', client: 'Wayne Ent.', amount: '₹60,000', status: 'Expired' },
]

const tabs = ['All', 'Draft', 'Sent', 'Declined', 'Accepted', 'Cancelled', 'Invoiced', 'Expired']

export function QuotesList() {
  const [activeTab, setActiveTab] = useState('All')
  const navigate = useNavigate()

  return (
    <div className="space-y-6 max-w-[1200px]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-gray-100 pb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Quotes / Estimates</h1>
          <p className="text-[13px] text-gray-500 mt-1">Send estimates to customers and convert winning quotes to invoices</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2 text-xs font-bold" onClick={() => navigate('/sales/quotes/new')}><Plus size={14} /> New Quote</button>
        </div>
      </div>

      <div className="zentra-card">
        <div className="p-4 border-b border-gray-100 flex flex-wrap gap-4 items-center justify-between bg-gray-50 rounded-t-xl">
          <div className="tabs flex-wrap">
            {tabs.map(tab => (
              <button 
                key={tab} 
                className={`tab ${activeTab === tab ? 'bg-blue-50 text-blue-600 shadow-sm font-bold' : ''}`} 
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-2.5 text-gray-500" />
              <input type="text" placeholder="Search quotes..." className="input pl-8 py-1.5 w-[220px]" />
            </div>
            <button className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm py-1.5 px-3"><Filter size={14} /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th>Quote #</th>
                <th>Quote Date</th>
                <th>Client Name</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map(qt => (
                <tr key={qt.id} className="card-hover">
                   <td className="font-mono text-[var(--color-secondary)] font-semibold text-[13px]">{qt.id}</td>
                   <td className="text-[12px]">{qt.date}</td>
                   <td className="font-medium text-[13px]">{qt.client}</td>
                   <td className="font-semibold">{qt.amount}</td>
                   <td>
                     <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                         qt.status === 'Accepted' || qt.status === 'Invoiced' ? 'bg-green-50 text-green-700' :
                         qt.status === 'Declined' || qt.status === 'Cancelled' ? 'bg-red-50 text-red-700' :
                         qt.status === 'Draft' ? 'bg-gray-100 text-gray-500' :
                         qt.status === 'Sent' ? 'bg-[#0ea5e915] text-[#0ea5e9]' :
                         'bg-amber-50 text-amber-700'
                     }`}>
                       {qt.status === 'Accepted' ? <CheckCircle2 size={12}/> : 
                        qt.status === 'Declined' ? <XCircle size={12}/> :
                        qt.status === 'Invoiced' ? <FileText size={12}/> :
                        qt.status === 'Sent' ? <Send size={12}/> :
                        qt.status === 'Expired' ? <Clock size={12}/> :
                        <Ban size={12}/>}
                       {qt.status}
                     </span>
                   </td>
                   <td className="text-right">
                     <button className="p-1.5 text-gray-500 hover:text-[var(--color-text)] transition-colors cursor-pointer bg-transparent border-none">
                       <MoreVertical size={16} />
                     </button>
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

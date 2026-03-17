import { useState } from 'react'
import { Plus, Search, Filter, MoreVertical, FileText, DownloadCloud, Clock, AlertCircle, CheckCircle2 } from 'lucide-react'

const rfqs = [
  { id: 'RFQ-5012', date: '14 Mar 2026', vendor: 'Multiple Vendors', amount: '₹12,45,000', status: 'Sent', deadline: '25 Mar 2026' },
  { id: 'RFQ-5011', date: '12 Mar 2026', vendor: 'Office Depot', amount: '₹1,15,000', status: 'Draft', deadline: 'TBD' },
  { id: 'RFQ-5010', date: '08 Mar 2026', vendor: 'Tech Solutions', amount: '₹42,000', status: 'Closed', deadline: '15 Mar 2026' },
  { id: 'RFQ-5009', date: '05 Mar 2026', vendor: 'Global Logistics', amount: '₹3,50,000', status: 'Awarded', deadline: '10 Mar 2026' },
  { id: 'RFQ-5008', date: '01 Mar 2026', vendor: 'Creative Agency', amount: '₹1,20,000', status: 'Draft', deadline: 'N/A' },
]

const tabs = ['All', 'Draft', 'Sent', 'Closed', 'Awarded']

export function RFQList() {
  const [activeTab, setActiveTab] = useState('All')

  return (
    <div className="space-y-6 animate-fade-in text-gray-900">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Request for Quotes</h1>
          <p className="text-gray-500 text-sm mt-1">Request pricing information from vendors before making a purchase.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2">
            <DownloadCloud size={14} /> Export
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
            <Plus size={14} /> New RFQ
          </button>
        </div>
      </div>

      <div className="zentra-card">
        <div className="p-4 border-b border-gray-100 flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-gray-50/50 rounded-t-2xl">
          <div className="flex gap-1 overflow-x-auto pb-2 xl:pb-0 scrollbar-hide">
            {tabs.map(tab => (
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
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
              <input type="text" placeholder="Search RFQs..." className="bg-white border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:ring-1 focus:ring-blue-500 outline-none w-64 transition-all" />
            </div>
            <button className="p-2 bg-white hover:bg-gray-50 text-gray-400 rounded-xl border border-gray-200 transition-colors cursor-pointer"><Filter size={16} /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/30">
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">RFQ Details</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Deadline</th>
                <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">Estimated Value</th>
                <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rfqs.map(rfq => (
                <tr key={rfq.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 border border-orange-100">
                        <FileText size={18} />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-900 tracking-tight">{rfq.id}</span>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter mt-1">{rfq.vendor} • {rfq.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                      rfq.status === 'Awarded' ? 'bg-green-50 text-green-700 border-green-100' :
                      rfq.status === 'Closed' ? 'bg-red-50 text-red-700 border-red-100' :
                      rfq.status === 'Sent' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                      'bg-gray-50 text-gray-600 border-gray-200'
                    }`}>
                       {rfq.status === 'Awarded' ? <CheckCircle2 size={12}/> : 
                        rfq.status === 'Closed' ? <AlertCircle size={12}/> :
                        <Clock size={12}/>}
                       {rfq.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-500">{rfq.deadline}</td>
                  <td className="px-6 py-4 text-right text-base font-black text-gray-900">
                    {rfq.amount}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-2 text-gray-400 hover:text-gray-900 bg-transparent border-none cursor-pointer"><MoreVertical size={16} /></button>
                    </div>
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

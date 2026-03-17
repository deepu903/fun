import { useState } from 'react'
import { Plus, Search, Filter, MoreVertical, FileText, DownloadCloud, Clock, AlertCircle, CheckCircle2 } from 'lucide-react'

const orders = [
  { id: 'PO-3012', date: '14 Mar 2026', vendor: 'Dell Technologies', amount: '₹2,45,000', status: 'Approved', deliveryDate: '25 Mar 2026' },
  { id: 'PO-3011', date: '12 Mar 2026', vendor: 'HP Enterprise', amount: '₹1,15,000', status: 'Draft', deliveryDate: 'TBD' },
  { id: 'PO-3010', date: '08 Mar 2026', vendor: 'Microsoft India', amount: '₹42,000', status: 'Sent', deliveryDate: '15 Mar 2026' },
  { id: 'PO-3009', date: '05 Mar 2026', vendor: 'Cisco Systems', amount: '₹3,50,000', status: 'Received', deliveryDate: '10 Mar 2026' },
  { id: 'PO-3008', date: '01 Mar 2026', vendor: 'Lenovo Group', amount: '₹1,20,000', status: 'Cancelled', deliveryDate: 'N/A' },
]

const tabs = ['All', 'Draft', 'Pending Approval', 'Sent', 'Approved', 'Received', 'Cancelled']

export function PurchaseOrdersList() {
  const [activeTab, setActiveTab] = useState('All')

  const getStatusStyle = (status: string) => {
    switch(status.toLowerCase()) {
      case 'received': return 'bg-green-50 text-green-700 border-green-100'
      case 'cancelled': return 'bg-red-50 text-red-700 border-red-100'
      case 'sent': return 'bg-blue-50 text-blue-700 border-blue-100'
      case 'approved': return 'bg-emerald-50 text-emerald-700 border-emerald-100'
      default: return 'bg-gray-100 text-gray-600 border-gray-200'
    }
  }

  return (
    <div className="space-y-6 animate-fade-in text-gray-900">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Purchase Orders</h1>
          <p className="text-gray-500 text-sm mt-1">Authorized orders sent to vendors for goods and services.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2">
            <DownloadCloud size={14} /> Export
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
            <Plus size={14} /> New Purchase Order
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
              <input type="text" placeholder="Search orders..." className="bg-white border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:ring-1 focus:ring-blue-500 outline-none w-64 transition-all" />
            </div>
            <button className="p-2 bg-white hover:bg-gray-50 text-gray-400 rounded-xl border border-gray-200 transition-colors cursor-pointer"><Filter size={16} /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/30">
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Order Details</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Delivery</th>
                <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-400 flex items-center justify-center shrink-0">
                        <FileText size={18} />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-900 tracking-tight">{order.id}</span>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter mt-1">{order.vendor} • {order.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusStyle(order.status)}`}>
                       {order.status === 'Received' ? <CheckCircle2 size={12}/> : 
                        order.status === 'Cancelled' ? <AlertCircle size={12}/> :
                        <Clock size={12}/>}
                       {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-500">{order.deliveryDate}</td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-base font-black text-gray-900">{order.amount}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-[10px] font-bold text-gray-500 hover:text-gray-900 rounded-lg transition-all border-none cursor-pointer">View</button>
                      <button className="p-2 text-gray-400 hover:text-gray-900 bg-transparent border-none cursor-pointer"><MoreVertical size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/30">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Showing 5 of 42 results</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-gray-200 text-[10px] font-bold text-gray-500 rounded-xl hover:bg-gray-50 disabled:opacity-50 cursor-pointer transition-all shadow-sm">Previous</button>
            <button className="px-4 py-2 bg-blue-600 text-[10px] font-bold text-white rounded-xl shadow-sm cursor-pointer hover:bg-blue-700 transition-all">Next Page</button>
          </div>
        </div>
      </div>
    </div>
  )
}

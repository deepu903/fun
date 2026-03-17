import { useState } from 'react'
import { Plus, Search, Filter, MoreVertical, Package, DownloadCloud, AlertCircle, ShoppingBag } from 'lucide-react'

const items = [
  { id: 'ITM-001', name: 'MacBook Pro M3', sku: 'LAP-MBP-14', category: 'Electronics', price: '₹1,69,900', stock: 12, status: 'In Stock' },
  { id: 'ITM-002', name: 'Dell UltraSharp 27', sku: 'MON-DL-27', category: 'Electronics', price: '₹45,000', stock: 8, status: 'Low Stock' },
  { id: 'ITM-003', name: 'Herman Miller Aeron', sku: 'FUR-HM-AER', category: 'Furniture', price: '₹1,25,000', stock: 0, status: 'Out of Stock' },
  { id: 'ITM-004', name: 'Logitech MX Master 3S', sku: 'ACC-LOG-MX', category: 'Accessories', price: '₹9,500', stock: 45, status: 'In Stock' },
  { id: 'ITM-005', name: 'Keychron Q1 Pro', sku: 'ACC-KEY-Q1', category: 'Accessories', price: '₹18,900', stock: 15, status: 'In Stock' },
]

const tabs = ['All', 'In Stock', 'Low Stock', 'Out of Stock', 'Services']

export function MenuItems() {
  const [activeTab, setActiveTab] = useState('All')

  return (
    <div className="space-y-6 animate-fade-in text-gray-900">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Items & Services</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your product catalog, inventory levels, and service masters.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2">
            <DownloadCloud size={14} /> Export
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
            <Plus size={14} /> New Item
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
              <input type="text" placeholder="Search items..." className="bg-white border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:ring-1 focus:ring-blue-500 outline-none w-64 transition-all" />
            </div>
            <button className="p-2 bg-white hover:bg-gray-50 text-gray-400 rounded-xl border border-gray-200 transition-colors cursor-pointer"><Filter size={16} /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/30">
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Item Details</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Category</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Stock Status</th>
                <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">Price</th>
                <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                        <ShoppingBag size={18} />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-900 tracking-tight">{item.name}</span>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter mt-1">SKU: {item.sku} • {item.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-gray-100 text-gray-600">
                       {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold ${
                        item.status === 'In Stock' ? 'text-green-600' :
                        item.status === 'Low Stock' ? 'text-amber-600' :
                        'text-red-600'
                      }`}>
                         {item.status === 'In Stock' ? <Plus size={11}/> : 
                          item.status === 'Low Stock' ? <AlertCircle size={11}/> :
                          <Package size={11}/>}
                         {item.status} ({item.stock})
                      </span>
                      <div className="w-24 h-1 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            item.status === 'In Stock' ? 'bg-green-500' :
                            item.status === 'Low Stock' ? 'bg-amber-500' :
                            'bg-red-500'
                          }`} 
                          style={{ width: `${Math.min((item.stock / 50) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-base font-black text-gray-900">
                    {item.price}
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
        
        <div className="p-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/30">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Showing {items.length} of 480 items</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-gray-200 text-[10px] font-bold text-gray-500 rounded-xl hover:bg-gray-50 transition-all shadow-sm">Previous</button>
            <button className="px-4 py-2 bg-blue-600 text-[10px] font-bold text-white rounded-xl shadow-sm hover:bg-blue-700 transition-all">Next Page</button>
          </div>
        </div>
      </div>
    </div>
  )
}

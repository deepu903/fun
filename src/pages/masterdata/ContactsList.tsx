import { useState } from 'react'
import { Plus, Search, Filter, MoreVertical, Mail, Phone, DownloadCloud } from 'lucide-react'

const contacts = [
  { id: 'CON-001', name: 'Alex Rivers', email: 'alex@acme.com', phone: '+91 98765 43210', type: 'Customer', status: 'Active', balance: '₹42,000' },
  { id: 'CON-002', name: 'Sarah Chen', email: 'sarah@globex.io', phone: '+91 87654 32109', type: 'Vendor', status: 'Active', balance: '₹18,500' },
  { id: 'CON-003', name: 'Marcus Wright', email: 'marcus@stark.com', phone: '+91 76543 21098', type: 'Customer', status: 'Inactive', balance: '₹0' },
  { id: 'CON-004', name: 'Elena Gilbert', email: 'elena@wayne.ent', phone: '+91 65432 10987', type: 'Customer', status: 'Active', balance: '₹92,000' },
  { id: 'CON-005', name: 'Jonathan Crane', email: 'crane@scarecrow.biz', phone: '+91 54321 09876', type: 'Vendor', status: 'Active', balance: '₹12,400' },
]

const tabs = ['All', 'Customers', 'Vendors', 'Inactive']

export function ContactsList() {
  const [activeTab, setActiveTab] = useState('All')

  return (
    <div className="space-y-6 animate-fade-in text-gray-900">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Contacts</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your relationships with customers, vendors, and partners.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2">
            <DownloadCloud size={14} /> Export
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
            <Plus size={14} /> New Contact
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
              <input type="text" placeholder="Search contacts..." className="bg-white border border-gray-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:ring-1 focus:ring-blue-500 outline-none w-64 transition-all" />
            </div>
            <button className="p-2 bg-white hover:bg-gray-50 text-gray-400 rounded-xl border border-gray-200 transition-colors cursor-pointer"><Filter size={16} /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/30">
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Contact Details</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">Balance</th>
                <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {contacts.map(contact => (
                <tr key={contact.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100 font-bold">
                        {contact.name.charAt(0)}
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-900 tracking-tight">{contact.name}</span>
                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="text-[10px] text-gray-400 flex items-center gap-1"><Mail size={10}/> {contact.email}</span>
                          <span className="text-[10px] text-gray-400 flex items-center gap-1"><Phone size={10}/> {contact.phone}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${contact.type === 'Customer' ? 'bg-indigo-50 text-indigo-700' : 'bg-orange-50 text-orange-700'}`}>
                       {contact.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-500">
                     <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${contact.status === 'Active' ? 'text-green-600' : 'text-gray-400'}`}>
                       {contact.status === 'Active' && <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>}
                       {contact.status}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right text-base font-black text-gray-900">
                    {contact.balance}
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
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Showing {contacts.length} of 1,240 contacts</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-gray-200 text-[10px] font-bold text-gray-500 rounded-xl hover:bg-gray-50 transition-all shadow-sm">Previous</button>
            <button className="px-4 py-2 bg-blue-600 text-[10px] font-bold text-white rounded-xl shadow-sm hover:bg-blue-700 transition-all">Next Page</button>
          </div>
        </div>
      </div>
    </div>
  )
}

import { Search, Filter, MoreVertical, CreditCard, DownloadCloud } from 'lucide-react'

const payments = [
  { id: 'PM-2004', date: '15 Mar 2026', vendor: 'Dell Tech', amount: '₹2,45,000', method: 'Bank Transfer', status: 'Success' },
  { id: 'PM-2003', date: '12 Mar 2026', vendor: 'HP Enterprise', amount: '₹1,15,000', method: 'Corporate Card', status: 'Success' },
  { id: 'PM-2002', date: '10 Mar 2026', vendor: 'Microsoft', amount: '₹42,000', method: 'Bank Transfer', status: 'Success' },
  { id: 'PM-2001', date: '08 Mar 2026', vendor: 'Cisco', amount: '₹3,50,000', method: 'Bank Transfer', status: 'Success' },
  { id: 'PM-2000', date: '05 Mar 2026', vendor: 'Lenovo', amount: '₹1,20,000', method: 'Corporate Card', status: 'Success' },
]

export function PaymentsMade() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black text-(--text-primary) tracking-tight">
            Payments <span className="text-(--brand-color)">Made</span>
          </h1>
          <p className="text-(--text-secondary) mt-2 font-medium">Track and reconcile all outgoing payments to vendors.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary">
            <DownloadCloud size={16} /> Export
          </button>
        </div>
      </div>

      <div className="premium-card p-0 overflow-hidden">
        <div className="p-6 border-b border-(--border-color) flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-(--bg-secondary)">
          <div className="flex gap-1 overflow-x-auto pb-2 xl:pb-0 scrollbar-hide">
             <button className="text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-xl bg-(--brand-color) text-white shadow-lg">All Payments</button>
          </div>
          <div className="flex gap-3">
            <div className="relative group w-full sm:w-64">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-(--text-tertiary) group-focus-within:text-(--brand-color) transition-colors" />
              <input type="text" placeholder="Search payments..." className="w-full bg-(--bg-tertiary) border border-(--border-color) rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-(--brand-color) outline-none transition-all text-(--text-primary)" />
            </div>
            <button className="p-2.5 bg-(--bg-tertiary) hover:bg-(--bg-secondary) text-(--text-secondary) rounded-xl border border-(--border-color) cursor-pointer transition-all"><Filter size={18} /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Payment Details</th>
                <th>Vendor</th>
                <th>Method</th>
                <th className="text-right">Amount</th>
                <th className="text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(pay => (
                <tr key={pay.id}>
                  <td>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                        <CreditCard size={18} />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-(--text-primary)">{pay.id}</span>
                        <p className="text-[10px] font-bold text-(--text-tertiary) uppercase tracking-widest mt-0.5">{pay.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-sm font-bold text-(--text-primary)">{pay.vendor}</td>
                  <td><span className="text-[10px] font-bold text-(--text-secondary) bg-(--bg-tertiary) px-2.5 py-1 rounded-lg uppercase tracking-wider">{pay.method}</span></td>
                  <td className="text-right font-black text-(--text-primary)">
                    {pay.amount}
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

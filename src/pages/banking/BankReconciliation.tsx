import { useState } from 'react'
import { Calendar, ChevronDown, CheckCircle2, AlertTriangle, ArrowRightLeft } from 'lucide-react'

const transactions = [
  { id: 1, date: '12 Mar 2026', description: 'AWS Subscription', amount: '₹8,500', bookBalance: '₹8,500', status: 'matched' },
  { id: 2, date: '15 Mar 2026', description: 'Client Payment - Acme Corp', amount: '₹1,25,000', bookBalance: '₹1,25,000', status: 'matched' },
  { id: 3, date: '16 Mar 2026', description: 'Office Supplies - Amazon', amount: '₹12,400', bookBalance: '₹0', status: 'unmatched' },
  { id: 4, date: '17 Mar 2026', description: 'Employee Meal Reimb.', amount: '₹2,100', bookBalance: '₹0', status: 'unmatched' },
]

export function BankReconciliation() {
  const [selectedAcc] = useState('HDFC Current Account')
  const [period] = useState('March 2026')

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black text-(--text-primary) tracking-tight">
            Bank <span className="text-(--brand-color)">Reconciliation</span>
          </h1>
          <p className="text-(--text-secondary) mt-2 font-medium">Match your records with bank statements in real-time.</p>
        </div>
        <div className="flex gap-3">
           <button className="btn-secondary">
             {selectedAcc} <ChevronDown size={14} />
           </button>
           <button className="btn-secondary">
             <Calendar size={14} /> {period}
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Statement Balance', value: '₹3,45,000', color: 'text-(--brand-color)' },
          { label: 'HelloBook Balance', value: '₹3,30,500', color: 'text-(--text-primary)' },
          { label: 'Difference', value: '₹14,500', color: 'text-rose-500', isWarning: true },
        ].map(stat => (
          <div key={stat.label} className="premium-card flex flex-col justify-center">
            <p className="text-[10px] font-bold text-(--text-tertiary) uppercase tracking-widest mb-2">{stat.label}</p>
            <h3 className={`text-3xl font-black ${stat.color}`}>{stat.value}</h3>
            {stat.isWarning && <p className="text-[10px] text-rose-500 font-bold mt-2 flex items-center gap-1.5"><AlertTriangle size={14}/> Needs Attention</p>}
          </div>
        ))}
      </div>

      <div className="premium-card p-0 overflow-hidden">
        <div className="p-6 border-b border-(--border-color) flex justify-between items-center bg-(--bg-secondary)">
          <h3 className="text-sm font-bold text-(--text-primary) uppercase tracking-widest">Statement Lines</h3>
          <button className="btn-primary py-2 text-xs">
            Auto Match All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Status</th>
                <th className="pr-6">Ledger</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td className="text-(--text-secondary) font-medium">{t.date}</td>
                  <td className="font-bold text-(--text-primary)">{t.description}</td>
                  <td className="font-black text-(--text-primary)">{t.amount}</td>
                  <td>
                    {t.status === 'matched' ? 
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">
                        <CheckCircle2 size={12}/> Matched
                      </span> :
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-amber-500/10 text-amber-500 uppercase tracking-wider">
                        <AlertTriangle size={12}/> Unmatched
                      </span>
                    }
                  </td>
                  <td className="pr-6">
                    {t.status === 'matched' ? (
                      <div className="flex items-center gap-2 text-(--text-tertiary) text-xs font-bold uppercase tracking-widest">
                        <ArrowRightLeft size={14} className="text-(--brand-color)"/> Confirmed
                      </div>
                    ) : (
                      <button className="text-xs font-bold text-(--brand-color) hover:underline border-none bg-transparent cursor-pointer">Find Match</button>
                    )}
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


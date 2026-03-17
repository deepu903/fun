import { 
  TrendingUp, 
  DollarSign, 
  Wallet, 
  CreditCard, 
  Filter,
  Download,
  Banknote,
  ShoppingCart,
  Receipt,
  CheckCircle2,
  ArrowRight,
  LayoutGrid
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

const cashFlowData = [
  { month: 'Oct', income: 45000, forecast: 31000 },
  { month: 'Nov', income: 52000, forecast: 34000 },
  { month: 'Dec', income: 48000, forecast: 30000 },
  { month: 'Jan', income: 61000, forecast: 37000 },
  { month: 'Feb', income: 58000, forecast: 39000 },
  { month: 'Mar', income: 72000, forecast: 41000 },
  { month: 'Apr', forecast: 75000 },
  { month: 'May', forecast: 78000 },
]

export function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Section: Greeting & Quick Actions */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-(--text-primary) tracking-tight flex items-center gap-2">
            Hi, xyz! 👋
          </h1>
          <p className="text-(--text-secondary) mt-1 text-sm font-medium">Welcome back to your financial dashboard.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary">
             <Filter size={14} /> <span className="hidden sm:inline">All Time</span>
          </button>
          <button className="btn-primary">
             <Download size={14} /> <span className="hidden sm:inline">Export Report</span>
          </button>
        </div>
      </div>

      {/* Get Started Section */}
      <div className="premium-card bg-linear-to-br from-blue-600 to-indigo-700 border-none relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="relative z-10">
          <h3 className="text-lg font-bold mb-1">Get Started</h3>
          <p className="text-blue-100 text-xs mb-5 font-medium">Complete these tasks to set up your accounting system.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { icon: Banknote, label: 'Add Bank', desc: 'Connect for tracking', color: 'bg-white/20' },
              { icon: ShoppingCart, label: 'Add Purchases', desc: 'Record expenses', color: 'bg-white/20' },
              { icon: Receipt, label: 'Create Invoice', desc: 'Generate bills', color: 'bg-white/20' },
            ].map((task, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-all cursor-pointer group">
                  <div className={`w-10 h-10 rounded-lg ${task.color} text-white flex items-center justify-center shrink-0`}>
                    <task.icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold leading-none">{task.label}</p>
                    <p className="text-[10px] text-blue-100 mt-1 font-medium truncate">{task.desc}</p>
                  </div>
                  <ArrowRight size={14} className="ml-auto text-white/40 group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Income', value: '₹0.00', sub: 'Revenue', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Total Expenses', value: '₹0.00', sub: 'Costs', icon: CreditCard, color: 'text-rose-500', bg: 'bg-rose-500/10' },
          { label: 'Cash Balance', value: '₹0.00', sub: 'Liquid', icon: Wallet, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Net Profit', value: '₹0.00', sub: 'Difference', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-500/10' },
        ].map((kpi, i) => (
          <div key={i} className="premium-card">
            <div className="flex justify-between items-start mb-3">
              <div className={`p-2 rounded-lg ${kpi.bg} ${kpi.color}`}>
                <kpi.icon size={16} />
              </div>
            </div>
            <p className="text-[10px] font-bold text-(--text-tertiary) uppercase tracking-widest">{kpi.label}</p>
            <h4 className="text-xl font-extrabold text-(--text-primary) mt-1">{kpi.value}</h4>
          </div>
        ))}
      </div>

      {/* Bottom Grid: Insights & Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="premium-card">
            <div className="flex justify-between items-center mb-6">
               <div>
                 <h3 className="text-sm font-bold uppercase tracking-wider">Predictive Cash Flow</h3>
                 <p className="text-[10px] text-(--text-tertiary) font-bold mt-1 uppercase tracking-tight">Projected patterns</p>
               </div>
               <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider">
                 <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Actual</div>
                 <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full border-2 border-dashed border-slate-400"></span> Forecast</div>
               </div>
            </div>
            <div className="h-[240px]">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={cashFlowData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.5} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: 'var(--text-tertiary)', fontSize: 10, fontWeight: 700}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-tertiary)', fontSize: 10, fontWeight: 700}} />
                    <Tooltip contentStyle={{ background: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '12px' }} />
                    <Area type="monotone" dataKey="income" stroke="var(--brand-color)" fill="var(--brand-color)" fillOpacity={0.05} strokeWidth={2} />
                    <Area type="monotone" dataKey="forecast" stroke="var(--text-tertiary)" strokeDasharray="5 5" fill="transparent" strokeWidth={1.5} />
                 </AreaChart>
               </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="premium-card border-none bg-(--brand-color) text-white overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 blur-2xl"></div>
             <h3 className="text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                <LayoutGrid size={14} /> AI Matches
             </h3>
             <div className="flex flex-col items-center justify-center py-6 text-center">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
                   <CheckCircle2 size={24} />
                </div>
                <p className="text-sm font-bold">No Transactions</p>
                <p className="text-[10px] opacity-70 mt-1 font-medium">Import data to see AI matches</p>
             </div>
          </div>

          <div className="premium-card">
             <h3 className="text-xs font-bold uppercase tracking-widest mb-5">Benchmarks</h3>
             <div className="space-y-4">
                {[
                  { label: 'Marketing', you: 15, ind: 12 },
                  { label: 'SaaS', you: 8, ind: 10 },
                  { label: 'Payroll', you: 45, ind: 40 },
                ].map((item, i) => (
                   <div key={i}>
                      <div className="flex justify-between text-[11px] font-bold mb-1.5 uppercase tracking-tighter">
                         <span className="text-(--text-secondary)">{item.label}</span>
                         <span className="text-(--brand-color)">You: {item.you}%</span>
                      </div>
                      <div className="h-1 w-full bg-(--bg-tertiary) rounded-full">
                         <div style={{ width: `${item.you}%` }} className="h-full bg-(--brand-color) rounded-full"></div>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}


import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Landmark, 
  ArrowLeftRight, 
  Receipt, 
  FileText, 
  Repeat, 
  CreditCard, 
  ShoppingCart, 
  ClipboardList, 
  MessageSquareQuote, 
  Wallet, 
  BookOpen, 
  Users, 
  Package, 
  Percent, 
  BookMarked, 
  FileCheck, 
  Scale, 
  ArrowRightLeft, 
  PieChart, 
  Bell, 
  BarChart3, 
  ChevronDown, 
  Sparkles,
  ChevronLeft
} from 'lucide-react'
import { useState } from 'react'

const navSections = [
  {
    label: 'Overview', items: [
      { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '#', icon: Sparkles, label: 'AI Assistant', onClick: () => document.getElementById('ai-chatbot-toggle')?.click() },
    ]
  },
  {
    label: 'Banking', items: [
      { to: '/banking/bank-cash', icon: Landmark, label: 'Bank & Cash' },
      { to: '/banking/reconciliation', icon: ArrowLeftRight, label: 'Reconciliation' },
    ]
  },
  {
    label: 'Sales', items: [
      { to: '/sales/receipts', icon: Receipt, label: 'Sales Receipts' },
      { to: '/sales/quotes', icon: FileText, label: 'Quotes' },
      { to: '/sales/delivery-challans', icon: ClipboardList, label: 'Delivery Challans' },
      { to: '/sales/recurring-invoices', icon: Repeat, label: 'Recurring Invoices' },
      { to: '/sales/payments', icon: CreditCard, label: 'Payments Received' },
    ]
  },
  {
    label: 'Purchases', items: [
      { to: '/purchases/bills', icon: ShoppingCart, label: 'Bills' },
      { to: '/purchases/orders', icon: ClipboardList, label: 'Purchase Orders' },
      { to: '/purchases/rfq', icon: MessageSquareQuote, label: 'Request for Quotes' },
      { to: '/purchases/payments', icon: Wallet, label: 'Payments Made' },
    ]
  },
  {
    label: 'Master Data', items: [
      { to: '/master/chart-of-accounts', icon: BookOpen, label: 'Chart of Accounts' },
      { to: '/master/contacts', icon: Users, label: 'Contacts' },
      { to: '/master/items', icon: Package, label: 'Products & Services' },
      { to: '/master/taxes', icon: Percent, label: 'Taxes' },
    ]
  },
  {
    label: 'Accountant', items: [
      { to: '/accountant/journals', icon: BookMarked, label: 'Manual Journals' },
      { to: '/accountant/filing', icon: FileCheck, label: 'Filing & Compliance' },
      { to: '/accountant/tds', icon: Scale, label: 'TDS Management' },
      { to: '/accountant/contra', icon: ArrowRightLeft, label: 'Contra Entry' },
      { to: '/accountant/budget', icon: PieChart, label: 'Budget vs Actual' },
      { to: '/accountant/reminders', icon: Bell, label: 'Payment Reminders' },
    ]
  },
  {
    label: 'Reports', items: [
      { to: '/reports', icon: BarChart3, label: 'Financial Statements' },
    ]
  },
]

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    'Overview': true,
    'Banking': false,
    'Sales': false,
    'Purchases': false,
    'Master Data': false,
    'Accountant': false,
    'Reports': false,
  })

  const toggleSection = (label: string) => {
    setOpenSections(prev => ({ ...prev, [label]: !prev[label] }))
  }

  return (
    <aside className={`relative flex flex-col h-full bg-[#0F172A] text-slate-300 transition-all duration-500 ease-in-out border-r border-slate-800 ${collapsed ? 'w-20' : 'w-72'}`}>
      
      {/* Logo Section */}
      <div className={`h-20 flex items-center ${collapsed ? 'justify-center' : 'px-6'} gap-3`}>
        {!collapsed && (
          <div className="overflow-hidden whitespace-nowrap">
            <h1 className="text-xl font-bold text-white tracking-tight leading-none">Hellobook</h1>
          </div>
        )}
      </div>

      {/* Nav Section */}
      <nav className={`flex-1 overflow-y-auto ${collapsed ? 'px-3' : 'px-4'} py-6 space-y-2 scrollbar-hide`}>
        {navSections.map(section => (
          <div key={section.label} className="pb-2">
            {!collapsed && (
              <button 
                onClick={() => toggleSection(section.label)}
                className="w-full flex items-center justify-between px-4 mb-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest opacity-80 bg-transparent border-none cursor-pointer hover:text-white transition-colors group"
              >
                <span>{section.label}</span>
                <ChevronDown size={12} className={`transition-transform duration-300 ${openSections[section.label] ? 'rotate-0' : '-rotate-90'}`} />
              </button>
            )}
            
            {(collapsed || openSections[section.label]) && (
              <div className="space-y-0.5">
                {section.items.map(item => (
                  <div key={item.to}>
                    {item.onClick ? (
                      <button
                        onClick={item.onClick}
                        className={`group w-full flex items-center ${collapsed ? 'justify-center' : 'px-4'} py-2.5 rounded-xl text-sm transition-all duration-200 bg-transparent border-none cursor-pointer text-slate-400 hover:text-white hover:bg-slate-800/50`}
                      >
                        <item.icon size={20} className="shrink-0 text-slate-500 group-hover:text-slate-300 group-hover:scale-110 transition-transform duration-300" />
                        {!collapsed && <span className="ml-3 truncate">{item.label}</span>}
                      </button>
                    ) : (
                      <NavLink
                        to={item.to}
                        className={({ isActive }) => 
                          `group flex items-center ${collapsed ? 'justify-center' : 'px-4'} py-2.5 rounded-xl text-sm transition-all duration-200 no-underline relative ${
                            isActive 
                            ? 'bg-blue-600 text-white font-semibold shadow-md' 
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <item.icon size={20} className={`shrink-0 transition-transform duration-300 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300 group-hover:scale-110'}`} />
                            {!collapsed && <span className="ml-3 truncate">{item.label}</span>}
                          </>
                        )}
                      </NavLink>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* User Profile / Collapse Toggle */}
      <div className="p-4 bg-slate-900/50 border-t border-slate-800">
        {!collapsed && (
           <div className="mb-4 p-3 bg-slate-800/50 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">X</div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-bold text-white leading-none">xyz</p>
                <p className="text-[10px] text-slate-500 truncate mt-1">xyz@example.com</p>
              </div>
           </div>
        )}
        <button 
          onClick={onToggle}
          className="flex items-center justify-center w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl transition-all border-none cursor-pointer group"
        >
          <div className={`${collapsed ? '' : 'flex items-center gap-2'}`}>
            <ChevronLeft size={18} className={`transition-transform duration-500 ${collapsed ? 'rotate-180' : 'group-hover:-translate-x-1'}`} />
            {!collapsed && <span className="text-xs font-bold uppercase tracking-wider">Minimize</span>}
          </div>
        </button>
      </div>
    </aside>
  )
}

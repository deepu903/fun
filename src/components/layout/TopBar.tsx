import { useLocation } from 'react-router-dom'
import { 
  Search, 
  Bell, 
  ChevronRight, 
  ChevronDown, 
  Settings, 
  HelpCircle,
  Sun,
  Moon,
  LayoutGrid,
  Home
} from 'lucide-react'

interface TopBarProps {
  onToggleSidebar: () => void
  isDarkMode: boolean
  onToggleTheme: () => void
}

const breadcrumbMap: Record<string, string[]> = {
  '/dashboard': ['Dashboard'],
  '/banking/bank-cash': ['Banking', 'Bank & Cash'],
  '/banking/reconciliation': ['Banking', 'Reconciliation'],
  '/sales/receipts': ['Sales', 'Sales Receipts'],
  '/sales/receipts/new': ['Sales', 'Sales Receipts', 'New Invoice'],
  '/sales/credit-note/new': ['Sales', 'New Credit Note'],
  '/sales/quotes': ['Sales', 'Quotes'],
  '/sales/quotes/new': ['Sales', 'Quotes', 'New Quote'],
  '/sales/delivery-challans': ['Sales', 'Delivery Challans'],
  '/sales/recurring-invoices': ['Sales', 'Recurring Invoices'],
  '/sales/payments': ['Sales', 'Payments Received'],
  '/purchases/bills': ['Purchases', 'Bills'],
  '/purchases/orders': ['Purchases', 'Purchase Orders'],
  '/purchases/rfq': ['Purchases', 'Request for Quotes'],
  '/purchases/payments': ['Purchases', 'Payments Made'],
  '/master/chart-of-accounts': ['Master Data', 'Chart of Accounts'],
  '/master/contacts': ['Master Data', 'Contacts'],
  '/master/items': ['Master Data', 'Products & Services'],
  '/master/taxes': ['Master Data', 'Taxes'],
  '/accountant/journals': ['Accountant', 'Manual Journals'],
  '/accountant/filing': ['Accountant', 'Filing & Compliance'],
  '/accountant/tds': ['Accountant', 'TDS Management'],
  '/accountant/contra': ['Accountant', 'Contra Entry'],
  '/accountant/budget': ['Accountant', 'Budget vs Actual'],
  '/accountant/reminders': ['Accountant', 'Payment Reminders'],
  '/reports': ['Reports'],
}

export function TopBar({ onToggleSidebar, isDarkMode, onToggleTheme }: TopBarProps) {
  const location = useLocation()
  const crumbs = breadcrumbMap[location.pathname] || ['Dashboard']

  return (
    <header className="flex flex-col bg-(--bg-secondary) border-b border-(--border-color) sticky top-0 z-50 transition-colors">
      {/* Top Row */}
      <div className="h-16 flex items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onToggleSidebar} 
            className="p-2 text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-tertiary) rounded-lg transition-all border-none cursor-pointer"
          >
            <LayoutGrid size={20} />
          </button>
          
          <div className="h-8 w-px bg-(--border-color) hidden md:block mx-2"></div>
          
          {/* Pickers */}
          <div className="flex items-center gap-3">
             <button className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 bg-(--bg-tertiary) border border-(--border-color) rounded-xl hover:border-(--brand-color) transition-all cursor-pointer group">
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold shadow-sm">M</div>
                <span className="text-xs font-semibold text-(--text-primary)">My company</span>
                <ChevronDown size={14} className="text-(--text-tertiary) group-hover:text-(--text-primary)" />
             </button>

             <button className="hidden lg:flex items-center gap-2.5 px-3 py-1.5 bg-(--bg-tertiary) border border-(--border-color) rounded-xl hover:border-(--brand-color) transition-all cursor-pointer group">
                <div className="w-6 h-6 rounded-full bg-indigo-500 text-white flex items-center justify-center text-[10px] font-bold shadow-sm">X</div>
                <span className="text-xs font-semibold text-(--text-primary)">xyz</span>
                <ChevronDown size={14} className="text-(--text-tertiary) group-hover:text-(--text-primary)" />
             </button>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-5">
          <div className="hidden md:flex items-center gap-1 pr-4 mr-4 border-r border-(--border-color)">
             <button className="p-2 text-(--text-secondary) hover:text-(--brand-color) transition-colors border-none bg-transparent cursor-pointer"><Search size={18} /></button>
             <button className="p-2 text-(--text-secondary) hover:text-(--brand-color) transition-colors border-none bg-transparent cursor-pointer"><Settings size={18} /></button>
             <button className="p-2 text-(--text-secondary) hover:text-(--brand-color) transition-colors border-none bg-transparent cursor-pointer"><HelpCircle size={18} /></button>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={onToggleTheme}
              className="p-2 text-(--text-secondary) hover:text-(--brand-color) bg-(--bg-tertiary) rounded-xl transition-all border-none cursor-pointer"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="p-2 text-(--text-secondary) hover:text-(--brand-color) bg-(--bg-tertiary) rounded-xl transition-all border-none cursor-pointer relative">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-(--bg-secondary)"></span>
            </button>
            <div className="h-8 w-px bg-(--border-color) mx-2 hidden sm:block"></div>
            <button className="flex items-center gap-2 p-1 pl-2 bg-(--bg-tertiary) border border-(--border-color) rounded-full hover:border-(--brand-color) transition-all cursor-pointer">
              <span className="hidden sm:block text-xs font-bold text-(--text-primary) px-2">Alex</span>
              <div className="w-8 h-8 rounded-full bg-(--brand-color) flex items-center justify-center text-white text-xs font-black">AR</div>
            </button>
          </div>
        </div>
      </div>

      {/* Breadcrumbs Row */}
      <div className="h-10 flex items-center px-6 lg:px-10 bg-(--bg-primary) border-t border-(--border-color) overflow-x-auto scrollbar-hide">
        <Home size={14} className="text-(--text-tertiary) mr-2" />
        <ChevronRight size={12} className="text-(--text-tertiary) mr-2" />
        {crumbs.map((c, i) => (
          <div key={i} className="flex items-center shrink-0">
            {i > 0 && <ChevronRight size={12} className="text-(--text-tertiary) mx-2" />}
            <span className={`text-xs font-medium ${i === crumbs.length - 1 ? 'text-(--text-primary) font-bold' : 'text-(--text-secondary)'}`}>
              {c}
            </span>
          </div>
        ))}
      </div>
    </header>
  )
}



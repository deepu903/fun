import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Sidebar } from './components/layout/Sidebar'
import { TopBar } from './components/layout/TopBar'
import { AIChatbot } from './components/shared/AIChatbot'

// Section 1
import { Dashboard } from './pages/Dashboard'
// Section 2
import { BankCash } from './pages/banking/BankCash'
import { BankReconciliation } from './pages/banking/BankReconciliation'
// Section 3
import { SalesReceipts } from './pages/sales/SalesReceipts'
import { NewSalesReceipt } from './pages/sales/NewSalesReceipt'
import { NewCreditNote } from './pages/sales/NewCreditNote'
import { QuotesList } from './pages/sales/QuotesList'
import { NewQuote } from './pages/sales/NewQuote'
import { DeliveryChallansList } from './pages/sales/DeliveryChallansList'
import { NewDeliveryChallan } from './pages/sales/NewDeliveryChallan'
import { RecurringInvoicesList } from './pages/sales/RecurringInvoicesList'
import { NewRecurringInvoice } from './pages/sales/NewRecurringInvoice'
import { SalesPayments } from './pages/sales/SalesPayments'
// Section 4
import { BillsList } from './pages/purchases/BillsList'
import { PurchaseOrdersList } from './pages/purchases/PurchaseOrdersList'
import { CreatePurchaseOrder } from './pages/purchases/CreatePurchaseOrder'
import { RFQList } from './pages/purchases/RFQList'
import { PaymentsMade } from './pages/purchases/PaymentsMade'
// Section 5
import { ChartOfAccounts } from './pages/masterdata/ChartOfAccounts'
import { ContactsList } from './pages/masterdata/ContactsList'
import { NewContact } from './pages/masterdata/NewContact'
import { MenuItems } from './pages/masterdata/MenuItems'
import { NewItem } from './pages/masterdata/NewItem'
import { Taxes } from './pages/masterdata/Taxes'
// Section 6
import { ManualJournals } from './pages/accountant/ManualJournals'
import { FilingCompliances } from './pages/accountant/FilingCompliances'
import { TDSManagement } from './pages/accountant/TDSManagement'
import { ContraEntry } from './pages/accountant/ContraEntry'
import { BudgetVsActual } from './pages/accountant/BudgetVsActual'
import { PaymentReminders } from './pages/accountant/PaymentReminders'
// Section 7
import { FinancialStatements } from './pages/reports/FinancialStatements'

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Apply theme class to html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  const toggleTheme = () => setIsDarkMode(!isDarkMode)

  return (
    <div className="flex h-screen overflow-hidden bg-(--bg-primary) text-(--text-primary)">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
        <TopBar 
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} 
          isDarkMode={isDarkMode}
          onToggleTheme={toggleTheme}
        />
        
        <main className="flex-1 overflow-y-auto scroll-smooth">
          <div className="p-6 md:p-10 max-w-(--breakpoint-2xl) mx-auto w-full">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/banking/bank-cash" element={<BankCash />} />
            <Route path="/banking/reconciliation" element={<BankReconciliation />} />
            <Route path="/sales/receipts" element={<SalesReceipts />} />
            <Route path="/sales/receipts/new" element={<NewSalesReceipt />} />
            <Route path="/sales/credit-note/new" element={<NewCreditNote />} />
            <Route path="/sales/quotes" element={<QuotesList />} />
            <Route path="/sales/quotes/new" element={<NewQuote />} />
            <Route path="/sales/delivery-challans" element={<DeliveryChallansList />} />
            <Route path="/sales/delivery-challans/new" element={<NewDeliveryChallan />} />
            <Route path="/sales/recurring-invoices" element={<RecurringInvoicesList />} />
            <Route path="/sales/recurring-invoices/new" element={<NewRecurringInvoice />} />
            <Route path="/sales/payments" element={<SalesPayments />} />
            <Route path="/purchases/bills" element={<BillsList />} />
            <Route path="/purchases/orders" element={<PurchaseOrdersList />} />
            <Route path="/purchases/orders/new" element={<CreatePurchaseOrder />} />
            <Route path="/purchases/rfq" element={<RFQList />} />
            <Route path="/purchases/payments" element={<PaymentsMade />} />
            <Route path="/master/chart-of-accounts" element={<ChartOfAccounts />} />
            <Route path="/master/contacts" element={<ContactsList />} />
            <Route path="/master/contacts/new" element={<NewContact />} />
            <Route path="/master/items" element={<MenuItems />} />
            <Route path="/master/items/new" element={<NewItem />} />
            <Route path="/master/taxes" element={<Taxes />} />
            <Route path="/accountant/journals" element={<ManualJournals />} />
            <Route path="/accountant/filing" element={<FilingCompliances />} />
            <Route path="/accountant/tds" element={<TDSManagement />} />
            <Route path="/accountant/contra" element={<ContraEntry />} />
            <Route path="/accountant/budget" element={<BudgetVsActual />} />
            <Route path="/accountant/reminders" element={<PaymentReminders />} />
            <Route path="/reports" element={<FinancialStatements />} />
            </Routes>
          </div>
        </main>
      </div>
      <AIChatbot />
    </div>
  )
}

export default App


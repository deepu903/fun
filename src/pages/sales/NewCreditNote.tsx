import { Link, Save, Search, AlertCircle } from 'lucide-react'

export function NewCreditNote() {
  return (
    <div className="space-y-6 max-w-[1000px] mb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-gray-100 pb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">New Credit Note</h1>
          <p className="text-[13px] text-gray-500 mt-1">Issue a refund or credit against an existing invoice</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm"><Save size={14} /> Save as Draft</button>
          <button className="px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2 text-xs font-bold">Save & Apply</button>
        </div>
      </div>

      <div className="zentra-card p-6 grid grid-cols-1 md:grid-cols-2 gap-6 border-l-4 border-[var(--color-secondary)]">
        <div className="form-group border-b border-gray-100 pb-6 md:col-span-2">
            <h3 className="font-semibold text-[15px] flex inset-0 items-center gap-2 mb-2"><AlertCircle size={16} className="text-[var(--color-secondary)]"/> Linked Invoice</h3>
            <p className="text-[12px] text-gray-500 mb-4">A credit note must be linked to a previously issued invoice</p>
            <div className="relative max-w-lg">
                <Search size={14} className="absolute left-3 top-3.5 text-gray-500 border-r border-gray-100 pr-2" />
                <input type="text" placeholder="Search by Invoice number, customer..." className="input pl-10 h-[42px] py-1.5 w-full text-[13px] font-medium" />
                <button className="px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2 text-xs font-bold absolute right-2 top-1.5 py-1 px-3 h-[30px] rounded"><Link size={12}/> Link</button>
            </div>
        </div>

        <div className="form-group">
          <label className="form-label">Customer Name</label>
          <select className="input bg-gray-50" disabled>
            <option>Select Invoice first...</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Credit Note #</label>
            <input type="text" readOnly value="CN-001" className="input bg-gray-100 text-gray-500" />
        </div>

        <div className="form-group">
          <label className="form-label">Date</label>
          <input type="date" className="input" defaultValue="2026-03-17" />
        </div>

        <div className="form-group">
          <label className="form-label">Reason</label>
           <select className="input">
            <option>Product Return / Defect</option>
            <option>Pricing Dispute Resolution</option>
            <option>Promotional Credit</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div className="zentra-card">
        <div className="p-4 border-b border-gray-100 bg-gray-50 rounded-t-xl">
          <h3 className="font-semibold text-[14px]">Credit Items</h3>
        </div>
        <div className="overflow-x-auto p-0">
          <table className="w-full text-left w-full">
            <thead>
              <tr>
                <th className="w-[45%]">Item Details</th>
                <th className="w-[10%]">Qty</th>
                <th className="w-[15%]">Rate</th>
                <th className="w-[15%]">Tax (%)</th>
                <th className="w-[15%] text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
                <tr className="opacity-50 pointer-events-none">
                  <td colSpan={5} className="py-12 text-center text-[13px] italic text-gray-500">Link an invoice to prepopulate items</td>
                </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="form-group">
            <label className="form-label">Internal Notes</label>
            <textarea className="input min-h-[80px]" placeholder="Reason for issuing credit note..."></textarea>
          </div>
        </div>
        <div className="zentra-card p-5 space-y-3 opacity-50">
           <div className="flex justify-between items-center text-[18px] font-bold">
             <span>Total Credit</span>
             <span className="text-[var(--color-primary-light)]">₹0.00</span>
          </div>
        </div>
      </div>

    </div>
  )
}

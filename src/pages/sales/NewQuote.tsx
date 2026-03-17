import { Save, Send } from 'lucide-react'

export function NewQuote() {
  return (
    <div className="space-y-6 max-w-[1000px] mb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-gray-100 pb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">New Quote</h1>
          <p className="text-[13px] text-gray-500 mt-1">Estimates sent to customers</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm"><Save size={14} /> Save Draft</button>
          <button className="px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2 text-xs font-bold"><Send size={14} /> Save & Send</button>
        </div>
      </div>
      <div className="zentra-card p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="form-group">
          <label className="form-label">Customer Name</label>
          <select className="input bg-gray-50">
            <option>Select Customer...</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Quote #</label>
          <input type="text" defaultValue="QT-1016" className="input bg-gray-100 text-gray-500 border-none" />
        </div>
      </div>
    </div>
  )
}

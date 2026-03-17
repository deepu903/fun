import { Plus, Trash2, Save, Send, Paperclip, Truck, Percent, AlertCircle, ChevronDown, Calendar, User, FileText } from 'lucide-react'

export function NewSalesReceipt() {
  const [items, setItems] = useState([{ id: 1, item: '', qty: 1, rate: 0, tax: 18 }])
  const [shipping, setShipping] = useState(0)
  const [discount, setDiscount] = useState(0)
  const [lateFee, setLateFee] = useState(0)

  const addLine = () => setItems([...items, { id: Date.now(), item: '', qty: 1, rate: 0, tax: 18 }])
  const removeLine = (id: number) => setItems(items.filter(it => it.id !== id))

  const subtotal = items.reduce((acc, it) => acc + (it.qty * it.rate), 0)
  const taxAmount = subtotal * 0.18
  const total = subtotal + taxAmount + Number(shipping) + Number(lateFee) - Number(discount)

  return (
    <div className="space-y-8 animate-fade-in p-2 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <div className="flex items-center gap-2 mb-1">
             <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[9px] font-black uppercase tracking-widest border border-brand-500/20">Sales Module</span>
           </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            New <span className="text-brand-600">Sales Receipt</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">Configure professional invoices with automated tax and fee calculations.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2 text-xs font-bold">
            <Save size={14} /> Save as Draft
          </button>
          <button className="px-4 py-2 bg-blue-600 text-gray-900 border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2 text-xs font-bold shadow-sm">
            <Send size={14} /> Finalize & Send
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Main Form */}
        <div className="xl:col-span-2 space-y-8">
          
          {/* Customer & Details */}
          <div className="zentra-card p-8">
            <div className="flex items-center gap-2 mb-8 border-b border-gray-100 pb-4">
              <User size={18} className="text-brand-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Recipient Details</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex justify-between">
                  Customer <span>Required</span>
                </label>
                <div className="relative group">
                  <select className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-xs text-gray-900 outline-none focus:border-brand-500 transition-all appearance-none cursor-pointer">
                    <option>Select a customer...</option>
                    <option>Acme Corporation (GSTIN: 27AABCA1234F1Z1)</option>
                    <option>Globex Industries</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Invoice Number</label>
                <div className="relative">
                  <FileText size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-xs text-brand-400 font-bold outline-none focus:border-brand-500 transition-all" defaultValue="INV-2024-001" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Issue Date</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="date" className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-xs text-gray-900 outline-none focus:border-brand-500 transition-all" defaultValue="2024-03-17" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Payment Due</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="date" className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-xs text-gray-900 outline-none focus:border-brand-500 transition-all" defaultValue="2024-04-16" />
                </div>
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="zentra-card overflow-hidden">
            <div className="p-6 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Itemized Charges</h3>
              <button onClick={addLine} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-400 hover:text-brand-300 transition-colors bg-transparent border-none cursor-pointer">
                <Plus size={14} /> Add Line
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="px-6 py-4 text-left text-[9px] font-black uppercase text-gray-400 tracking-widest w-[45%]">Item & Description</th>
                    <th className="px-6 py-4 text-center text-[9px] font-black uppercase text-gray-400 tracking-widest w-[12%]">Qty</th>
                    <th className="px-6 py-4 text-right text-[9px] font-black uppercase text-gray-400 tracking-widest w-[18%]">Rate</th>
                    <th className="px-6 py-4 text-right text-[9px] font-black uppercase text-gray-400 tracking-widest w-[20%]">Total</th>
                    <th className="px-6 py-4 w-[5%]"></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it, idx) => (
                    <tr key={it.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors group">
                      <td className="px-6 py-4">
                        <input 
                          type="text" 
                          placeholder="What was provided?" 
                          className="w-full bg-transparent border-none outline-none text-sm font-medium text-gray-900 placeholder:text-slate-600" 
                          onChange={(e) => {
                            const newItems = [...items]
                            newItems[idx].item = e.target.value
                            setItems(newItems)
                          }}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <input 
                          type="number" 
                          className="w-full bg-white border border-gray-100 rounded-lg py-1 px-2 text-center text-sm font-bold text-brand-400 outline-none focus:border-brand-500 transition-all" 
                          value={it.qty}
                          onChange={(e) => {
                            const newItems = [...items]
                            newItems[idx].qty = Number(e.target.value)
                            setItems(newItems)
                          }}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <span className="text-gray-400 text-[10px]">₹</span>
                          <input 
                            type="number" 
                            placeholder="0.00" 
                            className="w-24 bg-transparent border-none outline-none text-sm font-bold text-right text-gray-900" 
                            value={it.rate || ''}
                            onChange={(e) => {
                              const newItems = [...items]
                              newItems[idx].rate = Number(e.target.value)
                              setItems(newItems)
                            }}
                          />
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right font-black text-sm text-gray-900">
                        ₹{(it.qty * it.rate).toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => removeLine(it.id)}
                          className="p-2 text-gray-400 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-all bg-transparent border-none cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Totals & Adjustments Sidebar */}
        <div className="space-y-6">
          
          {/* Summary Card */}
          <div className="zentra-card p-6 bg-linear-to-b from-brand-500/5 to-transparent">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-6">Financial Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-gray-400">Subtotal</span>
                <span className="text-gray-900">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-gray-400">Tax (GST 18%)</span>
                <span className="text-gray-900">₹{taxAmount.toLocaleString()}</span>
              </div>
              
              <div className="h-px bg-white my-2"></div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-brand-500/10 rounded-lg text-brand-400"><Truck size={14} /></div>
                  <div className="flex-1">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-1">Shipping</label>
                    <input type="number" className="bg-transparent border-b border-gray-100 text-xs font-bold text-gray-900 outline-none w-full" value={shipping || ''} onChange={(e) => setShipping(Number(e.target.value))} />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-green-50 rounded-lg text-green-600"><Percent size={14} /></div>
                  <div className="flex-1">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-1">Early Pay Discount</label>
                    <input type="number" className="bg-transparent border-b border-gray-100 text-xs font-bold text-green-600 outline-none w-full" value={discount || ''} onChange={(e) => setDiscount(Number(e.target.value))} />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-rose-500/10 rounded-lg text-red-600"><AlertCircle size={14} /></div>
                  <div className="flex-1">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-1">Late Fee Penalty</label>
                    <input type="number" className="bg-transparent border-b border-gray-100 text-xs font-bold text-red-600 outline-none w-full" value={lateFee || ''} onChange={(e) => setLateFee(Number(e.target.value))} />
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-4 border-t-2 border-brand-500/20">
                <div className="flex justify-between items-end">
                   <span className="text-xs font-black text-brand-400 uppercase tracking-widest">Total Payable</span>
                   <div className="text-right">
                     <p className="text-3xl font-black text-gray-900 leading-none">₹{total.toLocaleString()}</p>
                     <p className="text-[10px] font-bold text-gray-400 mt-2">Inclusive of all taxes</p>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Attachments */}
          <div className="zentra-card p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4 flex justify-between items-center">
              Attachments 
              <span className="text-[9px] bg-white px-2 py-0.5 rounded text-gray-400">Max 10MB</span>
            </h3>
            <div className="border-2 border-dashed border-gray-100 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-brand-500/30 hover:bg-brand-500/5 transition-all text-center group cursor-pointer">
               <div className="p-3 bg-white rounded-full text-gray-400 group-hover:text-brand-400 transition-colors">
                  <Paperclip size={20} />
               </div>
               <p className="text-[10px] font-bold text-gray-500">Drag files here or <span className="text-brand-400">browse</span></p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

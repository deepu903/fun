import { useState, useRef, useEffect } from 'react'
import { MessageSquare, Send, X, Bot, Sparkles, User, Minus, Maximize2 } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your Hellobook AI Assistant. How can I help you with your accounting today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) scrollToBottom()
  }, [messages, isOpen, isTyping])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(input),
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const getBotResponse = (query: string) => {
    const q = query.toLowerCase()
    if (q.includes('balance')) return "Your current cash balance across all accounts is ₹4,44,000. Would you like a breakdown?"
    if (q.includes('invoice')) return "I can help you create an invoice. Just head over to Sales > Sales Receipts and click 'New Receipt'."
    if (q.includes('tax')) return "Your estimated tax liability for this quarter is ₹1.8L. This is based on your current income and expenses."
    if (q.includes('expense')) return "You've recorded ₹5.2L in operating costs this month. The largest category is 'Infrastructure'."
    return "That's a great question! As your AI assistant, I'm still learning the specifics of your records, but I can help you navigate reports or summarize your transactions."
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className={`mb-4 w-[350px] sm:w-[400px] bg-(--bg-secondary) border border-(--border-color) rounded-2xl shadow-2xl flex flex-col transition-all duration-300 origin-bottom-right overflow-hidden ${isMinimized ? 'h-14' : 'h-[500px]'}`}>
          {/* Header */}
          <div className="p-4 bg-linear-to-r from-blue-600 to-indigo-700 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Sparkles size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold">Hellobook AI</h3>
                <p className="text-[10px] text-blue-100 font-medium">Online & Ready</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button 
                onClick={() => setIsMinimized(!isMinimized)} 
                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors border-none bg-transparent text-white cursor-pointer"
              >
                {isMinimized ? <Maximize2 size={16} /> : <Minus size={16} />}
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors border-none bg-transparent text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-(--bg-tertiary)/30 scroll-smooth">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-2xl text-xs font-medium shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-(--brand-color) text-white rounded-tr-none' 
                        : 'bg-(--bg-secondary) text-(--text-primary) border border-(--border-color) rounded-tl-none'
                    }`}>
                      {msg.text}
                      <p className={`text-[8px] mt-1.5 opacity-50 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-(--bg-secondary) border border-(--border-color) p-3 rounded-2xl rounded-tl-none shadow-sm">
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 bg-(--text-tertiary) rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-(--text-tertiary) rounded-full animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-1.5 h-1.5 bg-(--text-tertiary) rounded-full animate-bounce [animation-delay:0.4s]"></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-(--bg-secondary) border-t border-(--border-color)">
                <div className="relative group">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask AI anything..."
                    className="w-full bg-(--bg-tertiary) border border-(--border-color) rounded-xl py-2.5 pl-4 pr-12 text-sm focus:border-(--brand-color) outline-none transition-all text-(--text-primary)"
                  />
                  <button 
                    onClick={handleSend}
                    disabled={!input.trim()}
                    className={`absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center transition-all border-none cursor-pointer ${
                      input.trim() ? 'bg-(--brand-color) text-white shadow-md' : 'text-(--text-tertiary) bg-transparent'
                    }`}
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Toggle Button */}
      <button 
        id="ai-chatbot-toggle"
        onClick={() => {
          setIsOpen(!isOpen)
          setIsMinimized(false)
        }}
        className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 border-none cursor-pointer ${
          isOpen ? 'bg-(--text-primary) text-white rotate-90' : 'bg-linear-to-br from-blue-600 to-indigo-700 text-white'
        }`}
      >
        {isOpen ? <X size={24} /> : <Sparkles size={24} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full border-2 border-(--bg-primary) flex items-center justify-center text-[8px] font-bold">1</span>
        )}
      </button>
    </div>
  )
}

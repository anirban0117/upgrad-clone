import React, { useEffect, useRef, useState } from 'react'

const API_URL = 'http://127.0.0.1:5001/chat'

export default function Chatbot(){
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! I am your Education Advisor. Ask me about programs, careers, or learning paths.' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [temperature, setTemperature] = useState(0.3)
  const feedRef = useRef(null)

  useEffect(()=>{
    feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  const send = async () => {
    if(!input.trim() || loading) return
    const userMsg = { role: 'user', content: input.trim() }
    setMessages(m => [...m, userMsg])
    setInput('')
    setLoading(true)
    try{
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: 'gemini', // or 'openai'
          temperature,
          messages: [...messages, userMsg],
        })
      })
      const data = await res.json()
      setMessages(m => [...m, { role: 'assistant', content: data.reply || 'Sorry, I could not answer that.' }])
    } catch (e){
      setMessages(m => [...m, { role: 'assistant', content: 'Network error. Is the Flask server running?' }])
    } finally {
      setLoading(false)
    }
  }

  const onKey = (e) => {
    if(e.key === 'Enter' && !e.shiftKey){
      e.preventDefault();
      send();
    }
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={()=>setOpen(v=>!v)}
        className="fixed bottom-5 right-5 px-5 py-3 rounded-full bg-brand text-white shadow-soft hover:bg-brand-dark"
      >{open ? 'Close Chat' : 'Ask AI Advisor'}</button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-20 right-5 w-[90vw] sm:w-[380px] h-[520px] bg-white border rounded-2xl shadow-soft flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b font-semibold">Education Chatbot</div>
          <div ref={feedRef} className="flex-1 overflow-auto p-4 space-y-3 bg-gray-50">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
                <div className={
                  'inline-block max-w-[80%] rounded-2xl px-4 py-2 ' +
                  (m.role === 'user' ? 'bg-brand text-white' : 'bg-white border')
                }>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && <div className="text-sm text-gray-500">Thinking…</div>}
          </div>
          <div className="border-t p-3 space-y-2">
            <div className="flex items-center gap-2">
              <textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={onKey}
                className="flex-1 resize-none h-12 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand/40" placeholder="Ask about courses, careers, skills…" />
              <button onClick={send} className="px-4 py-2 rounded-xl bg-brand text-white hover:bg-brand-dark">Send</button>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-600">
              <label>Creativity</label>
              <input type="range" min="0" max="1" step="0.1" value={temperature} onChange={(e)=>setTemperature(parseFloat(e.target.value))} />
              <span>{temperature.toFixed(1)}</span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

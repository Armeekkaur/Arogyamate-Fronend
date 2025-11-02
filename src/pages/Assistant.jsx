import React, { useState } from 'react'
import { AnimatedCard } from '../components/AnimatedCard'


export function Assistant(){
const [q, setQ] = useState('')
const [history, setHistory] = useState([])
const [loading, setLoading] = useState(false)


async function ask(){
if(!q) return
setLoading(true)
// optimistic UI: append user's question
setHistory(h=>[...h, {from:'user', text:q}])
try{
// call backend if exists (placeholder)
const res = await fetch('/api/ask', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({q})})
const json = await res.json()
setHistory(h=>[...h, {from:'bot', text: json.answer || 'I am sorry, unable to answer.'}])
}catch(e){
setHistory(h=>[...h, {from:'bot', text: 'I could not reach the assistant. Please try later.'}])
}
setQ(''); setLoading(false)
}


return (
<div className="space-y-4">
<AnimatedCard>
<h2 className="text-lg font-semibold">AI Assistant</h2>
<div className="mt-3 space-y-2">
<div className="max-h-64 overflow-auto p-2 bg-slate-50 rounded-md">
{history.map((m,i)=> (
<div key={i} className={`p-2 ${m.from==='user'?'text-right':''}`}><span className={`inline-block rounded-md p-2 ${m.from==='user'?'bg-emerald-100':'bg-white'}`}>{m.text}</span></div>
))}
</div>
<div className="flex gap-2">
<input value={q} onChange={e=>setQ(e.target.value)} className="flex-1 p-2 rounded-md border" placeholder="Ask about your report or health" />
<button onClick={ask} className="px-4 py-2 bg-emerald-500 text-white rounded-md" disabled={loading}>{loading? '...' : 'Ask'}</button>
</div>
</div>
</AnimatedCard>
</div>
)
}
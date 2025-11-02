import React, { useState } from 'react'
import { AnimatedCard } from '../components/AnimatedCard'
import Tesseract from 'tesseract.js'


export function Scanner(){
const [processing, setProcessing] = useState(false)
const [progress, setProgress] = useState(0)
const [text, setText] = useState('')


async function handleFile(e){
const file = e.target.files[0]
if(!file) return
setProcessing(true)
setProgress(0)
const worker = Tesseract.createWorker({ logger: m => { if(m.status==='recognizing text') setProgress(Math.round(m.progress*100)) } })
await worker.load(); await worker.loadLanguage('eng'); await worker.initialize('eng')
const { data } = await worker.recognize(file)
await worker.terminate()
setProcessing(false); setText(data.text)
// send to backend if available
try{ await fetch('/api/interpret', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({text:data.text})}) }catch(e){/*ignore*/}
}


return (
<div className="space-y-4">
<AnimatedCard>
<h2 className="text-lg font-semibold">Lab Report Scanner</h2>
<p className="text-sm text-slate-600">Upload a photo or PDF of the lab report</p>
<input type="file" accept="image/*,application/pdf" onChange={handleFile} className="mt-3" />
{processing && <div className="mt-2">Processing {progress}%</div>}
{text && <pre className="mt-3 p-3 bg-slate-50 rounded-md text-sm whitespace-pre-wrap">{text}</pre>}
</AnimatedCard>
</div>
)
}
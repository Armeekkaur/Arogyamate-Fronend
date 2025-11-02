import React, { useState, useEffect } from 'react'
import { AnimatedCard } from '../components/AnimatedCard'
import localforage from 'localforage'


export function Tracker(){
const [steps, setSteps] = useState(0)
const [water, setWater] = useState(0)
const [saved, setSaved] = useState(false)


useEffect(()=>{
const today = new Date().toISOString().slice(0,10)
localforage.getItem(`health_${today}`).then(d=>{ if(d){ setSteps(d.steps); setWater(d.water) } })
}, [])


function save(){
const today = new Date().toISOString().slice(0,10)
localforage.setItem(`health_${today}`, {steps, water}).then(()=> setSaved(true))
}


return (
<div className="space-y-4">
<AnimatedCard>
<h2 className="text-lg font-semibold">Track Daily Habits</h2>
<div className="mt-3 grid gap-2">
<label className="text-sm">Steps</label>
<input type="number" value={steps} onChange={e=>setSteps(Number(e.target.value))} className="p-2 rounded-md border" />
<label className="text-sm">Water (ml)</label>
<input type="number" value={water} onChange={e=>setWater(Number(e.target.value))} className="p-2 rounded-md border" />
<div className="flex gap-2 mt-2">
<button onClick={save} className="px-4 py-2 bg-emerald-500 text-white rounded-md">Save</button>
{saved && <div className="text-sm text-emerald-700">Saved</div>}
</div>
</div>
</AnimatedCard>
</div>
)
}
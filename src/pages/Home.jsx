import React from 'react'
import { AnimatedCard } from '../components/AnimatedCard'
import { ProgressRing } from '../components/ProgressRing'


export function Home(){
return (
<div className="space-y-4">
<AnimatedCard>
<div className="flex items-center justify-between">
<div>
<h2 className="text-lg font-semibold">Good morning, ArogyaMate</h2>
<p className="text-sm text-slate-600">Here's a quick snapshot of today's health</p>
</div>
<div className="flex items-center gap-3">
<div>
<ProgressRing progress={72} label="Daily Steps" />
</div>
</div>
</div>
</AnimatedCard>


<div className="grid grid-cols-2 gap-3">
<AnimatedCard>
<h3 className="font-medium">Water Intake</h3>
<p className="text-sm text-slate-600">1.2 L — keep going</p>
</AnimatedCard>
<AnimatedCard>
<h3 className="font-medium">Today's Tip</h3>
<p className="text-sm text-slate-600">Walk 15 minutes after lunch to help digestion.</p>
</AnimatedCard>
</div>


<AnimatedCard>
<h3 className="font-medium">Recent Reports</h3>
<div className="mt-2 grid gap-2">
<div className="p-2 bg-emerald-50 rounded-lg">Hemoglobin: 9.2 g/dL — <span className="font-semibold">Low</span></div>
<div className="p-2 bg-amber-50 rounded-lg">WBC: 14000 — <span className="font-semibold">High</span></div>
</div>
</AnimatedCard>
</div>
)
}
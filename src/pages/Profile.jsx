import React from 'react'
import { AnimatedCard } from '../components/AnimatedCard'
import QRCode from 'qrcode.react'


export function Profile(){
const sample = {name:'Community User', id:'user-123', lastReport:'Hemoglobin 9.2'}
return (
<div className="space-y-4">
<AnimatedCard>
<h2 className="text-lg font-semibold">Profile</h2>
<p className="text-sm">Name: {sample.name}</p>
<p className="text-sm">ID: {sample.id}</p>
<div className="mt-3">
<h3 className="text-sm font-medium">Shareable QR</h3>
<div className="mt-2"><QRCode value={JSON.stringify(sample)} size={140} /></div>
</div>
</AnimatedCard>
</div>
)
}
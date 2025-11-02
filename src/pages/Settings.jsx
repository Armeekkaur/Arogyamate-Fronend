import React from 'react'
import { AnimatedCard } from '../components/AnimatedCard'
import { Listbox } from '@headlessui/react'


const languages = [ {id:'en', name:'English'}, {id:'hi', name:'Hindi'}, {id:'bn', name:'Bengali'}, {id:'ta', name:'Tamil'} ]


export function Settings(){
return (
<div className="space-y-4">
<AnimatedCard>
<h2 className="text-lg font-semibold">Settings</h2>
<div className="mt-3 space-y-3">
<div>
<label className="block text-sm">Language</label>
<select className="mt-1 p-2 rounded-md border">
<option>English</option>
<option>हिन्दी</option>
<option>বাংলা</option>
<option>தமிழ்</option>
</select>
</div>
<div>
<label className="block text-sm">Voice Assistance</label>
<div className="mt-1">Enable speech synthesis for low-literacy users.</div>
</div>
</div>
</AnimatedCard>
</div>
)
}
import React from 'react'
import { Link } from 'react-router-dom'
import { SparklesIcon } from '@heroicons/react/24/outline'


export function Navbar(){
return (
<header className="p-4 bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-md">
<div className="max-w-3xl mx-auto flex items-center justify-between">
<Link to="/" className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-white/30 flex items-center justify-center">
<SparklesIcon className="w-6 h-6" />
</div>
<div>
<h1 className="font-semibold text-lg leading-tight">ArogyaMate</h1>
<p className="text-xs opacity-90">Community health companion</p>
</div>
</Link>
<Link to="/profile" className="text-sm bg-white/20 px-3 py-1 rounded-md">Profile</Link>
</div>
</header>
)
}
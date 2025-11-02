import React from 'react'
import { Home } from './pages/Home'
import { Tracker } from './pages/Tracker'
import { Scanner } from './pages/Scanner'
import { Assistant } from './pages/Assistant'
import { Settings } from './pages/Settings'
import { Profile } from './pages/Profile'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar } from './components/Navbar'


export default function App(){
const location = useLocation()
return (
<div className="min-h-screen bg-gradient-to-b from-sky-50 to-white text-gray-800">
<Navbar />
<main className="p-4 max-w-3xl mx-auto">
<AnimatePresence mode="wait">
<motion.div key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
<Routes location={location}>
<Route path="/" element={<Home/>} />
<Route path="/tracker" element={<Tracker/>} />
<Route path="/scanner" element={<Scanner/>} />
<Route path="/assistant" element={<Assistant/>} />
<Route path="/settings" element={<Settings/>} />
<Route path="/profile" element={<Profile/>} />
</Routes>
</motion.div>
</AnimatePresence>
</main>
<nav className="fixed bottom-4 left-0 right-0 flex justify-center pointer-events-none">
<div className="pointer-events-auto bg-white/80 backdrop-blur rounded-2xl shadow-lg px-4 py-2 flex gap-6">
<NavLink to="/" className={({isActive})=>`px-3 py-2 rounded-lg ${isActive? 'bg-emerald-500 text-white' : 'text-slate-700'}`}>Home</NavLink>
<NavLink to="/tracker" className={({isActive})=>`px-3 py-2 rounded-lg ${isActive? 'bg-emerald-500 text-white' : 'text-slate-700'}`}>Tracker</NavLink>
<NavLink to="/scanner" className={({isActive})=>`px-3 py-2 rounded-lg ${isActive? 'bg-emerald-500 text-white' : 'text-slate-700'}`}>Scanner</NavLink>
<NavLink to="/assistant" className={({isActive})=>`px-3 py-2 rounded-lg ${isActive? 'bg-emerald-500 text-white' : 'text-slate-700'}`}>Assistant</NavLink>
<NavLink to="/settings" className={({isActive})=>`px-3 py-2 rounded-lg ${isActive? 'bg-emerald-500 text-white' : 'text-slate-700'}`}>Settings</NavLink>
</div>
</nav>
</div>
)
}
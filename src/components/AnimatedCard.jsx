import React from 'react'
import { motion } from 'framer-motion'


export function AnimatedCard({children, className=''}){
return (
<motion.article className={`bg-white rounded-2xl p-4 shadow-sm ${className}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
{children}
</motion.article>
)
}
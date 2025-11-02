import React from 'react'


export function ProgressRing({size=96, stroke=8, progress=0, label=''}){
const radius = (size - stroke) / 2
const circumference = 2 * Math.PI * radius
const offset = circumference - (progress/100) * circumference
return (
<svg width={size} height={size} role="img" aria-label={label}>
<defs>
<linearGradient id="g1" x1="0" x2="1">
<stop offset="0%" stopColor="#10b981" />
<stop offset="100%" stopColor="#06b6d4" />
</linearGradient>
</defs>
<circle cx={size/2} cy={size/2} r={radius} stroke="#eef2f7" strokeWidth={stroke} fill="none" />
<circle cx={size/2} cy={size/2} r={radius} stroke="url(#g1)" strokeWidth={stroke} strokeLinecap="round" fill="none" strokeDasharray={circumference} strokeDashoffset={offset} transform={`rotate(-90 ${size/2} ${size/2})`} />
<text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="14" fill="#064e3b">{progress}%</text>
</svg>
)
}
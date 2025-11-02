import React, { useEffect, useState } from 'react'
import localforage from 'localforage'

export default function HealthTracker() {
  const [steps, setSteps] = useState(0)
  const [water, setWater] = useState(0)
  const [saved, setSaved] = useState(null)

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10)
    localforage.getItem(`health_${today}`).then(data => {
      if (data) {
        setSteps(data.steps)
        setWater(data.water)
      }
    })
  }, [])

  function save() {
    const today = new Date().toISOString().slice(0, 10)
    localforage.setItem(`health_${today}`, { steps, water }).then(() => setSaved(true))
  }

  return (
    <section aria-labelledby="track">
      <h2 id="track">Track Daily Habits</h2>
      <div>
        <label>Steps</label>
        <input type="number" value={steps} onChange={e => setSteps(Number(e.target.value))} aria-label="Steps" />
      </div>
      <div>
        <label>Water (ml)</label>
        <input type="number" value={water} onChange={e => setWater(Number(e.target.value))} aria-label="Water intake" />
      </div>
      <button onClick={save}>Save</button>
      {saved && <div role="status">Saved</div>}
    </section>
  )
}

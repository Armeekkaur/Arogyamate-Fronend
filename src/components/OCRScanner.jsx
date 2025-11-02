import React, { useRef, useState } from 'react'
import Tesseract from 'tesseract.js'

export default function OCRScanner({ onResult }) {
  const fileRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)

  async function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    setIsProcessing(true)
    setProgress(0)

    const lang = navigator.language.startsWith('hi') ? 'hin' : 'eng'

    const worker = Tesseract.createWorker({
      logger: m => {
        if (m.status === 'recognizing text') setProgress(Math.round(m.progress * 100))
      }
    })

    await worker.load()
    await worker.loadLanguage(lang)
    await worker.initialize(lang)

    const { data } = await worker.recognize(file)
    await worker.terminate()

    setIsProcessing(false)
    setProgress(100)

    const result = { text: data.text, confidence: data.confidence, blocks: data.blocks }
    onResult(result)
  }

  return (
    <section aria-labelledby="scan">
      <h2 id="scan">Scan Lab Report</h2>
      <input type="file" accept="image/*,application/pdf" ref={fileRef} onChange={handleFile} />
      {isProcessing && <div>Processing... {progress}%</div>}
    </section>
  )
}

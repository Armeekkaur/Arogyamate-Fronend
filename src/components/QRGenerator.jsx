import React from 'react'
import QRCode from 'qrcode.react'

export default function QRGenerator({ data }) {
  const payload = JSON.stringify({ summary: data.summary, terms: data.terms })

  return (
    <section aria-labelledby="share">
      <h2 id="share">Share</h2>
      <div>
        <p>Scan to import results on another device</p>
        <QRCode value={payload} size={220} aria-label="QR code containing analysis" />
      </div>
    </section>
  )
}

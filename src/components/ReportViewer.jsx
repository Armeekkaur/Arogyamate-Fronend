import React from 'react'

export default function ReportViewer({ ocrResult, analysis }) {
  return (
    <section aria-labelledby="report">
      <h2 id="report">Report & Insights</h2>
      {ocrResult ? (
        <article>
          <h3>OCR Text (raw)</h3>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{ocrResult.text}</pre>
        </article>
      ) : (
        <div>No OCR result yet</div>
      )}

      {analysis ? (
        <article>
          <h3>AI Insights</h3>
          {analysis.error ? (
            <div role="alert">{analysis.error}</div>
          ) : (
            <div>
              <p><strong>Summary:</strong> {analysis.summary}</p>
              <p><strong>Detected Terms:</strong></p>
              <ul>
                {analysis.terms && analysis.terms.map((t, i) => <li key={i}>{t.term} — {t.interpretation}</li>)}
              </ul>
            </div>
          )}
        </article>
      ) : null}
    </section>
  )
}

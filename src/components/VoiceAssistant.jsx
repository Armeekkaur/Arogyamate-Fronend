import React from 'react'

export default function VoiceAssistant() {
  function speakSample() {
    const msg = new SpeechSynthesisUtterance('Welcome to ArogyaMate. You can scan a lab report or track your daily habits.')
    const voices = window.speechSynthesis.getVoices()
    if (voices.length) {
      const voice = voices.find(v => /india|google/i.test(v.name)) || voices[0]
      if (voice) msg.voice = voice
    }
    window.speechSynthesis.speak(msg)
  }

  return (
    <div>
      <button onClick={speakSample} aria-label="Voice guide">Voice Assist</button>
    </div>
  )
}

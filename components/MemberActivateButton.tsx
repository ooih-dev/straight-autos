'use client'

import { useState, useEffect } from 'react'

export default function MemberActivateButton() {
  const [activated, setActivated] = useState(false)

  useEffect(() => {
    try {
      if (localStorage.getItem('sa_member') === 'true') setActivated(true)
    } catch {}
  }, [])

  function activate() {
    try {
      localStorage.setItem('sa_member', 'true')
    } catch {}
    setActivated(true)
  }

  if (activated) {
    return (
      <div
        className="rounded-2xl p-8 text-center"
        style={{ background: 'linear-gradient(135deg, #0a1a00 0%, #111 100%)', border: '2px solid rgba(34,197,94,0.5)' }}
      >
        <div className="text-5xl mb-4">👑</div>
        <h3 className="font-black italic uppercase text-xl text-white mb-2">
          Member-Modus aktiv!
        </h3>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          Deine Mitglieder-Preise sind aktiv. Im Warenkorb siehst du jetzt deine 10% und Bonus-Seeds.
          Tritt jetzt dem Discord bei und melde dich kurz bei Nando zur offiziellen Freischaltung.
        </p>
        <a
          href="https://discord.gg/8nQCZUDqX"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold px-8 py-3 rounded-xl font-black uppercase text-sm inline-block"
        >
          Jetzt Discord beitreten
        </a>
      </div>
    )
  }

  return (
    <div className="text-center">
      <button
        onClick={activate}
        className="btn-gold px-12 py-5 rounded-xl font-black uppercase text-base inline-block"
      >
        👑 Jetzt Member-Modus aktivieren
      </button>
      <p className="text-xs text-gray-600 mt-3">
        Aktiviert Mitglieder-Preise im Warenkorb. Dann kurz bei Nando melden.
      </p>
    </div>
  )
}

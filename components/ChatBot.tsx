'use client'

import { useState, useRef, useEffect } from 'react'

type Role = 'user' | 'bot'
type Message = { role: Role; text: string; buttons?: ButtonOption[] }
type ButtonOption = { label: string; value: string }

// ─── Guided Flow Types ────────────────────────────────────────────────────────
type FlowState =
  | 'idle'
  | 'ask_level'
  | 'ask_effect'
  | 'ask_location'
  | 'ask_aroma'
  | 'recommend'
  | 'done'

type FlowData = {
  level?: 'anfaenger' | 'fortgeschritten' | 'profi'
  effect?: 'entspannend' | 'energetisch' | 'balanced'
  location?: 'indoor' | 'outdoor' | 'unentschieden'
  aroma?: 'fruchtig' | 'zitrus' | 'erdig' | 'gas'
}

// ─── Strain Data (lightweight copy for client-side logic) ─────────────────────
const STRAINS = [
  { slug: 'gorilla-skittlez', name: 'Gorilla Skittlez Auto', thc: '22–25%', preis: 60, schwierigkeit: 'Fortgeschritten', effekte: ['entspannt', 'euphorisch', 'kreativ'], aromen: ['fruchtig', 'süß'], outdoor: false },
  { slug: 'rainbow-sherbet', name: 'Rainbow Sherbet Auto', thc: '20–23%', preis: 60, schwierigkeit: 'Anfänger', effekte: ['entspannt', 'euphorisch'], aromen: ['fruchtig', 'süß'], outdoor: true },
  { slug: 'permanent-marker', name: 'Permanent Marker Auto', thc: '24–27%', preis: 65, schwierigkeit: 'Fortgeschritten', effekte: ['entspannt', 'sedierend', 'meditativ'], aromen: ['gas'], outdoor: false },
  { slug: 'jealousy', name: 'Jealousy Auto', thc: '23–26%', preis: 65, schwierigkeit: 'Fortgeschritten', effekte: ['entspannt', 'euphorisch'], aromen: ['fruchtig', 'süß'], outdoor: false },
  { slug: 'gelato', name: 'Gelato Auto', thc: '22–25%', preis: 60, schwierigkeit: 'Anfänger', effekte: ['kreativ', 'euphorisch', 'entspannt'], aromen: ['süß', 'fruchtig', 'zitrus'], outdoor: true },
  { slug: 'amnesia', name: 'Amnesia Auto', thc: '19–22%', preis: 55, schwierigkeit: 'Anfänger', effekte: ['energetisch', 'kreativ', 'euphorisch'], aromen: ['zitrus', 'erdig'], outdoor: true },
  { slug: 'bubblegum', name: 'Bubblegum Auto', thc: '17–20%', preis: 50, schwierigkeit: 'Anfänger', effekte: ['entspannt', 'euphorisch'], aromen: ['süß', 'fruchtig'], outdoor: true },
  { slug: 'girl-scout-cookies', name: 'Girl Scout Cookies Auto', thc: '21–24%', preis: 60, schwierigkeit: 'Fortgeschritten', effekte: ['euphorisch', 'entspannt', 'kreativ'], aromen: ['süß', 'erdig'], outdoor: false },
  { slug: 'blueberry', name: 'Blueberry Auto', thc: '18–21%', preis: 50, schwierigkeit: 'Anfänger', effekte: ['entspannt', 'sedierend'], aromen: ['fruchtig', 'süß'], outdoor: true },
  { slug: 'skunk-1', name: 'Skunk #1 Auto', thc: '17–19%', preis: 50, schwierigkeit: 'Anfänger', effekte: ['entspannt', 'euphorisch'], aromen: ['erdig', 'würzig'], outdoor: true },
  { slug: 'la-kush-cake', name: 'LA Kush Cake Auto', thc: '23–26%', preis: 65, schwierigkeit: 'Fortgeschritten', effekte: ['entspannt', 'sedierend'], aromen: ['süß', 'erdig'], outdoor: false },
  { slug: 'super-silver-haze', name: 'Super Silver Haze Auto', thc: '18–21%', preis: 55, schwierigkeit: 'Fortgeschritten', effekte: ['energetisch', 'kreativ', 'euphorisch'], aromen: ['zitrus', 'erdig'], outdoor: false },
  { slug: 'cereal-milk', name: 'Cereal Milk Auto', thc: '22–25%', preis: 65, schwierigkeit: 'Anfänger', effekte: ['kreativ', 'euphorisch', 'entspannt'], aromen: ['süß', 'fruchtig'], outdoor: false },
  { slug: 'mendo-juice', name: 'Mendo Juice Auto', thc: '21–24%', preis: 60, schwierigkeit: 'Anfänger', effekte: ['entspannt', 'euphorisch', 'kreativ'], aromen: ['fruchtig', 'süß'], outdoor: true },
  { slug: 'lemon-cherry-gelato', name: 'Lemon Cherry Gelato Auto', thc: '24–27%', preis: 65, schwierigkeit: 'Fortgeschritten', effekte: ['euphorisch', 'entspannt', 'kreativ'], aromen: ['zitrus', 'fruchtig'], outdoor: false },
  { slug: 'strawberry-haze', name: 'Strawberry Haze Auto', thc: '18–22%', preis: 55, schwierigkeit: 'Anfänger', effekte: ['energetisch', 'euphorisch', 'kreativ'], aromen: ['fruchtig', 'zitrus'], outdoor: true },
  { slug: 'blue-cheese', name: 'Blue Cheese Auto', thc: '18–21%', preis: 55, schwierigkeit: 'Anfänger', effekte: ['entspannt', 'euphorisch'], aromen: ['erdig', 'fruchtig'], outdoor: true },
]

function getRecommendations(data: FlowData): typeof STRAINS {
  const scored = STRAINS.map(s => {
    let score = 0
    // Level
    if (data.level === 'anfaenger' && s.schwierigkeit === 'Anfänger') score += 3
    if ((data.level === 'fortgeschritten' || data.level === 'profi') && s.schwierigkeit === 'Fortgeschritten') score += 2
    // Effect
    if (data.effect === 'entspannend' && s.effekte.some(e => e === 'entspannt' || e === 'sedierend')) score += 3
    if (data.effect === 'energetisch' && s.effekte.some(e => e === 'energetisch' || e === 'kreativ')) score += 3
    if (data.effect === 'balanced' && s.effekte.includes('kreativ') && s.effekte.includes('entspannt')) score += 3
    // Location
    if (data.location === 'outdoor' && s.outdoor) score += 2
    if (data.location === 'indoor' && !s.outdoor) score += 1
    // Aroma
    if (data.aroma === 'fruchtig' && s.aromen.some(a => a === 'fruchtig' || a === 'süß')) score += 3
    if (data.aroma === 'zitrus' && s.aromen.includes('zitrus')) score += 3
    if (data.aroma === 'erdig' && s.aromen.some(a => a === 'erdig' || a === 'würzig')) score += 3
    if (data.aroma === 'gas' && s.aromen.includes('gas')) score += 4
    return { ...s, score }
  })
  return scored.sort((a, b) => b.score - a.score).slice(0, 3)
}

// ─── FAQ (fallback for free-text) ────────────────────────────────────────────
const FAQ: Array<{ keywords: string[]; answer: string }> = [
  {
    keywords: ['versand', 'lieferung', 'shipping', 'porto', 'kosten für versand'],
    answer: 'Gratis-Versand ab 65 € innerhalb Europas, diskret, sicher, stressfrei. Lieferzeit: 3–7 Werktage. Niemand muss wissen, was in der Tüte ist außer du. 🚚',
  },
  {
    keywords: ['mystery seed', 'mystery', 'bonus seed', 'gratis seed'],
    answer: 'Ab 35€ Bestellwert gibt es 1 Gratis-Seed, ab 70€ zwei, ab 120€ drei Seeds plus Gratis-Merch von StraightAutos plus Gratis-Versand 🎁. Mitglieder kassieren obendrauf 2 Bonus-Seeds und 10% Rabatt auf alles, solange sie dabei sind. Wer weiß, was da drin steckt…',
  },
  {
    keywords: ['preis', 'kosten', 'wie viel', 'euro', '€', 'teuer', 'günstig'],
    answer: 'Unsere Sorten kosten zwischen 50 € und 65 € pro 3er-Pack, rund 10% unter Marktpreis, bei Premium-Genetik. Straight Members sparen nochmal 10% on top. Rechne selbst, wer hier gewinnt 😏',
  },
  {
    keywords: ['autoflower', 'auto', 'automatisch', 'blüte', 'autoflowering'],
    answer: 'Alle unsere Sorten sind Autoflower 🌱, kein Lichtwechsel, kein Stress. Die blühen einfach. Gesamtzyklus je nach Sorte 10 bis 15 Wochen. Ob Anfänger oder Profi, Autoflower macht das Leben einfacher.',
  },
  {
    keywords: ['mitglied', 'membership', 'member', 'loyalty', 'club', 'abonnement'],
    answer: 'Straight Membership = Insiderstatus 👑\n• 10% Rabatt auf alles\n• +2 Bonus Seeds pro Bestellung\n• 24h Early Drop Access\n• Discord Inner Circle\n\nAb nur 4,99 €/Monat oder 49,99 €/Jahr. Wer rechnen kann, braucht nicht lang nachdenken.',
  },
  {
    keywords: ['grow', 'anbauen', 'pflanzen', 'düngung', 'lst', 'training', 'anbau', 'consulting'],
    answer: 'Nando berät dich 1:1 zum Grow: Nährstoffe, Licht, LST, ScrOG. Alles was du brauchst, um deine Ernte auf das nächste Level zu heben 🌿. Details und Preise findest du unter /services.',
  },
  {
    keywords: ['kontakt', 'telegram', 'instagram', 'nando', 'schreiben', 'nachricht'],
    answer: 'Direkt zu Nando: Telegram @straightnando oder Instagram @straightautos. Persönlich, unkompliziert, auf Augenhöhe. Kein Support-Ticket, kein Bot-Labyrinth. Nur Nando.',
  },
  {
    keywords: ['academy', 'lernen', 'tutorial', 'guide', 'wissen'],
    answer: 'Die Straight Academy 🎓 ist deine Wissensbibliothek, von Grundlagen bis Profi-Grows. Alles, was du wissen musst, ohne stundenlang Reddit durchzuwühlen. Schau mal rein unter /academy.',
  },
  {
    keywords: ['straightconnection', 'community', 'discord', 'connect'],
    answer: 'StraightConnection ist unser Empfehlungsprogramm 🤝: Freunde werben, Mystery Seed und 10% Rabatt kassieren, Freund startet mit 5% Willkommensbonus. Details unter /straightconnection.',
  },
  {
    keywords: ['hallo', 'hi', 'hey', 'guten', 'hello', 'servus', 'moin'],
    answer: 'Hey! Ich bin StraightBot 🤖, das digitale Alter Ego von Straight Autos. Welche Sorte passt zu dir, was willst du wissen? Schieß los 🔥',
  },
]

function faqResponse(input: string): string | null {
  const lower = input.toLowerCase()
  for (const faq of FAQ) {
    if (faq.keywords.some(k => lower.includes(k))) return faq.answer
  }
  return null
}

// ─── Flow Step Definitions ────────────────────────────────────────────────────
function getFlowMessage(state: FlowState, data: FlowData): { text: string; buttons?: ButtonOption[] } {
  switch (state) {
    case 'ask_level':
      return {
        text: 'Alright, lass mich kurz dein Profil checken 😏\n\nWie viel Erfahrung bringst du mit?',
        buttons: [
          { label: '🌱 Anfänger', value: 'anfaenger' },
          { label: '🔥 Fortgeschritten', value: 'fortgeschritten' },
          { label: '🏆 Profi-Grower', value: 'profi' },
        ],
      }
    case 'ask_effect':
      return {
        text: 'Nice. Und was soll die Ernte dir bringen?',
        buttons: [
          { label: '😌 Entspannen & Abschalten', value: 'entspannend' },
          { label: '⚡ Energie & Kreativität', value: 'energetisch' },
          { label: '⚖️ Ausgewogen, beides', value: 'balanced' },
        ],
      }
    case 'ask_location':
      return {
        text: 'Gut. Wo soll die Dame wachsen?',
        buttons: [
          { label: '🏠 Indoor, Zelt/Zimmer', value: 'indoor' },
          { label: '☀️ Outdoor, Balkon/Garten', value: 'outdoor' },
          { label: '🤔 Noch unentschieden', value: 'unentschieden' },
        ],
      }
    case 'ask_aroma':
      return {
        text: 'Fast da. Eine letzte Frage: Welche Aromen sprechen dich an?',
        buttons: [
          { label: '🍇 Fruchtig & Süß', value: 'fruchtig' },
          { label: '🍋 Zitrus & Frisch', value: 'zitrus' },
          { label: '🌍 Erdig & Würzig', value: 'erdig' },
          { label: '⛽ Gas & Chemisch', value: 'gas' },
        ],
      }
    default:
      return { text: '' }
  }
}

const FLOW_SEQUENCE: FlowState[] = ['ask_level', 'ask_effect', 'ask_location', 'ask_aroma', 'recommend']

function nextFlowState(current: FlowState): FlowState {
  const idx = FLOW_SEQUENCE.indexOf(current)
  if (idx === -1 || idx >= FLOW_SEQUENCE.length - 1) return 'done'
  return FLOW_SEQUENCE[idx + 1]
}

function buildRecommendationMessage(data: FlowData): string {
  const picks = getRecommendations(data)
  const levelLabel = data.level === 'anfaenger' ? 'Anfänger' : data.level === 'fortgeschritten' ? 'Fortgeschritten' : 'Profi'
  const effectLabel = data.effect === 'entspannend' ? 'entspannend' : data.effect === 'energetisch' ? 'energetisch' : 'ausgewogen'

  let msg = `Perfekt, ich hab dein Profil (${levelLabel}, ${effectLabel}) gecheckt. Das sind deine Top-Kandidaten:\n\n`
  picks.forEach((s, i) => {
    const emoji = i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'
    msg += `${emoji} **${s.name}**, ${s.thc} THC, ${s.preis} Euro/3er\n→ straight-autos.vercel.app/strains/${s.slug}\n\n`
  })
  msg += '🛒 Alle Sorten: /shop\n💬 Fragen? Telegram @straightnando'
  return msg
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      text: 'Hey, ich bin StraightBot 🤖, dein direkter Draht ins Sortiment.\n\nSoll ich dir die passende Sorte heraussuchen, oder hast du eine konkrete Frage?',
      buttons: [
        { label: '🎯 Sorte finden', value: '__start_flow__' },
        { label: '📦 Versand & Preise', value: 'versand und preise?' },
        { label: '👑 Membership', value: 'membership info?' },
        { label: '🌱 Grow-Tipp', value: 'grow consulting?' },
      ],
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [flowState, setFlowState] = useState<FlowState>('idle')
  const [flowData, setFlowData] = useState<FlowData>({})
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  function addBotMessage(text: string, buttons?: ButtonOption[]) {
    setMessages(prev => [...prev, { role: 'bot', text, buttons }])
  }

  function addUserMessage(text: string) {
    setMessages(prev => [...prev, { role: 'user', text }])
  }

  async function handleButton(value: string, label: string) {
    if (loading) return

    // Start guided flow
    if (value === '__start_flow__') {
      addUserMessage(label)
      setFlowState('ask_level')
      setTimeout(() => {
        const step = getFlowMessage('ask_level', {})
        addBotMessage(step.text, step.buttons)
      }, 300)
      return
    }

    // Inside the guided flow
    if (flowState !== 'idle' && flowState !== 'done') {
      addUserMessage(label)
      const newData = { ...flowData }

      if (flowState === 'ask_level') newData.level = value as FlowData['level']
      else if (flowState === 'ask_effect') newData.effect = value as FlowData['effect']
      else if (flowState === 'ask_location') newData.location = value as FlowData['location']
      else if (flowState === 'ask_aroma') newData.aroma = value as FlowData['aroma']

      setFlowData(newData)
      const next = nextFlowState(flowState)
      setFlowState(next)

      setTimeout(() => {
        if (next === 'recommend') {
          const recMsg = buildRecommendationMessage(newData)
          addBotMessage(recMsg, [
            { label: '🔄 Neu starten', value: '__restart__' },
            { label: '❓ Andere Frage', value: '__free__' },
          ])
          setFlowState('done')
        } else {
          const step = getFlowMessage(next, newData)
          addBotMessage(step.text, step.buttons)
        }
      }, 350)
      return
    }

    // Post-flow or utility buttons
    if (value === '__restart__') {
      addUserMessage(label)
      setFlowData({})
      setFlowState('ask_level')
      setTimeout(() => {
        const step = getFlowMessage('ask_level', {})
        addBotMessage(step.text, step.buttons)
      }, 300)
      return
    }

    if (value === '__free__') {
      addUserMessage(label)
      addBotMessage('Klar, schieß los! Was willst du wissen? 🎯')
      return
    }

    // Treat button value as free-text FAQ
    processTextInput(value, label)
  }

  async function processTextInput(value: string, displayText?: string) {
    const display = displayText || value
    addUserMessage(display)
    setLoading(true)
    await new Promise(r => setTimeout(r, 400))

    // If in flow, any text input = back to FAQ
    const faq = faqResponse(value)
    if (faq) {
      addBotMessage(faq)
    } else {
      addBotMessage(
        'Hmm, da bin ich kurz überfragt 😅, aber Nando kennt die Antwort garantiert.\n\nTelegram @straightnando oder Instagram @straightautos. Persönlich, schnell, direkt.',
        [
          { label: '🎯 Sorte finden', value: '__start_flow__' },
          { label: '🔄 Nochmal probieren', value: '__free__' },
        ]
      )
    }
    setLoading(false)
  }

  async function sendMessage() {
    const text = input.trim()
    if (!text || loading) return
    setInput('')
    setLoading(true)
    setMessages(prev => [...prev, { role: 'user', text }])

    await new Promise(r => setTimeout(r, 400))

    // If inside guided flow, any free text gets a gentle redirect
    if (flowState !== 'idle' && flowState !== 'done') {
      addBotMessage('Tipp: Nutz am besten die Buttons oben, das macht die Empfehlung präziser 😏', getFlowMessage(flowState, flowData).buttons ? [
        ...(getFlowMessage(flowState, flowData).buttons || [])
      ] : undefined)
      setLoading(false)
      return
    }

    const faq = faqResponse(text)
    if (faq) {
      addBotMessage(faq)
    } else {
      addBotMessage(
        'Das übersteigt meine FAQ-Grenzen 😅 Für alles Spezifische ist Nando dein Mann:\nTelegram @straightnando · Instagram @straightautos',
        [{ label: '🎯 Sorte finden', value: '__start_flow__' }]
      )
    }
    setLoading(false)
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  // Format message text (bold **text**, newlines)
  function renderText(text: string) {
    return text.split('\n').map((line, i) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/)
      return (
        <span key={i}>
          {parts.map((part, j) =>
            part.startsWith('**') && part.endsWith('**')
              ? <strong key={j}>{part.slice(2, -2)}</strong>
              : part
          )}
          {i < text.split('\n').length - 1 && <br />}
        </span>
      )
    })
  }

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 100 }}>
      {open && (
        <div
          className="mb-4 rounded-2xl overflow-hidden flex flex-col"
          style={{
            width: '360px',
            maxHeight: '560px',
            background: '#111',
            border: '1px solid rgba(224,178,58,0.35)',
            boxShadow: '0 25px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(224,178,58,0.1)',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 px-4 py-3 flex-shrink-0"
            style={{ background: 'linear-gradient(90deg, #1a1200, #0f0f00)', borderBottom: '1px solid rgba(224,178,58,0.2)' }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-black text-xs flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #E0B23A, #B8860B)', color: '#000' }}
            >
              SA
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-black text-sm text-white uppercase tracking-wider">StraightBot</div>
              <div className="text-xs" style={{ color: '#E0B23A' }}>● Online, Nandos digitaler Begleiter</div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-gray-500 hover:text-white transition-colors text-lg leading-none"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ minHeight: 0 }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className="max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed"
                  style={
                    msg.role === 'user'
                      ? { background: 'rgba(224,178,58,0.15)', border: '1px solid rgba(224,178,58,0.3)', color: '#f5f5f5' }
                      : { background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#d0d0d0' }
                  }
                >
                  {renderText(msg.text)}
                </div>
                {msg.buttons && msg.buttons.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[90%]">
                    {msg.buttons.map(btn => (
                      <button
                        key={btn.value}
                        onClick={() => handleButton(btn.value, btn.label)}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-105 active:scale-95"
                        style={{
                          background: 'rgba(224,178,58,0.1)',
                          border: '1px solid rgba(224,178,58,0.35)',
                          color: '#E0B23A',
                        }}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-xl px-3 py-2 text-sm" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#666' }}>
                  <span className="animate-pulse">Denkt nach…</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="px-3 py-3 flex gap-2 flex-shrink-0" style={{ borderTop: '1px solid #1a1a1a' }}>
            <input
              className="flex-1 rounded-xl px-3 py-2 text-sm text-white outline-none"
              style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}
              placeholder="Oder direkt fragen…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              disabled={loading}
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              className="w-9 h-9 rounded-xl flex items-center justify-center font-black transition-all flex-shrink-0"
              style={{ background: input.trim() ? '#E0B23A' : '#2a2a2a', color: input.trim() ? '#000' : '#555' }}
            >
              ↑
            </button>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110"
        style={{
          background: open ? '#1a1200' : 'linear-gradient(135deg, #E0B23A, #B8860B)',
          border: open ? '2px solid rgba(224,178,58,0.5)' : '2px solid transparent',
          boxShadow: '0 8px 32px rgba(224,178,58,0.3)',
        }}
        aria-label={open ? 'Chat schließen' : 'Chat öffnen'}
      >
        {open ? (
          <span className="text-yellow-400 text-xl font-bold">✕</span>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        )}
      </button>
    </div>
  )
}

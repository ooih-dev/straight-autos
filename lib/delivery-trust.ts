export interface DeliveryEntry {
  id: number
  name: string
  land: string
  flagge: string
  text: string
  sterne: number
  datum: string
}

export const deliveryEntries: DeliveryEntry[] = [
  {
    id: 1,
    name: 'Matthias K.',
    land: 'Deutschland',
    flagge: '🇩🇪',
    text: 'Bestellt am Freitag, Dienstag schon da. Verpackung super diskret, nichts ließ erahnen was drin ist. Komplett in Ordnung.',
    sterne: 5,
    datum: '2026-06-10',
  },
  {
    id: 2,
    name: 'Emma R.',
    land: 'Österreich',
    flagge: '🇦🇹',
    text: 'Versand nach Österreich klappte reibungslos. Paket sah aus wie ein normaler Brief. Alle Samen angekommen, keine Beschädigungen.',
    sterne: 5,
    datum: '2026-06-08',
  },
  {
    id: 3,
    name: 'Carlos M.',
    land: 'España',
    flagge: '🇪🇸',
    text: 'Arrived in Spain in less than a week. Very discreet packaging, looked like a regular letter. Everything intact. Will order again.',
    sterne: 5,
    datum: '2026-06-12',
  },
  {
    id: 4,
    name: 'Marie L.',
    land: 'France',
    flagge: '🇫🇷',
    text: 'Livraison rapide et discrète en France. Emballage soigné, rien ne trahit le contenu. Exactement ce qu\'on attend.',
    sterne: 5,
    datum: '2026-06-07',
  },
  {
    id: 5,
    name: 'Daan V.',
    land: 'Nederland',
    flagge: '🇳🇱',
    text: 'Snel ontvangen in Nederland, discreet verpakt en alles aanwezig. Geen problemen met de verzending.',
    sterne: 5,
    datum: '2026-06-09',
  },
  {
    id: 6,
    name: 'Luca F.',
    land: 'Italia',
    flagge: '🇮🇹',
    text: 'Ricevuto in Italia in meno di dieci giorni. Imballaggio discreto e sicuro. Tutti i semi in perfette condizioni.',
    sterne: 5,
    datum: '2026-06-11',
  },
  {
    id: 7,
    name: 'Stefan B.',
    land: 'Schweiz',
    flagge: '🇨🇭',
    text: 'Schweizer Zoll kann manchmal ein Thema sein. Hier komplett problemlos. Paket war unauffällig, ist einfach angekommen.',
    sterne: 5,
    datum: '2026-06-06',
  },
  {
    id: 8,
    name: 'Markus T.',
    land: 'Deutschland',
    flagge: '🇩🇪',
    text: 'Zweite Bestellung, wie erwartet: schnell und diskret. Tracking hat funktioniert, Lieferzeit 3 Werktage.',
    sterne: 5,
    datum: '2026-06-13',
  },
  {
    id: 9,
    name: 'Irina S.',
    land: 'Europe',
    flagge: '🌍',
    text: 'International delivery worked without any issues. Package was completely unremarkable from the outside. Very professional.',
    sterne: 5,
    datum: '2026-06-05',
  },
  {
    id: 10,
    name: 'Sophie N.',
    land: 'Deutschland',
    flagge: '🇩🇪',
    text: 'Einfach als ganz normaler Brief angekommen. Kein Aufsehen, kein Stress. Genau so soll Versand funktionieren.',
    sterne: 5,
    datum: '2026-06-14',
  },
]

'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from './Logo'
import { useCart } from '@/lib/cart-context'
import LanguageSwitcher from './LanguageSwitcher'
import AuthButton from './AuthButton'

interface NavItem {
  label: string
  labelEn?: string
  href?: string
  children?: { label: string; labelEn?: string; href: string; desc?: string; descEn?: string }[]
}

function getLocale(pathname: string): string {
  if (pathname.startsWith('/en/') || pathname === '/en') return 'en'
  if (pathname.startsWith('/es/') || pathname === '/es') return 'es'
  if (pathname.startsWith('/fr/') || pathname === '/fr') return 'fr'
  if (pathname.startsWith('/ru/') || pathname === '/ru') return 'ru'
  return 'de'
}

function lp(locale: string, path: string): string {
  if (locale === 'de') return path
  return `/${locale}${path}`
}

const navItems: NavItem[] = [
  {
    label: 'Sorten',
    labelEn: 'Strains',
    href: '/sorten',
    children: [
      { label: 'Alle Sorten', labelEn: 'All Strains', href: '/sorten', desc: 'Alle 17 Autoflower-Genetiken', descEn: 'All 17 autoflower genetics' },
      { label: 'Genetik-Stammbaum', labelEn: 'Genetic Family Tree', href: '/stammbaum', desc: 'Herkunft und Lineage', descEn: 'Origins and lineage' },
    ],
  },
  {
    label: 'Shop',
    labelEn: 'Shop',
    href: '/shop',
    children: [
      { label: 'Merch & Streetwear', labelEn: 'Merch & Streetwear', href: '/merch', desc: 'Trikot, Grinder, Papers & mehr', descEn: 'Jersey, grinder, papers & more' },
      { label: 'Grow Equipment', labelEn: 'Grow Equipment', href: '/equipment', desc: 'LED, Zelte, Komplett-Sets', descEn: 'LED, tents, complete kits' },
      { label: 'Gratis Seeds ab 35€', labelEn: 'Free Seeds from €35', href: '/cart', desc: 'Meilensteine im Warenkorb', descEn: 'Milestones in your cart' },
    ],
  },
  {
    label: 'Services',
    labelEn: 'Services',
    href: '/services',
    children: [
      { label: 'StraightCheck', labelEn: 'StraightCheck', href: '/services', desc: 'Schnellanalyse deines Grows', descEn: 'Quick grow analysis' },
      { label: 'Grow Consulting', labelEn: 'Grow Consulting', href: '/grow-consulting', desc: 'Persönliche Begleitung', descEn: 'Personal grow guidance' },
      { label: 'Strain as a Service', labelEn: 'Strain as a Service', href: '/staas', desc: 'Deine eigene F1-Sorte', descEn: 'Your own F1 strain' },
    ],
  },
  {
    label: 'Wissen',
    labelEn: 'Knowledge',
    href: '/academy',
    children: [
      { label: 'Academy', labelEn: 'Academy', href: '/academy', desc: 'Vom Samen zur Ernte', descEn: 'From seed to harvest' },
      { label: 'Anbauberichte', labelEn: 'Grow Reports', href: '/anbauberichte', desc: 'Echte Grow-Logs', descEn: 'Real grow logs' },
      { label: 'Grower Stories', labelEn: 'Grower Stories', href: '/stories', desc: 'Erfahrungen aus der Community', descEn: 'Community experiences' },
      { label: 'StraightBot', labelEn: 'StraightBot', href: '/academy', desc: 'KI-Assistent für Grower', descEn: 'AI assistant for growers' },
    ],
  },
  {
    label: 'Community',
    labelEn: 'Community',
    children: [
      { label: 'StraightConnection', labelEn: 'StraightConnection', href: '/straightconnection', desc: 'Empfehlungsprogramm', descEn: 'Referral program' },
      { label: 'Members und Loyalty', labelEn: 'Members & Loyalty', href: '/membership', desc: 'Exklusive Vorteile', descEn: 'Exclusive benefits' },
      { label: 'Founder-Membership', labelEn: 'Founder Membership', href: '/founder', desc: 'Limitierte Gründer-Slots', descEn: 'Limited founder slots' },
    ],
  },
  {
    label: 'Über uns',
    labelEn: 'About',
    href: '/about',
    children: [
      { label: 'Über Straight Autos', labelEn: 'About Straight Autos', href: '/about', desc: 'Unsere Geschichte', descEn: 'Our story' },
      { label: 'Kontakt', labelEn: 'Contact', href: '/contact', desc: 'Direkt anfragen', descEn: 'Get in touch' },
    ],
  },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { itemCount } = useCart()
  const pathname = usePathname()
  const locale = getLocale(pathname)
  const isEN = locale !== 'de'

  function getLabel(item: NavItem | { label: string; labelEn?: string }): string {
    if (isEN && item.labelEn) return item.labelEn
    return item.label
  }

  function getDesc(child: { desc?: string; descEn?: string }): string | undefined {
    if (isEN && child.descEn) return child.descEn
    return child.desc
  }

  function openDropdown(label: string) {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setActiveDropdown(label)
  }

  function scheduleClose() {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 120)
  }

  return (
    <nav
      className="fixed left-0 right-0 z-50"
      style={{
        top: 'var(--banner-h, 32px)',
        transition: 'top 0.3s ease',
        background: 'rgba(10,10,10,0.97)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(224,178,58,0.2)',
      }}
    >
      {/* Main bar */}
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo as home link */}
        <Link href={lp(locale, '/')} className="flex items-center gap-3 flex-shrink-0">
          <Logo size={52} className="block" />
          <div className="hidden sm:block leading-tight">
            <div className="font-black italic uppercase text-sm tracking-widest" style={{ color: '#E0B23A', letterSpacing: '0.12em' }}>Straight Autos</div>
            <div className="text-xs font-bold uppercase tracking-widest" style={{ color: '#888' }}>by Gypsynando</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && openDropdown(item.label)}
              onMouseLeave={() => item.children && scheduleClose()}
            >
              {item.href ? (
                <Link
                  href={lp(locale, item.href)}
                  className="nav-dropdown-trigger px-3 py-2 text-sm font-bold uppercase tracking-wider rounded-md flex items-center gap-1 transition-colors"
                  style={{ color: activeDropdown === item.label ? '#E0B23A' : '#ccc' }}
                  onClick={() => setActiveDropdown(null)}
                >
                  {getLabel(item)}
                  {item.children && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" style={{ opacity: 0.6, transform: activeDropdown === item.label ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                      <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                    </svg>
                  )}
                </Link>
              ) : (
                <button
                  className="px-3 py-2 text-sm font-bold uppercase tracking-wider rounded-md flex items-center gap-1 transition-colors"
                  style={{ color: activeDropdown === item.label ? '#E0B23A' : '#ccc', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {getLabel(item)}
                  {item.children && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" style={{ opacity: 0.6, transform: activeDropdown === item.label ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                      <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                    </svg>
                  )}
                </button>
              )}

              {/* Dropdown panel */}
              {item.children && activeDropdown === item.label && (
                <div
                  className="absolute top-full left-0 mt-1 rounded-xl overflow-hidden shadow-2xl"
                  style={{ background: '#111', border: '1px solid rgba(224,178,58,0.25)', minWidth: '220px', zIndex: 100 }}
                  onMouseEnter={() => openDropdown(item.label)}
                  onMouseLeave={scheduleClose}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.href + child.label}
                      href={lp(locale, child.href)}
                      className="flex flex-col px-4 py-3 hover:bg-yellow-400/5 transition-colors border-b"
                      style={{ borderColor: 'rgba(224,178,58,0.1)' }}
                      onClick={() => setActiveDropdown(null)}
                    >
                      <span className="text-sm font-bold text-white">{getLabel(child)}</span>
                      {getDesc(child) && <span className="text-xs mt-0.5" style={{ color: '#666' }}>{getDesc(child)}</span>}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right: Members pill + language switcher + icons + hamburger */}
        <div className="flex items-center gap-2">
          <Link
            href={lp(locale, '/membership')}
            className="hidden md:flex px-3 py-1.5 rounded-lg font-black text-xs uppercase tracking-wider transition-all duration-200 items-center gap-1"
            style={{ background: 'rgba(224,178,58,0.15)', border: '1px solid rgba(224,178,58,0.45)', color: '#E0B23A' }}
          >
            ★ {isEN ? 'Members' : 'Members'}
          </Link>

          <LanguageSwitcher />

          <AuthButton />

          {/* Cart */}
          <Link href={lp(locale, '/cart')} className="relative text-gray-400 hover:text-yellow-400 transition-colors p-2" aria-label={isEN ? 'Cart' : 'Warenkorb'}>
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            {itemCount > 0 && (
              <span
                className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-black font-black flex items-center justify-center"
                style={{ background: '#E0B23A', fontSize: '9px' }}
              >
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            )}
          </Link>

          {/* Hamburger */}
          <button
            className="lg:hidden text-gray-400 hover:text-yellow-400 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={isEN ? 'Menu' : 'Menü'}
          >
            {menuOpen ? (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            ) : (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden pb-4 pt-2" style={{ background: '#0f0f0f', borderTop: '1px solid rgba(224,178,58,0.15)' }}>
          <div className="max-w-7xl mx-auto px-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      className="w-full flex items-center justify-between py-3 px-4 text-sm font-bold uppercase tracking-wider text-gray-300 hover:text-yellow-400 hover:bg-yellow-400/5 rounded-lg transition-colors"
                      onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                    >
                      <span>{getLabel(item)}</span>
                      <svg
                        width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"
                        style={{ transform: mobileExpanded === item.label ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                      >
                        <path d="M2 4l4 4 4-4"/>
                      </svg>
                    </button>
                    {mobileExpanded === item.label && (
                      <div className="ml-4 mt-0.5 rounded-lg overflow-hidden" style={{ border: '1px solid rgba(224,178,58,0.12)' }}>
                        {item.children.map((child) => (
                          <Link
                            key={child.href + child.label}
                            href={lp(locale, child.href)}
                            className="flex items-center py-2.5 px-4 text-sm text-gray-400 hover:text-yellow-400 hover:bg-yellow-400/5 transition-colors border-b"
                            style={{ borderColor: 'rgba(224,178,58,0.08)' }}
                            onClick={() => { setMenuOpen(false); setMobileExpanded(null) }}
                          >
                            {getLabel(child)}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={lp(locale, item.href!)}
                    className="py-3 px-4 text-sm font-bold uppercase tracking-wider text-gray-300 hover:text-yellow-400 hover:bg-yellow-400/5 rounded-lg transition-colors block"
                    onClick={() => setMenuOpen(false)}
                  >
                    {getLabel(item)}
                  </Link>
                )}
              </div>
            ))}
            <div className="mt-2 pt-2 flex flex-col gap-2" style={{ borderTop: '1px solid rgba(224,178,58,0.12)' }}>
              <Link
                href={lp(locale, '/membership')}
                className="flex items-center py-3 px-4 text-sm font-black uppercase tracking-wider rounded-lg transition-colors"
                style={{ color: '#E0B23A', background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.25)' }}
                onClick={() => setMenuOpen(false)}
              >
                ★ {isEN ? 'Members & Loyalty' : 'Members und Loyalty'}
              </Link>
              <Link
                href={lp(locale, '/konto')}
                className="flex items-center gap-2 py-3 px-4 text-sm font-bold uppercase tracking-wider rounded-lg transition-colors text-gray-400 hover:text-yellow-400 hover:bg-yellow-400/5"
                onClick={() => setMenuOpen(false)}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>
                </svg>
                {isEN ? 'My Account' : 'Mein Konto'}
              </Link>
            </div>
            <div className="mt-2 px-4">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

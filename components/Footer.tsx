import Link from 'next/link'
import Logo from './Logo'
import NewsletterBox from './NewsletterBox'

export default function Footer() {
  return (
    <footer style={{ background: '#080808', borderTop: '1px solid rgba(224,178,58,0.2)' }}>
      {/* Drop list + Social */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-12">
          {/* Newsletter */}
          <div>
            <NewsletterBox />
          </div>

          {/* Follow Us */}
          <div className="md:text-right">
            <h3 className="font-black uppercase italic text-2xl mb-1 text-white">Follow Us</h3>
            <p className="text-gray-400 text-sm mb-4">Bleib verbunden und werde Teil der Community.</p>
            {/* Primary direct channels */}
            <div className="flex flex-col gap-2 md:items-end mb-4">
              <a href="https://instagram.com/straightautos_gypsynando" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold hover:text-yellow-400 transition-colors" style={{ color: '#E1306C' }}>
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                @straightautos_gypsynando
              </a>
              <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold hover:text-yellow-400 transition-colors" style={{ color: '#0088cc' }}>
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
                @straightnando · Schreib uns direkt
              </a>
              <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold hover:text-yellow-400 transition-colors" style={{ color: '#5865F2' }}>
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.1.127 18.116a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
                Discord-Community beitreten
              </a>
            </div>
            <div className="flex gap-3 md:justify-end">
              <SocialIcon href="https://instagram.com/straightautos_gypsynando" label="Instagram @straightautos_gypsynando" icon={
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              } />
              <SocialIcon href="https://t.me/straightnando" label="Telegram" icon={
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              } />
              <SocialIcon href="https://discord.gg/8nQCZUDqX" label="Discord-Community" icon={
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.1.127 18.116a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              } />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-gold mb-10" />

        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div>
            <Logo size={96} className="mb-4" />
            <p className="text-xs text-gray-500 leading-relaxed">
              Straight Autos steht für Premium Autoflower Genetics, exklusive Strains und persönlichen Support für deinen erfolgreichen Grow.
            </p>
          </div>

          <div>
            <h4 className="font-black uppercase text-xs tracking-widest mb-4" style={{ color: '#E0B23A' }}>Sorten</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/sorten" className="hover:text-yellow-400 transition-colors">Alle Sorten</Link></li>
              <li><Link href="/stammbaum" className="hover:text-yellow-400 transition-colors">Genetik-Stammbaum</Link></li>
            </ul>
            <h4 className="font-black uppercase text-xs tracking-widest mt-6 mb-4" style={{ color: '#E0B23A' }}>Shop</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/merch" className="hover:text-yellow-400 transition-colors">Merch & Streetwear</Link></li>
              <li><Link href="/equipment" className="hover:text-yellow-400 transition-colors">Grow Equipment</Link></li>
              <li><Link href="/cart" className="hover:text-yellow-400 transition-colors">Gratis Seeds ab 35€</Link></li>
            </ul>
            <h4 className="font-black uppercase text-xs tracking-widest mt-6 mb-4" style={{ color: '#E0B23A' }}>Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/services" className="hover:text-yellow-400 transition-colors">StraightCheck</Link></li>
              <li><Link href="/grow-consulting" className="hover:text-yellow-400 transition-colors">Grow Consulting</Link></li>
              <li><Link href="/staas" className="hover:text-yellow-400 transition-colors">Strain as a Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase text-xs tracking-widest mb-4" style={{ color: '#E0B23A' }}>Wissen</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/academy" className="hover:text-yellow-400 transition-colors">Academy</Link></li>
              <li><Link href="/anbauberichte" className="hover:text-yellow-400 transition-colors">Anbauberichte</Link></li>
              <li><Link href="/academy" className="hover:text-yellow-400 transition-colors">StraightBot</Link></li>
            </ul>
            <h4 className="font-black uppercase text-xs tracking-widest mt-6 mb-4" style={{ color: '#E0B23A' }}>Community</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/straightconnection" className="hover:text-yellow-400 transition-colors font-black" style={{ color: '#E0B23A' }}>
                  StraightConnection
                </Link>
              </li>
              <li>
                <Link href="/membership" className="hover:text-yellow-400 transition-colors font-black" style={{ color: '#E0B23A' }}>
                  ★ Members und Loyalty
                </Link>
              </li>
              <li>
                <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors" style={{ color: '#5865F2' }}>
                  💬 Discord-Community
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase text-xs tracking-widest mb-4" style={{ color: '#E0B23A' }}>Über uns</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-yellow-400 transition-colors">Über Straight Autos</Link></li>
              <li><Link href="/contact" className="hover:text-yellow-400 transition-colors">Kontakt</Link></li>
              <li>
                <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">
                  Sonderbestellungen
                </a>
              </li>
            </ul>
            <h4 className="font-black uppercase text-xs tracking-widest mt-6 mb-4" style={{ color: '#E0B23A' }}>Rechtliches</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/versand" className="hover:text-yellow-400 transition-colors">Versand und Zahlung</Link></li>
              <li><Link href="/agb" className="hover:text-yellow-400 transition-colors">AGB</Link></li>
              <li><Link href="/datenschutz" className="hover:text-yellow-400 transition-colors">Datenschutz</Link></li>
              <li><Link href="/impressum" className="hover:text-yellow-400 transition-colors">Impressum</Link></li>
            </ul>
          </div>
        </div>

        {/* Legal disclaimer */}
        <div className="divider-gold mb-6" />
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)' }}>
            <span className="text-yellow-400 font-black text-sm">18+</span>
            <span className="text-xs text-gray-400">Altersbeschränkung</span>
          </div>
          <p className="text-xs text-gray-600 max-w-2xl mx-auto">
            Seeds are sold as souvenirs for collection purposes only. / Samen werden ausschließlich als Sammlerobjekte verkauft.
            Der Kauf, Besitz und Anbau von Cannabissamen kann in bestimmten Ländern illegal sein.
            Bitte informiere dich über die geltenden Gesetze in deinem Land. Diese Website richtet sich ausschließlich an Personen ab 18 Jahren.
          </p>
          <p className="text-xs text-gray-700 mt-3">
            © 2026 Straight Autos by Gypsynando · Straight Genetics International · Alle Rechte vorbehalten
          </p>

          {/* Watermark emblem */}
          <div className="mt-8 flex justify-center" style={{ opacity: 0.12 }}>
            <Logo size={120} />
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-yellow-400 transition-all hover:scale-110"
      style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}
    >
      {icon}
    </a>
  )
}

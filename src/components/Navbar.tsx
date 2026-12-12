import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OFFICIAL_WHATSAPP_URL } from '../data/petCenterData';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#loja', label: 'A Loja' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#prateleira', label: 'Nutrição' },
    { href: '#horarios', label: 'Horários' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#061226]/95 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#topo"
          className="font-display text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Pet Center
        </a>

        {/* Zone 2: 4 single-line clean navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#D91E2A] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={OFFICIAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center bg-[#D91E2A] px-4 py-2 text-xs font-semibold tracking-wide text-white rounded-md transition-colors duration-150 hover:bg-[#B8141F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Chamar no WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white/90 hover:bg-white/10 md:hidden focus-visible:outline-2 focus-visible:outline-white"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#061226] px-6 py-5 md:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-base font-medium text-white/90 hover:text-white border-b border-white/10 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={OFFICIAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-md bg-[#D91E2A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#B8141F]"
            >
              Chamar no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

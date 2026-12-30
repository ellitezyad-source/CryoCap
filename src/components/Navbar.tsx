import React, { useEffect, useState } from 'react';
import { Menu, Presentation, X } from 'lucide-react';

interface NavbarProps {
  onNavigate?: () => void;
  onOpenDeck?: () => void;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Simulator', href: '#simulator' },
  { label: 'Experiments', href: '#experiments' },
  { label: 'Materials', href: '#materials' },
  { label: 'Hardware', href: '#hardware' },
  { label: 'Roadmap', href: '#roadmap' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenDeck }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLight = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isLight
          ? 'bg-white/95 backdrop-blur-md border-b border-[#DCE6F4] text-[#0A1D3B] shadow-sm'
          : 'bg-[#06142B]/80 backdrop-blur-md border-b border-white/10 text-white'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark + Requested Honest Status Pill */}
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="#overview"
            className="inline-flex items-center gap-1.5 font-display font-extrabold text-lg sm:text-xl tracking-tight whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] rounded"
            aria-label="CryoCap home"
          >
            <span>CRYO</span>
            <span
              className={`inline-flex items-center justify-center w-7 h-7 rounded-full border-2 ${
                isLight
                  ? 'bg-[#E0F2FE] border-[#0A1D3B] text-[#0A1D3B]'
                  : 'bg-[#0EA5E9]/25 border-white text-white'
              }`}
              aria-hidden="true"
            >
              {/* Minimal stylized cryo cap + cooling snowflake dot icon */}
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                <path
                  d="M4.5 14C4.5 9.2 7.9 5.5 12 5.5C16.1 5.5 19.5 9.2 19.5 14"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M6.5 14.5H17.5C17.5 16.4 15.2 18 12 18C8.8 18 6.5 16.4 6.5 14.5Z"
                  fill="#0EA5E9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="12" cy="10.8" r="1.4" fill="currentColor" />
              </svg>
            </span>
            <span>CAP</span>
          </a>

          <span
            className={`hidden xl:inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide whitespace-nowrap shrink-0 border ${
              isLight
                ? 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/40'
                : 'bg-[#F7B93E]/15 text-[#FDE68A] border-[#F7B93E]/35'
            }`}
          >
            PHASE 1: DIGITAL TWIN &amp; SYSTEM ARCHITECTURE (MODELED DATA)
          </span>
        </div>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13.5px] font-semibold"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0EA5E9] ${
                isLight ? 'text-[#0A1D3B]/85' : 'text-white/85'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {onOpenDeck && (
            <button
              type="button"
              onClick={onOpenDeck}
              title="Open 12-Slide Presentation Deck"
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold tracking-tight whitespace-nowrap shrink-0 transition-all border cursor-pointer ${
                isLight
                  ? 'bg-[#E0F2FE] text-[#0A2D57] border-[#93C5FD] hover:bg-[#BAE6FD]'
                  : 'bg-white/12 text-white border-white/25 hover:bg-white/22'
              }`}
            >
              <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
              Slides
            </button>
          )}
          <a
            href="#simulator"
            className={`hidden sm:inline-flex items-center px-4 py-2 rounded-full text-xs font-bold tracking-tight whitespace-nowrap shrink-0 transition-all ${
              isLight
                ? 'bg-[#0A1D3B] text-white hover:bg-[#163B73]'
                : 'bg-white text-[#0A1D3B] hover:bg-[#E0F2FE]'
            }`}
          >
            Open Simulator
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
              isLight ? 'text-[#0A1D3B] hover:bg-[#EDF2F9]' : 'text-white hover:bg-white/10'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact status pill row on narrow/medium viewports (< xl) */}
      <div
        className={`xl:hidden border-t px-4 py-1 text-center text-[9.5px] sm:text-[10px] font-semibold tracking-wide truncate ${
          isLight
            ? 'bg-[#FEF3C7]/90 text-[#92400E] border-[#F59E0B]/30'
            : 'bg-[#0A1D3B]/95 text-[#FDE68A] border-white/10'
        }`}
      >
        PHASE 1: DIGITAL TWIN &amp; SYSTEM ARCHITECTURE (MODELED DATA)
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-white border-t border-[#DCE6F4] px-4 py-4 flex flex-col gap-1 shadow-lg"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0A1D3B] hover:bg-[#EDF2F9] transition-colors"
            >
              {link.label}
            </a>
          ))}
          {onOpenDeck && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDeck();
              }}
              className="mt-2 px-4 py-2.5 rounded-full bg-[#E0F2FE] text-[#0A2D57] border border-[#93C5FD] text-center text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Presentation className="w-4 h-4" aria-hidden="true" />
              12-Slide Presentation Deck
            </button>
          )}
          <a
            href="#simulator"
            onClick={() => setMobileOpen(false)}
            className="mt-2 px-4 py-2.5 rounded-full bg-[#0A1D3B] text-white text-center text-sm font-bold"
          >
            Open Simulator
          </a>
        </nav>
      )}
    </header>
  );
};

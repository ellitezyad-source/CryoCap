import React, { useEffect, useState } from 'react';
import { Menu, Presentation, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Simulator', href: '#simulator' },
  { label: 'Experiments', href: '#experiments' },
  { label: 'Materials', href: '#materials' },
  { label: 'Hardware', href: '#hardware' },
  { label: 'Roadmap', href: '#roadmap' },
];

export const Navbar: React.FC = () => {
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
          ? 'bg-white/95 backdrop-blur-md border-b border-[#DCE6F4] text-[#0E2F5E] shadow-sm'
          : 'bg-transparent text-white'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Wordmark and project status */}
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="#overview"
            className="inline-flex items-center gap-1.5 font-display font-extrabold text-lg sm:text-xl tracking-tight whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5FA8] rounded"
            aria-label="CryoCap home"
          >
            <span>CRYO</span>
            <img src="/cryocap.svg" alt="" className="w-7 h-7" />
            <span>CAP</span>
          </a>

          <span className="hidden xl:inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 bg-[#F5C04A] text-[#0A1430]">
            Prototype built · testing now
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
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#2E5FA8] ${
                isLight ? 'text-[#0E2F5E]/85' : 'text-white/85'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#simulator"
            className={`hidden md:inline-flex items-center px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors border ${
              isLight ? 'border-[#0A1430]/25 text-[#0A1430] hover:bg-[#DCE8F5]' : 'border-white/40 text-white hover:bg-white/15'
            }`}
          >
            Simulator
          </a>
          <a
            href="/presentation/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5C04A] text-[#0A1430] border-2 border-[#0A1430] text-xs font-bold whitespace-nowrap shrink-0 hover:bg-[#FFD470] transition-colors"
          >
            <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
            Presentation
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
              isLight ? 'text-[#0E2F5E] hover:bg-[#E3ECF7]' : 'text-white hover:bg-white/10'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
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
              className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#0E2F5E] hover:bg-[#E3ECF7] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#simulator"
            onClick={() => setMobileOpen(false)}
            className="mt-2 px-4 py-2.5 rounded-full bg-[#0E2F5E] text-white text-center text-sm font-bold"
          >
            Open Simulator
          </a>
        </nav>
      )}
    </header>
  );
};

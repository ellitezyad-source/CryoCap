import React from 'react';
import { ArrowDown, Presentation } from 'lucide-react';

interface HeroSectionProps {
  onJumpToSimulator: () => void;
}

const INK = '#0A1430';

// How the system works, as four small pictures
const STEPS = [
  {
    title: 'A frozen pouch',
    text: 'Water and Epsom salt. It stays cold for as long as it melts.',
    art: (
      <>
        <rect x="16" y="22" width="64" height="40" rx="9" fill="#A9D4F5" stroke={INK} strokeWidth="3.5" />
        <path d="M48 31v22M38.5 36.5l19 11M38.5 47.5l19-11" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: 'A small pump',
    text: 'It moves the cold liquid through soft tubes.',
    art: (
      <>
        <path d="M6 42h84" stroke="#3D8FE0" strokeWidth="9" />
        <circle cx="48" cy="42" r="23" fill="#2E5FA8" stroke={INK} strokeWidth="3.5" />
        <path d="M48 27v30M35 34.5l26 15M35 49.5l26-15" stroke="#F5C04A" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: 'A cooling cap',
    text: 'It takes the heat away from the scalp, so less of the drug reaches the hair.',
    art: (
      <>
        <path d="M28 46c0 34 40 34 40 0z" fill="#F4F8FD" stroke={INK} strokeWidth="3.5" />
        <path d="M22 46C22 2 74 2 74 46z" fill="#6E97CC" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M33 39c0-22 30-22 30 0M42 39c0-9 12-9 12 0" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: 'A watching controller',
    text: 'It reads the temperature and says when to change the pouch.',
    art: (
      <>
        <rect x="14" y="16" width="68" height="48" rx="8" fill="#0E2F5E" stroke={INK} strokeWidth="3.5" />
        <path d="M24 30c10 0 10 20 20 20h28" stroke="#63E08A" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M36 72h24" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onJumpToSimulator }) => (
  <section id="overview">
    <div className="hero-paint text-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 lg:pt-0 lg:min-h-[min(46vw,760px)] flex items-center">
        <div className="lg:w-[46%]">
          <h1 className="font-display font-bold text-[clamp(2.5rem,4.6vw,4.2rem)] leading-[1.06] [text-wrap:balance]">
            Cold that helps protect hair during chemotherapy
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-[#DCE8F5] max-w-[34ch] leading-relaxed">
            CryoCap cools the scalp with a frozen pouch and a small pump. It does not need a cooling machine.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="/presentation/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5C04A] text-[#0A1430] border-2 border-[#0A1430] font-bold hover:bg-[#FFD470] transition-colors"
            >
              <Presentation className="w-5 h-5" aria-hidden="true" />
              Open the presentation
            </a>
            <button
              type="button"
              onClick={onJumpToSimulator}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F4F8FD] text-[#0A1430] border-2 border-[#0A1430] font-bold hover:bg-white transition-colors cursor-pointer"
            >
              Try the simulator
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <img src="/hero-phone.webp" alt="" className="lg:hidden block w-full [mask-image:linear-gradient(transparent,black_30%)]" />
    </div>

    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 -mt-8 lg:-mt-12 relative">
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STEPS.map((s) => (
          <li key={s.title} className="panel-card p-5 flex sm:block items-center gap-4">
            <svg viewBox="0 0 96 80" fill="none" className="w-24 shrink-0 sm:w-32 sm:mx-auto" aria-hidden="true">
              {s.art}
            </svg>
            <div className="sm:text-center sm:mt-2">
              <h2 className="font-display font-bold text-xl">{s.title}</h2>
              <p className="mt-1 text-[15px] leading-snug text-[#24365A]">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

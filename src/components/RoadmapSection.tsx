import React, { useState } from 'react';
import { CITATIONS, JUDGE_QA, ROADMAP_PHASES } from '../data/cryocapData';
import { ChevronDown, CheckCircle2, Circle, Clock } from 'lucide-react';

export const RoadmapSection: React.FC = () => {
  const [citationsOpen, setCitationsOpen] = useState(false);
  const [qaOpen, setQaOpen] = useState(false);

  return (
    <section id="roadmap" className="pt-16 lg:pt-22">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7] mb-2">
            Development Timeline &amp; Translation Path
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#0A1D3B] [text-wrap:balance]">
            Phase 1 to clinical readiness
          </h2>
          <p className="mt-2 text-[#475569] max-w-[65ch]">
            A disciplined path from calibrated digital twin modeling to IRB-compliant physical bench validation,
            ethics-approved hospital pilots, and Egyptian regulatory clearance.
          </p>
        </div>

        {/* 3-Phase Roadmap Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {ROADMAP_PHASES.map((phase) => {
            const isCurrent = phase.status === 'Current';
            const isNext = phase.status === 'Next';
            return (
              <div
                key={phase.phase}
                className={`rounded-2xl p-6 border flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-[#0A1D3B] text-white border-[#0A1D3B] cryo-card-shadow'
                    : 'bg-white text-[#0A1D3B] border-[#DCE6F4] cryo-card-shadow'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono font-bold text-xs px-2.5 py-1 rounded-full ${
                        isCurrent
                          ? 'bg-[#0EA5E9] text-white'
                          : isNext
                          ? 'bg-[#FEF3C7] text-[#92400E]'
                          : 'bg-[#EDF2F9] text-[#475569]'
                      }`}
                    >
                      {phase.phase} · {phase.status}
                    </span>
                    <span className={`text-xs font-medium ${isCurrent ? 'text-[#94A3B8]' : 'text-[#64748B]'}`}>
                      {phase.timeframe}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl leading-snug">{phase.title}</h3>
                  <p className={`mt-2.5 text-sm leading-relaxed ${isCurrent ? 'text-[#CBD5E1]' : 'text-[#475569]'}`}>
                    {phase.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-xs">
                    {phase.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        {isCurrent ? (
                          <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] shrink-0 mt-0.5" />
                        ) : isNext ? (
                          <Clock className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-[#94A3B8] shrink-0 mt-0.5" />
                        )}
                        <span className={isCurrent ? 'text-[#E2E8F0]' : 'text-[#334155]'}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* NeoGuardian-style Hospital Pilot Readiness Banner */}
        <div className="rounded-3xl bg-[#0A1D3B] text-white p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center cryo-card-shadow">
          <div className="lg:col-span-6">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight leading-tight [text-wrap:balance]">
              Our hope is to test CryoCap with oncology units
            </h3>
            <p className="mt-2.5 text-sm text-[#CBD5E1] max-w-[50ch]">
              Strictly after physical bench verification (Phase 2), formal ethics/IRB approval, and these essential
              clinical additions:
            </p>
          </div>
          <div className="lg:col-span-6 divide-y divide-white/12 text-sm">
            {[
              ['4-zone parallel bladder cap', 'with dedicated NTC skin bead per zone'],
              ['Closed-loop pump control', 'modulating flow against live scalp readings'],
              ['Spill-free quick-disconnects', 'for safe, sterile 1 kg cartridge swaps'],
              ['12 V battery backup module', 'to run uninterrupted during clinic power cuts'],
              ['EDA / ISO 13485 / IEC 60601-1', 'regulatory & electrical safety certification'],
            ].map(([bold, rest]) => (
              <div key={bold} className="py-2.5 flex flex-wrap gap-x-1.5">
                <strong className="text-white font-bold">{bold}</strong>
                <span className="text-[#CBD5E1]">{rest}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expandable Accordions echoing NeoGuardian "Literature cited v" band */}
      <div className="border-t border-[#DCE6F4] bg-[#E6EDF7]/60">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#C1D3EB]/60">
          {/* Judge Q&A Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setQaOpen((o) => !o)}
              aria-expanded={qaOpen}
              className="w-full py-5 flex items-center justify-between text-left cursor-pointer group"
            >
              <span className="font-display font-extrabold text-base sm:text-lg text-[#0A1D3B] group-hover:text-[#0284C7] transition-colors">
                Key judge questions &amp; verified answers
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#0A1D3B] transition-transform duration-200 ${qaOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {qaOpen && (
              <div className="pb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {JUDGE_QA.map((item) => (
                  <div key={item.question} className="rounded-xl bg-white border border-[#DCE6F4] p-4">
                    <h4 className="font-display font-bold text-sm text-[#0A1D3B]">{item.question}</h4>
                    <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Literature Cited Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setCitationsOpen((o) => !o)}
              aria-expanded={citationsOpen}
              className="w-full py-5 flex items-center justify-between text-left cursor-pointer group"
            >
              <span className="font-display font-extrabold text-base sm:text-lg text-[#0A1D3B] group-hover:text-[#0284C7] transition-colors">
                Literature cited
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#0A1D3B] transition-transform duration-200 ${citationsOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {citationsOpen && (
              <ol className="pb-6 space-y-2.5 text-xs text-[#334155]">
                {CITATIONS.map((c, idx) => (
                  <li key={c.authors} className="rounded-xl bg-white border border-[#DCE6F4] p-3.5 flex gap-3">
                    <span className="font-mono font-bold text-[#0284C7] shrink-0">[{idx + 1}]</span>
                    <div>
                      <span className="font-bold text-[#0A1D3B]">{c.authors}.</span> {c.title}.{' '}
                      <span className="italic text-[#64748B]">{c.venue}.</span>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

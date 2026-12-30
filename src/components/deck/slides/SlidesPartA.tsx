import React from 'react';
import { ArrowRight, ExternalLink, FlaskConical, Play, Snowflake } from 'lucide-react';
import {
  ENERGY_BUDGET_SESSIONS,
  EUTECTIC_COMPARISONS,
  FIVE_UPGRADES,
} from '../../../data/slidesData';

const CONCEPT_RENDER_URL = '/src/assets/images/cryocap_concept_viz_1798650230037.jpg';

/* Reusable minimal CryoCap header inside light slides (1280×720 canvas) */
function SlideHeader({
  slideNum,
  kicker,
  title,
  tag,
}: {
  slideNum: string;
  kicker: string;
  title: string;
  tag?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-[#0A2D57]/20 pb-4 mb-6 shrink-0">
      <div>
        <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#03558C] mb-1.5">
          {kicker}
        </div>
        <h2 className="font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#062040]">
          {title}
        </h2>
      </div>
      <div className="flex items-center gap-3 shrink-0 pt-1">
        {tag && (
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/40 whitespace-nowrap">
            {tag}
          </span>
        )}
        <span className="font-mono text-[12px] font-bold text-[#0A2D57]/75 tabular-nums">
          {slideNum} / 12
        </span>
      </div>
    </div>
  );
}

/* SLIDE 1 — COVER (TITLE & IDENTITY) */
export function Slide1Cover({ onOpenSimulator }: { onOpenSimulator: () => void }) {
  return (
    <div className="relative w-full h-full poster-sky-bg text-[#062040] flex flex-col justify-between px-[72px] py-[56px] overflow-hidden">
      {/* Subtle crystalline poster grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #0A2D57 1px, transparent 1px), linear-gradient(to bottom, #0A2D57 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Top identity bar */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="inline-flex items-center gap-1.5 font-display text-[22px] font-extrabold tracking-tight text-[#062040]">
            <span>CRYO</span>
            <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
              <circle cx="14" cy="14" r="12.5" fill="#FFFFFF" stroke="#0A2D57" strokeWidth="1.9" />
              <path
                d="M7.5 16.5C7.5 12 10.4 8.8 14 8.8C17.6 8.8 20.5 12 20.5 16.5"
                fill="#0EA5E9"
                stroke="#0A2D57"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path d="M9.5 15.2C11.5 13.7 16.5 13.7 18.5 15.2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span>CAP</span>
          </div>
          <span className="h-5 w-px bg-[#0A2D57]/25" aria-hidden="true" />
          <span className="font-mono text-[13px] font-bold tracking-[0.12em] text-[#03558C]">
            BMED-05
          </span>
        </div>

        <div className="font-mono text-[11.5px] font-bold tracking-[0.06em] uppercase px-4 py-1.5 rounded-full bg-white/85 text-[#92400E] border border-[#D97706]/45 shadow-sm">
          Phase 1: Modeling &amp; Digital Twin Validation
        </div>
      </div>

      {/* Center hero */}
      <div className="relative z-10 grid grid-cols-12 gap-12 items-center my-auto">
        <div className="col-span-8">
          <div className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-[#03558C] mb-4">
            ISEF / BASEF · Biomedical Engineering
          </div>
          <h1 className="font-display text-[96px] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#062040] mb-6 drop-shadow-[0_2px_0_rgba(255,255,255,0.6)]">
            CryoCap
          </h1>
          <p className="text-[26px] leading-[1.35] text-[#0E3159] font-semibold max-w-[660px] mb-10">
            Semi-Automated Scalp Hypothermia System for Chemotherapy-Induced Alopecia Prevention
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenSimulator}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0A2D57] text-white font-semibold text-[15px] hover:bg-[#13427A] transition-colors shadow-md cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" aria-hidden="true" />
              Open Full Website &amp; Digital Twin
            </button>
            <div className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/80 border border-[#0A2D57]/25 text-[#062040] text-[14px] font-mono font-semibold">
              <ExternalLink className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
              cryo-cap.vercel.app
            </div>
          </div>
        </div>

        {/* Right NeoGuardian-inspired compact status card */}
        <div className="col-span-4">
          <div className="rounded-[24px] bg-white/95 text-[#0A2240] p-6 shadow-[0_18px_45px_-16px_rgba(7,34,68,0.28)] border-2 border-[#0A2D57]/15">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-display text-[17px] font-bold">Thermal Target</div>
                <div className="text-[12px] text-[#476A8F]">Phase 1 Calibrated Twin</div>
              </div>
              <span className="font-mono text-[10.5px] font-bold px-2.5 py-1 rounded-full bg-[#D1FAE5] text-[#065F46]">
                MODELED
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-2xl bg-[#EEF7FE] border border-[#BFDDF5] p-3.5">
                <div className="text-[11px] text-[#476A8F] font-semibold">Scalp Skin</div>
                <div className="font-mono text-[26px] font-bold text-[#062040] tabular-nums leading-tight mt-0.5">
                  18–22<span className="text-[13px] text-[#0284C7] ml-0.5">°C</span>
                </div>
              </div>
              <div className="rounded-2xl bg-[#EEF7FE] border border-[#BFDDF5] p-3.5">
                <div className="text-[11px] text-[#476A8F] font-semibold">PCM Plateau</div>
                <div className="font-mono text-[24px] font-bold text-[#0284C7] tabular-nums leading-tight mt-0.5">
                  −3.7<span className="text-[13px] ml-0.5">°C</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#0A2D57] text-white px-4 py-3 flex items-center justify-between">
              <span className="text-[12px] text-[#DCEEFB]">Prototype BOM</span>
              <span className="font-mono text-[16px] font-bold text-[#7DD3FC] tabular-nums">1,465 EGP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom waveform bar + exhibition info */}
      <div className="relative z-10 flex items-center justify-between pt-5 border-t border-[#0A2D57]/20">
        <div className="flex items-center gap-6 text-[13px] text-[#173B66] font-medium">
          <span className="font-mono font-bold text-[#062040]">Live exhibition demo ready</span>
          <span aria-hidden="true">·</span>
          <span>No human-subject testing (ISEF IRB compliant)</span>
        </div>
        <div className="flex items-end gap-[4px] h-[22px]" aria-hidden="true">
          {[0.3, 0.55, 0.4, 0.85, 0.6, 0.95, 0.5, 0.72, 1, 0.48, 0.68, 0.88, 0.45, 0.75, 0.5, 0.35, 0.6, 0.82, 0.4, 0.65].map((h, i) => (
            <span
              key={i}
              className="w-[3px] rounded-full bg-[#0A2D57]/60"
              style={{
                height: `${Math.round(h * 100)}%`,
                animation: `cryo-wave-bar ${1.2 + (i % 5) * 0.22}s ease-in-out ${i * 0.08}s infinite`,
                transformOrigin: 'bottom',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* SLIDE 2 — THE GAP & ENGINEERING OBJECTIVE */
export function Slide2GapObjective() {
  return (
    <div className="w-full h-full poster-sky-bg px-[64px] py-[44px] flex flex-col justify-between">
      <SlideHeader
        slideNum="02"
        kicker="Clinical Burden & Engineering Gap"
        title="The Gap & Engineering Objective"
      />

      {/* 3 Hero KPI Cards */}
      <div className="grid grid-cols-3 gap-6 my-auto">
        <div className="bg-white rounded-[24px] p-8 cryo-card-shadow border border-[#DCE6F4] flex flex-col justify-between">
          <div>
            <div className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0284C7] mb-3">
              Global &amp; Local Burden
            </div>
            <div className="font-display text-[72px] font-extrabold tracking-[-0.04em] text-[#0A1D3B] leading-none tabular-nums mb-4">
              65%
            </div>
            <p className="text-[17px] leading-[1.45] text-[#334155]">
              Cancer patients affected by chemotherapy-induced alopecia.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#EDF2F9] text-[13.5px] text-[#64748B]">
            <strong className="text-[#0A1D3B] font-mono tabular-nums">26,845</strong> new breast cancer cases/yr in Egypt (34.9% of female cancers — GLOBOCAN 2022).
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-8 cryo-card-shadow border border-[#DCE6F4] flex flex-col justify-between">
          <div>
            <div className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#059669] mb-3">
              Clinical Proof
            </div>
            <div className="font-display text-[72px] font-extrabold tracking-[-0.04em] text-[#059669] leading-none tabular-nums mb-4">
              50.5%
            </div>
            <p className="text-[17px] leading-[1.45] text-[#334155]">
              Hair preservation when scalp skin stays at <strong className="text-[#0A1D3B] font-mono">18–22°C</strong>.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#EDF2F9] text-[13.5px] text-[#64748B]">
            SCALP randomized trial (Nangia 2017, JAMA): <strong className="text-[#0A1D3B] font-mono tabular-nums">48/95</strong> cooled vs. <strong className="text-[#0A1D3B] font-mono">0%</strong> control.
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-8 cryo-card-shadow border border-[#DCE6F4] flex flex-col justify-between">
          <div>
            <div className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#DC2626] mb-3">
              Access Barrier
            </div>
            <div className="font-display text-[56px] font-extrabold tracking-[-0.04em] text-[#0A1D3B] leading-[1.08] tabular-nums mb-4 pt-2">
              $1,500–$3,000+
            </div>
            <p className="text-[17px] leading-[1.45] text-[#334155]">
              Commercial per-course cost (Paxman, DigniCap), locking out public &amp; NGO clinics.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#EDF2F9] text-[13.5px] text-[#64748B]">
            Requires dedicated refrigeration chillers, AC mains, and proprietary disposable cap kits.
          </div>
        </div>
      </div>

      {/* Engineering objective banner + prior-art honesty strip */}
      <div className="space-y-3 shrink-0">
        <div className="rounded-[20px] bg-[#0A1D3B] text-white px-8 py-6 flex items-center justify-between gap-8">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38BDF8] mb-1.5">
              Engineering Objective
            </div>
            <p className="font-display text-[22px] font-bold leading-[1.3] text-white">
              “Deliver sustained 18–22°C scalp cooling using a compressor-free MgSO₄ eutectic loop under 1,500 EGP in prototype components.”
            </p>
          </div>
          <div className="shrink-0 font-mono text-[13px] font-bold text-[#0A1D3B] bg-[#FDE4A3] px-4 py-2 rounded-xl tabular-nums">
            Target: 1,465 EGP
          </div>
        </div>

        <div className="flex items-center gap-3 text-[12.5px] text-[#475569] px-2">
          <span className="font-mono font-semibold text-[#0A1D3B] uppercase tracking-[0.08em]">Prior Art Note:</span>
          <span>
            Passive &amp; ice-pump coolers exist (e.g., US 4,566,455; Amma). CryoCap targets a flat eutectic plateau, bladder contact, digital Cooling Dose logging, and local low-cost manufacture.
          </span>
        </div>
      </div>
    </div>
  );
}

/* SLIDE 3 — SYSTEM ARCHITECTURE & EARLY LAB WORK */
export function Slide3Architecture() {
  const nodes = [
    { label: 'Swappable 1 kg', sub: 'MgSO₄ PCM Pouches', tone: 'bg-[#0E2852] text-white' },
    { label: '12 V DC Pump', sub: 'Active circulation', tone: 'bg-[#0284C7] text-white' },
    { label: '30% Glycerol', sub: 'Closed coolant loop', tone: 'bg-[#0EA5E9] text-white' },
    { label: 'Flat-Channel Cap', sub: 'ESP32 + 6 NTC sensors', tone: 'bg-[#059669] text-white' },
  ];

  return (
    <div className="w-full h-full poster-sky-bg px-[64px] py-[44px] flex flex-col justify-between">
      <SlideHeader
        slideNum="03"
        kicker="Closed-Loop Hardware Concept"
        title="System Architecture & Early Lab Work"
      />

      <div className="grid grid-cols-12 gap-7 items-stretch flex-1 min-h-0">
        {/* Left 60% (7 cols) — AI Concept Visualization + Flow Strip */}
        <div className="col-span-7 flex flex-col gap-4 min-h-0">
          <div className="relative flex-1 min-h-0 bg-[#F6F9FD] rounded-[24px] border border-[#DCE6F4] cryo-card-shadow overflow-hidden flex items-center justify-center">
            <img
              src={CONCEPT_RENDER_URL}
              alt="CryoCap closed-loop scalp cooling system AI concept visualization"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="absolute top-3.5 left-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] bg-[#0A1D3B]/90 text-[#FDE4A3] px-3 py-1 rounded-full">
              AI Concept Visualization
            </span>
            <span className="absolute bottom-3 right-3.5 font-mono text-[10.5px] text-[#475569] bg-white/85 px-2.5 py-1 rounded-md border border-[#DCE6F4]">
              Not a built prototype photograph
            </span>
          </div>

          {/* 4-node flow strip */}
          <div className="grid grid-cols-4 gap-2 shrink-0">
            {nodes.map((n, i) => (
              <div key={n.label} className="relative flex items-center">
                <div className={`w-full rounded-xl px-3 py-2.5 ${n.tone}`}>
                  <div className="font-display text-[13px] font-bold leading-tight">{n.label}</div>
                  <div className="text-[11px] opacity-85 mt-0.5 leading-tight">{n.sub}</div>
                </div>
                {i < nodes.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[#0A2D57] absolute -right-3 z-10 bg-[#CFE8FA] rounded-full p-0.5 shadow-sm" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right 40% (5 cols) — Preliminary Lab Materials */}
        <div className="col-span-5 flex flex-col gap-4 min-h-0">
          <div className="flex items-center justify-between px-1">
            <div className="font-display text-[16px] font-bold text-[#0A1D3B] flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              Preliminary Lab Materials
            </div>
            <span className="font-mono text-[10.5px] text-[#64748B] uppercase tracking-[0.08em]">
              Ref: CryoCap_3.pdf p.14
            </span>
          </div>

          {/* Material 1: MgSO4 solution prep schematic */}
          <div className="flex-1 bg-white rounded-[20px] border border-[#DCE6F4] p-5 cryo-card-shadow flex items-center gap-5">
            <div className="w-[126px] h-[126px] shrink-0 rounded-2xl bg-[#F0F7FF] border border-[#DCE6F4] flex items-center justify-center">
              <svg width="102" height="102" viewBox="0 0 100 100" aria-label="MgSO4 eutectic pouch prep schematic">
                <rect x="20" y="14" width="60" height="72" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
                <rect x="20" y="14" width="60" height="14" rx="4" fill="#0284C7" fillOpacity="0.2" stroke="#0284C7" strokeWidth="1.5" />
                <path d="M24 44 Q50 38 76 44 L76 78 Q76 82 70 82 L30 82 Q24 82 24 78 Z" fill="#0EA5E9" fillOpacity="0.35" />
                <text x="50" y="61" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0A1D3B" fontFamily="monospace">MgSO₄</text>
                <text x="50" y="74" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#0369A1" fontFamily="monospace">17.3 wt%</text>
                <line x1="28" y1="21" x2="72" y2="21" stroke="#0369A1" strokeWidth="1.5" strokeDasharray="3 2" />
              </svg>
            </div>
            <div>
              <div className="font-mono text-[11px] font-semibold text-[#0284C7] uppercase tracking-[0.08em]">Sample 01 · PCM</div>
              <h3 className="font-display text-[19px] font-bold text-[#0A1D3B] leading-snug mt-0.5">
                MgSO₄·7H₂O Solution Setup
              </h3>
              <p className="text-[13.5px] text-[#475569] leading-[1.45] mt-1.5">
                354 g Epsom salt dissolved in 646 g distilled water per kg, sealed flat in freezer zip pouches (85% fill).
              </p>
              <div className="mt-2 font-mono text-[10.5px] text-[#92400E] bg-[#FEF3C7] inline-block px-2 py-0.5 rounded">
                Drop-in slot for p.14 lab photo
              </div>
            </div>
          </div>

          {/* Material 2: 50 mL glycerol tube schematic */}
          <div className="flex-1 bg-white rounded-[20px] border border-[#DCE6F4] p-5 cryo-card-shadow flex items-center gap-5">
            <div className="w-[126px] h-[126px] shrink-0 rounded-2xl bg-[#F0F7FF] border border-[#DCE6F4] flex items-center justify-center">
              <svg width="102" height="102" viewBox="0 0 100 100" aria-label="50 mL aqueous glycerol sample tube schematic">
                <rect x="31" y="12" width="38" height="12" rx="3" fill="#0A1D3B" />
                <path d="M34 24 L66 24 L66 72 Q66 86 50 86 Q34 86 34 72 Z" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" />
                <path d="M36 44 L64 44 L64 72 Q64 83 50 83 Q36 83 36 72 Z" fill="#38BDF8" fillOpacity="0.45" />
                {[36, 46, 56, 66].map((y) => (
                  <line key={y} x1="36" y1={y} x2="43" y2={y} stroke="#0A1D3B" strokeWidth="1.2" />
                ))}
                <text x="53" y="64" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0A1D3B" fontFamily="monospace">50 mL</text>
              </svg>
            </div>
            <div>
              <div className="font-mono text-[11px] font-semibold text-[#059669] uppercase tracking-[0.08em]">Sample 02 · Coolant</div>
              <h3 className="font-display text-[19px] font-bold text-[#0A1D3B] leading-snug mt-0.5">
                30% Glycerol Tube (50 mL)
              </h3>
              <p className="text-[13.5px] text-[#475569] leading-[1.45] mt-1.5">
                Non-toxic aqueous glycerol coolant loop medium (ρ = 1,075 kg/m³, freeze point −9.5°C).
              </p>
              <div className="mt-2 font-mono text-[10.5px] text-[#92400E] bg-[#FEF3C7] inline-block px-2 py-0.5 rounded">
                Drop-in slot for p.14 lab photo
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* SLIDE 4 — CHEMISTRY & THERMAL STORAGE */
export function Slide4Chemistry() {
  const minT = -23;
  const maxT = 2;
  const toPct = (t: number) => ((t - minT) / (maxT - minT)) * 100;

  return (
    <div className="w-full h-full poster-sky-bg px-[64px] py-[44px] flex flex-col justify-between">
      <SlideHeader
        slideNum="04"
        kicker="Phase-Change Material Selection"
        title="Chemistry & Thermal Storage: Why MgSO₄?"
      />

      {/* Core recipe hero strip */}
      <div className="rounded-[18px] bg-white border border-[#DCE6F4] px-6 py-3.5 cryo-card-shadow flex items-center justify-between gap-5 shrink-0 mb-3.5">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] flex items-center justify-center shrink-0">
            <Snowflake className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0284C7] font-semibold">
              Verified Eutectic Recipe (Per 1 kg Cartridge)
            </div>
            <div className="font-display text-[18.5px] font-bold text-[#0A1D3B] mt-0.5 whitespace-nowrap">
              354 g Epsom salt (MgSO₄·7H₂O) + 646 g distilled water ={' '}
              <span className="text-[#0284C7]">17.3 wt% MgSO₄</span>
            </div>
          </div>
        </div>
        <div className="text-right shrink-0 border-l border-[#DCE6F4] pl-5">
          <div className="text-[10.5px] text-[#64748B] font-mono uppercase">Solid Hydrate</div>
          <div className="font-mono text-[18px] font-bold text-[#0A1D3B]">MgSO₄·11H₂O</div>
        </div>
      </div>

      {/* Horizontal Temperature Scale Comparison */}
      <div className="bg-white rounded-[22px] border border-[#DCE6F4] px-6 py-4 cryo-card-shadow flex-1 min-h-0 flex flex-col justify-between mb-3.5 overflow-hidden">
        <div className="flex items-center justify-between mb-2 shrink-0">
          <div className="font-display text-[16px] font-bold text-[#0A1D3B]">
            Eutectic Melting Point vs. Commercial Benchmark &amp; Plain Ice
          </div>
          <div className="flex items-center gap-3.5 font-mono text-[11px] text-[#64748B]">
            <span>−21°C (Frostbite risk)</span>
            <span className="text-[#0284C7] font-bold">Optimal: −3.7° to −5°C</span>
            <span>0°C (Warming drift)</span>
          </div>
        </div>

        {/* Scale bars */}
        <div className="space-y-1.5 my-auto">
          {EUTECTIC_COMPARISONS.map((item) => {
            const posPct = toPct(item.temp);
            return (
              <div
                key={item.name}
                className={`grid grid-cols-12 items-center gap-3 rounded-xl px-3.5 py-1.5 ${
                  item.highlight ? 'bg-[#E0F2FE] border border-[#0EA5E9]' : ''
                }`}
              >
                <div className="col-span-3 flex items-center gap-2">
                  <span
                    className={`font-display text-[14px] ${
                      item.highlight ? 'font-extrabold text-[#0A1D3B]' : 'font-semibold text-[#334155]'
                    }`}
                  >
                    {item.name}
                  </span>
                </div>

                {/* Track */}
                <div className="col-span-5 relative h-5 rounded-full bg-[#F1F5F9] overflow-visible">
                  {/* Optimal target band overlay */}
                  <div
                    className="absolute top-0 bottom-0 bg-[#10B981]/18 border-x border-[#10B981]/50"
                    style={{
                      left: `${toPct(-5.0)}%`,
                      width: `${toPct(-3.5) - toPct(-5.0)}%`,
                    }}
                  />
                  {/* Bar from 0°C left to temp */}
                  <div
                    className="absolute top-1 bottom-1 rounded-full transition-all"
                    style={{
                      left: `${Math.min(posPct, toPct(0))}%`,
                      width: `${Math.max(1.8, Math.abs(toPct(0) - posPct))}%`,
                      backgroundColor: item.color,
                    }}
                  />
                  {/* Marker dot */}
                  <div
                    className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-white ${
                      item.highlight ? 'w-4 h-4 bg-[#0284C7] shadow-md' : 'w-3 h-3'
                    }`}
                    style={{ left: `${posPct}%`, backgroundColor: item.color }}
                  />
                </div>

                <div className="col-span-2 font-mono text-[13px] font-bold tabular-nums text-right" style={{ color: item.highlight ? '#0369A1' : '#0A1D3B' }}>
                  {item.range}
                </div>
                <div className={`col-span-2 text-[11.5px] leading-tight ${item.highlight ? 'font-semibold text-[#0369A1]' : 'text-[#64748B]'}`}>
                  {item.note}
                </div>
              </div>
            );
          })}
        </div>

        {/* Scale axis ticks */}
        <div className="grid grid-cols-12 gap-3 pt-2 border-t border-[#EDF2F9] shrink-0">
          <div className="col-span-3" />
          <div className="col-span-5 flex justify-between font-mono text-[10.5px] text-[#64748B] tabular-nums">
            <span>−23°C</span>
            <span>−15°C</span>
            <span>−10°C</span>
            <span>−5°C</span>
            <span>0°C</span>
          </div>
          <div className="col-span-4 text-right font-mono text-[10.5px] text-[#64748B]">
            Ref: Pillay et al. 2005 · Genceli et al.
          </div>
        </div>
      </div>

      {/* Coolant strip */}
      <div className="rounded-[16px] bg-[#0A1D3B] text-white px-6 py-3 flex items-center justify-between gap-5 shrink-0">
        <div className="flex items-center gap-5">
          <div className="font-display text-[15px] font-bold text-[#38BDF8] whitespace-nowrap">
            30% Aqueous Glycerol Coolant
          </div>
          <div className="flex items-center gap-5 font-mono text-[13px] tabular-nums">
            <span>ρ = <strong>1,075</strong> kg/m³</span>
            <span className="text-white/30">|</span>
            <span>cₚ = <strong>3.7</strong> J/(g·K)</span>
            <span className="text-white/30">|</span>
            <span>Freeze pt = <strong className="text-[#7DD3FC]">−9.5°C</strong></span>
          </div>
        </div>
        <div className="text-[11.5px] text-[#FDE4A3] font-medium text-right whitespace-nowrap">
          Coil stored in −18°C freezer? Use ≥50% glycerol.
        </div>
      </div>
    </div>
  );
}

/* SLIDE 5 — THERMAL LOAD, ENERGY BUDGET & FLOW STRATEGY */
export function Slide5ThermalBudget() {
  return (
    <div className="w-full h-full poster-sky-bg px-[64px] py-[44px] flex flex-col justify-between">
      <SlideHeader
        slideNum="05"
        kicker="Scaled Heat-Transfer Sizing"
        title="Thermal Load, Energy Budget & Flow Strategy"
      />

      {/* Top row: 3 physical basis cards */}
      <div className="grid grid-cols-3 gap-5 shrink-0 mb-5">
        <div className="bg-white rounded-[20px] border border-[#DCE6F4] p-5 cryo-card-shadow">
          <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#64748B]">Adult Scalp Surface</div>
          <div className="font-mono text-[38px] font-bold text-[#0A1D3B] tabular-nums leading-tight mt-1">
            0.06 <span className="text-[16px] text-[#0284C7]">m²</span>
          </div>
          <div className="text-[13px] text-[#64748B] mt-1">Range: 507–740 cm² (Rao 1995)</div>
        </div>
        <div className="bg-white rounded-[20px] border border-[#DCE6F4] p-5 cryo-card-shadow">
          <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#64748B]">Initial Pull-Down Peak</div>
          <div className="font-mono text-[38px] font-bold text-[#DC2626] tabular-nums leading-tight mt-1">
            60 <span className="text-[16px] text-[#64748B]">W</span>
          </div>
          <div className="text-[13px] text-[#64748B] mt-1">First 15–30 min cooling scalp mass</div>
        </div>
        <div className="bg-white rounded-[20px] border border-[#DCE6F4] p-5 cryo-card-shadow">
          <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#64748B]">Steady Maintenance Hold</div>
          <div className="font-mono text-[38px] font-bold text-[#0284C7] tabular-nums leading-tight mt-1">
            10–20 <span className="text-[16px] text-[#64748B]">W</span>
          </div>
          <div className="text-[13px] text-[#64748B] mt-1">10–14 W modeled (Janssen 2005)</div>
        </div>
      </div>

      {/* Middle split: Energy budget bars + Flow strategy */}
      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        {/* Left: Energy budget */}
        <div className="col-span-7 bg-white rounded-[24px] border border-[#DCE6F4] p-7 cryo-card-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-display text-[20px] font-bold text-[#0A1D3B]">
                PCM Cartridge Mass Budget (Estimate)
              </h3>
              <span className="font-mono text-[11px] text-[#64748B]">200–250 kJ/kg · 70% usable</span>
            </div>
            <p className="text-[13px] text-[#64748B]">
              Total session includes pre-cooling, infusion, and post-infusion hold.
            </p>
          </div>

          <div className="space-y-5 my-auto">
            {ENERGY_BUDGET_SESSIONS.map((s) => (
              <div key={s.label}>
                <div className="flex items-baseline justify-between mb-2">
                  <div>
                    <span className="font-display text-[16px] font-bold text-[#0A1D3B]">{s.label}</span>
                    <span className="text-[13px] text-[#64748B] ml-2.5">{s.detail}</span>
                  </div>
                  <div className="font-mono text-[18px] font-bold text-[#0284C7] tabular-nums">
                    {s.minKg.toFixed(1)}–{s.maxKg.toFixed(1)} kg
                  </div>
                </div>
                <div className="h-6 rounded-full bg-[#EDF2F9] overflow-hidden relative">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0E2852] via-[#0284C7] to-[#38BDF8]"
                    style={{ width: `${s.pct}%` }}
                  />
                  {/* 1 kg cartridge tick guides */}
                  {[20, 40, 60, 80].map((t) => (
                    <span key={t} className="absolute top-0 bottom-0 w-px bg-white/70" style={{ left: `${t}%` }} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#EDF2F9] font-mono text-[11.5px] text-[#64748B]">
            <span>Each vertical tick = 1 kg swappable pouch</span>
            <span className="font-semibold text-[#0A1D3B]">Design core: 1 kg flat cartridges</span>
          </div>
        </div>

        {/* Right: Flow rate trade-off diagram */}
        <div className="col-span-5 bg-[#0A1D3B] text-white rounded-[24px] p-7 cryo-card-shadow flex flex-col justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8] mb-1">
              Full-Cap Flow Strategy
            </div>
            <h3 className="font-display text-[20px] font-bold leading-snug">
              300 / 150 / 75 mL/min Trade-Off
            </h3>
            <p className="text-[12.5px] text-[#94A3B8] mt-1">
              Qualitative trend pending empirical E1 / E5 bench measurements.
            </p>
          </div>

          {/* Crisp SVG trade-off curves */}
          <svg viewBox="0 0 380 190" className="w-full h-auto my-2" aria-label="Qualitative flow rate trade-off between pull-down power and coil residence time">
            <rect x="40" y="18" width="320" height="132" rx="8" fill="#0E2852" stroke="#1E3A6D" />
            {[50, 84, 118].map((y) => (
              <line key={y} x1="40" y1={y} x2="360" y2={y} stroke="#1E3A6D" strokeDasharray="3 3" />
            ))}
            {/* Pull-down power rises with flow */}
            <path d="M52 132 Q180 68 348 34" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
            {/* Residence time / coil effectiveness rises as flow slows */}
            <path d="M52 38 Q195 72 348 134" fill="none" stroke="#FDE4A3" strokeWidth="3.5" strokeLinecap="round" />
            <text x="60" y="34" fontSize="10.5" fill="#FDE4A3" fontFamily="monospace" fontWeight="700">Coil effectiveness (ε)</text>
            <text x="218" y="34" fontSize="10.5" fill="#38BDF8" fontFamily="monospace" fontWeight="700">Pull-down power</text>
            {/* X-axis markers */}
            {[
              { x: 64, lbl: '75 mL/m' },
              { x: 200, lbl: '150 mL/m' },
              { x: 336, lbl: '300 mL/m' },
            ].map((m) => (
              <g key={m.lbl}>
                <circle cx={m.x} cy="150" r="3.5" fill="#FFFFFF" />
                <text x={m.x} y="169" textAnchor="middle" fontSize="11" fill="#CBD5E1" fontFamily="monospace">
                  {m.lbl}
                </text>
              </g>
            ))}
          </svg>

          <div className="grid grid-cols-2 gap-3 text-[12px]">
            <div className="rounded-xl bg-white/8 p-3 border border-white/10">
              <div className="font-mono text-[#38BDF8] font-bold">Fast (300 mL/m)</div>
              <div className="text-[#CBD5E1] mt-0.5 leading-snug">Maximizes initial heat removal from warm scalp.</div>
            </div>
            <div className="rounded-xl bg-white/8 p-3 border border-white/10">
              <div className="font-mono text-[#FDE4A3] font-bold">Slow (75 mL/m)</div>
              <div className="text-[#CBD5E1] mt-0.5 leading-snug">Extends coil residence time for higher ε.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* SLIDE 6 — FIVE ENGINEERING UPGRADES */
export function Slide6Upgrades() {
  return (
    <div className="w-full h-full poster-sky-bg px-[64px] py-[44px] flex flex-col justify-between">
      <SlideHeader
        slideNum="06"
        kicker="Design Iteration From Modeling"
        title="Five Engineering Upgrades Caught Before Build"
      />

      {/* Column labels */}
      <div className="grid grid-cols-12 gap-4 px-5 pb-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#64748B] shrink-0">
        <div className="col-span-1">#</div>
        <div className="col-span-4">Original Concept (Flaw)</div>
        <div className="col-span-1 text-center">→</div>
        <div className="col-span-4">Upgraded Architecture</div>
        <div className="col-span-2 text-right">Modeled Impact</div>
      </div>

      {/* 5 Upgrade Rows */}
      <div className="space-y-3.5 my-auto">
        {FIVE_UPGRADES.map((u) => (
          <div
            key={u.id}
            className="grid grid-cols-12 gap-4 items-center bg-white rounded-[20px] px-5 py-4 border border-[#DCE6F4] cryo-card-shadow"
          >
            <div className="col-span-1 font-mono text-[22px] font-bold text-[#0284C7] tabular-nums">
              0{u.id}
            </div>
            <div className="col-span-4">
              <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-2.5 text-[15px] font-medium text-[#991B1B] line-through decoration-[#EF4444]/60">
                {u.before}
              </div>
            </div>
            <div className="col-span-1 flex justify-center">
              <div className="w-8 h-8 rounded-full bg-[#E0F2FE] flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              </div>
            </div>
            <div className="col-span-4">
              <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] px-4 py-2.5 text-[15.5px] font-bold text-[#0A1D3B]">
                {u.after}
              </div>
            </div>
            <div className="col-span-2 text-right">
              <span className="inline-block font-mono text-[13px] font-bold text-[#065F46] bg-[#D1FAE5] px-3 py-1.5 rounded-xl tabular-nums">
                {u.gain}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[#DCE6F4] text-[13px] text-[#475569] shrink-0">
        <span>Each flaw was identified quantitatively via heat-flow modeling prior to physical fabrication.</span>
        <span className="font-mono font-semibold text-[#0A1D3B]">Result: Safer, flatter, lower-pressure loop</span>
      </div>
    </div>
  );
}

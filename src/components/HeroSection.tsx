import React from 'react';
import { ArrowDown, Pause, Play, Presentation, ShieldCheck, ThermometerSnowflake } from 'lucide-react';
import type { FaultType, TelemetryPoint } from '../utils/physics';

interface HeroSectionProps {
  latest: TelemetryPoint;
  faultState: FaultType;
  doseMinutes: number;
  motionPaused: boolean;
  onToggleMotion: () => void;
  onJumpToSimulator: () => void;
  onTriggerDemoAlert: () => void;
  onOpenDeck?: () => void;
}

const KPI_CARDS = [
  {
    label: 'Prototype Cost (vs. $1,500–$3,000)',
    value: '1,465 EGP',
    sub: '≈ $27 USD · Compressor-free local build',
    accent: 'text-[#0A1D3B]',
  },
  {
    label: 'MgSO₄ Eutectic Plateau',
    value: '−3.7° to −3.9°C',
    sub: '354 g Epsom salt + 646 g distilled water / kg',
    accent: 'text-[#0284C7]',
  },
  {
    label: 'Clinical Scalp Skin Target',
    value: '18–22°C',
    sub: 'Modeled ~19.0°C (Layer B + eutectic + dry hair)',
    accent: 'text-[#059669]',
  },
  {
    label: 'Egypt Breast Cancer Burden',
    value: '26,845',
    sub: 'New cases in 2022 · 34.9% of female cancers (GLOBOCAN)',
    accent: 'text-[#0A1D3B]',
  },
];

// Deterministic waveform bar heights for NeoGuardian bottom edge strip
const WAVE_BARS = Array.from({ length: 76 }, (_, i) => {
  const distFromCenter = Math.abs(i - 54);
  const envelope = Math.max(0.18, Math.exp(-(distFromCenter * distFromCenter) / 280));
  const harmonic = 0.55 + 0.45 * Math.sin(i * 0.78);
  return Math.round(8 + 26 * envelope * harmonic);
});

export const HeroSection: React.FC<HeroSectionProps> = ({
  latest,
  faultState,
  doseMinutes,
  motionPaused,
  onToggleMotion,
  onJumpToSimulator,
  onTriggerDemoAlert,
  onOpenDeck,
}) => {
  const isAlarm = faultState !== 'none';

  return (
    <section id="overview" className="relative">
      {/* Dark Midnight Navy Hero matching NeoGuardian screenshots */}
      <div
        className={`relative hero-navy-grid text-white pt-28 sm:pt-32 lg:pt-36 pb-20 lg:pb-24 overflow-hidden ${
          motionPaused ? 'motion-paused' : ''
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-[13px] font-semibold text-[#7DD3FC] tracking-wide mb-4">
              ISEF / BASEF Biomedical Engineering · Semi-Automated Scalp Hypothermia
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2.35rem,4.8vw,4.1rem)] leading-[1.06] tracking-[-0.025em] text-white [text-wrap:balance]">
              Every follicle cooled.
              <br />
              Every session logged.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#CBD5E1] max-w-[58ch] leading-relaxed">
              Chemotherapy-induced alopecia affects roughly <strong className="text-white">65%</strong> of
              patients undergoing systemic treatment. Commercial compressor coolers cost{' '}
              <strong className="text-white">$1,500–$3,000</strong> per course—out of reach for most clinics.
              CryoCap pairs swappable <strong className="text-white">MgSO₄·11H₂O</strong> eutectic pouches with
              ESP32 skin-temperature dose logging for <strong className="text-white">1,465 EGP</strong>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onJumpToSimulator}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0A1D3B] font-bold text-sm hover:bg-[#E0F2FE] transition-colors cursor-pointer"
              >
                Launch Patient Simulator
                <ArrowDown className="w-4 h-4" />
              </button>
              <a
                href="#experiments"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                View E1–E6 Bench Plan
              </a>
              {onOpenDeck && (
                <button
                  type="button"
                  onClick={onOpenDeck}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#38BDF8]/18 border border-[#7DD3FC]/45 text-[#E0F2FE] font-semibold text-sm hover:bg-[#38BDF8]/28 transition-colors cursor-pointer"
                >
                  <Presentation className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                  12-Slide Deck
                </button>
              )}
            </div>
          </div>

          {/* Right Live Preview Monitor Card (echoing NeoGuardian Bed 4 Calm/Urgent card) */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div
              className={`w-full max-w-[400px] rounded-2xl bg-white text-[#0A1D3B] p-6 cryo-hero-card-shadow transition-all ${
                isAlarm ? 'ring-3 ring-[#F87171]' : 'ring-1 ring-white/20'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display font-bold text-xl tracking-tight text-[#0A1D3B]">
                    CryoCap Bench Twin
                  </h2>
                  <p className="text-xs font-medium text-[#64748B] mt-0.5">
                    Modeled sensor stream · {latest.phase}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase whitespace-nowrap ${
                    isAlarm
                      ? 'bg-[#DC2626] text-white'
                      : latest.inTargetZone
                      ? 'bg-[#D1FAE5] text-[#065F46]'
                      : 'bg-[#E0F2FE] text-[#0369A1]'
                  }`}
                >
                  {isAlarm ? 'ALARM' : latest.inTargetZone ? 'IN RANGE' : 'STANDBY'}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#F4F8FD] border border-[#DCE6F4]">
                <div>
                  <div className="text-[11px] font-semibold text-[#64748B]">Scalp Skin (T5/T6)</div>
                  <div className="font-mono font-bold text-3xl tabular-nums text-[#0A1D3B] leading-tight mt-0.5">
                    {latest.skinAvg.toFixed(1)}
                    <span className="text-sm font-medium text-[#64748B] ml-1">°C</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-[#64748B]">Target Dose Time</div>
                  <div className="font-mono font-bold text-3xl tabular-nums text-[#059669] leading-tight mt-0.5">
                    {doseMinutes.toFixed(1)}
                    <span className="text-sm font-medium text-[#64748B] ml-1">m</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs font-mono tabular-nums text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <ThermometerSnowflake className="w-3.5 h-3.5 text-[#0284C7]" />
                  T1 Bath {latest.t1Bath.toFixed(1).replace('-', '−')}°C
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                  3-Layer Guard
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onJumpToSimulator}
                  className="px-4 py-2.5 rounded-xl bg-[#0A1D3B] text-white text-xs font-bold hover:bg-[#163B73] transition-colors cursor-pointer"
                >
                  Open Monitor
                </button>
                <button
                  type="button"
                  onClick={onTriggerDemoAlert}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    isAlarm
                      ? 'bg-[#FEE2E2] text-[#991B1B] hover:bg-[#FECACA]'
                      : 'bg-[#EDF2F9] text-[#0A1D3B] hover:bg-[#DCE6F4]'
                  }`}
                >
                  {isAlarm ? 'View Active Fault' : 'Test Fault Alert'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Thermal Waveform Strip (echoing NeoGuardian audio bar visualizer) */}
        <div className="mt-14 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-[3px] h-9 overflow-hidden" aria-hidden="true">
            {WAVE_BARS.map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-full origin-bottom animate-wave-bar transition-colors duration-300"
                style={{
                  height: `${isAlarm ? Math.min(36, h * 1.12) : Math.max(6, Math.round(h * 0.42))}px`,
                  backgroundColor: isAlarm
                    ? i > 36
                      ? 'rgba(248, 113, 113, 0.85)'
                      : 'rgba(248, 113, 113, 0.35)'
                    : 'rgba(125, 211, 252, 0.35)',
                  animationDelay: `${(i % 12) * 0.14}s`,
                  animationDuration: isAlarm ? '1.1s' : '2.8s',
                }}
              />
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-[#94A3B8]">
            <span>
              Phase 1 Digital Twin · No human-subject testing conducted (ISEF/BASEF safety compliant)
            </span>
            <button
              type="button"
              onClick={onToggleMotion}
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-white font-medium whitespace-nowrap cursor-pointer"
            >
              {motionPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              {motionPaused ? 'Resume motion' : 'Pause motion'}
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Card KPI Strip beneath the hero split */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 -mt-9 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KPI_CARDS.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl bg-white border border-[#DCE6F4] p-5 cryo-card-shadow flex flex-col justify-between"
            >
              <div className="text-xs font-semibold text-[#64748B]">{kpi.label}</div>
              <div className={`mt-2 font-display font-extrabold text-2xl sm:text-[26px] tracking-tight tabular-nums ${kpi.accent}`}>
                {kpi.value}
              </div>
              <div className="mt-1.5 text-xs text-[#475569] leading-snug">{kpi.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

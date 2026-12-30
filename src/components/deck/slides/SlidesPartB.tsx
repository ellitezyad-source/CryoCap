import React from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Play,
  ShieldCheck,
} from 'lucide-react';
import {
  DECK_CITATIONS,
  DECK_COMPETITION,
  E1_E6_MATRIX,
} from '../../../data/slidesData';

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
    <div className="flex items-start justify-between gap-6 border-b border-[#0A2D57]/20 pb-4 mb-5 shrink-0">
      <div>
        <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#03558C] mb-1">
          {kicker}
        </div>
        <h2 className="font-display text-[35px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#062040]">
          {title}
        </h2>
      </div>
      <div className="flex items-center gap-3 shrink-0 pt-1">
        {tag && (
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.05em] px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/40 whitespace-nowrap">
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

/* SLIDE 7 — DIGITAL TWIN & COOLING DOSE */
export function Slide7DigitalTwin({ onOpenSimulator }: { onOpenSimulator: () => void }) {
  return (
    <div className="w-full h-full poster-sky-bg px-[64px] py-[44px] flex flex-col justify-between">
      <SlideHeader
        slideNum="07"
        kicker="Interactive Software Platform · cryo-cap.vercel.app"
        title="Digital Twin & “Cooling Dose” Record"
        tag="Modeled Data"
      />

      <div className="grid grid-cols-12 gap-7 items-stretch flex-1 min-h-0">
        {/* Left: Live CryoCap Dashboard Screenshot */}
        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          <div className="flex-1 min-h-0 rounded-[22px] overflow-hidden border border-[#0A2D57]/15 bg-white cryo-hero-card-shadow flex flex-col">
            <div className="flex-1 min-h-0 bg-[#F4F8FD] flex items-center justify-center p-2">
              <img
                src="/assets/cryocap_dashboard_preview.png"
                alt="Live CryoCap Digital Twin Patient Simulation and Telemetry Dashboard"
                className="w-full h-full object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="shrink-0 px-4 py-3 bg-[#0A2D57] flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] font-semibold text-[#DCEEFB]">
                Live capture · cryo-cap.vercel.app simulator
              </span>
              <button
                type="button"
                onClick={onOpenSimulator}
                className="inline-flex items-center gap-2 font-semibold text-[13px] bg-[#0EA5E9] hover:bg-[#0284C7] text-white px-4 py-1.5 rounded-lg transition-colors shadow-md cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                Launch Interactive Twin
              </button>
            </div>
          </div>
        </div>

        {/* Right: 3 Innovation Callouts */}
        <div className="col-span-5 flex flex-col justify-between gap-4">
          <div className="bg-[#0A1D3B] text-white rounded-[22px] p-6 cryo-card-shadow flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-2.5 text-[#38BDF8] font-mono text-[11px] uppercase tracking-[0.12em] font-semibold mb-2">
              <Activity className="w-4 h-4" aria-hidden="true" />
              Most Original Contribution
            </div>
            <h3 className="font-display text-[22px] font-bold mb-2">
              Cooling Dose Record
            </h3>
            <p className="text-[14.5px] leading-[1.48] text-[#CBD5E1]">
              Tracks cumulative minutes spent inside the <strong className="text-white font-mono">18–22°C</strong> scalp target zone—even Paxman’s registry lacked session-by-session skin temperature logging.
            </p>
          </div>

          <div className="bg-white rounded-[22px] p-5 border border-[#DCE6F4] cryo-card-shadow flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-[#DC2626] font-mono text-[11px] uppercase tracking-[0.12em] font-semibold mb-1.5">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
              Live Telemetry &amp; Fault Tester
            </div>
            <h3 className="font-display text-[19px] font-bold text-[#0A1D3B] mb-1">
              T1–T6 + Safety Simulation
            </h3>
            <p className="text-[14px] leading-[1.45] text-[#475569]">
              Models all 6 sensors in real time, fires automated <strong className="text-[#0A1D3B]">1 kg cartridge-swap alerts</strong>, and tests MOSFET stuck-ON / pump-stall cut-offs.
            </p>
          </div>

          <div className="bg-white rounded-[22px] p-5 border border-[#DCE6F4] cryo-card-shadow flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-[#059669] font-mono text-[11px] uppercase tracking-[0.12em] font-semibold mb-1.5">
              <Download className="w-4 h-4" aria-hidden="true" />
              Phase 2 Ready Pipeline
            </div>
            <h3 className="font-display text-[19px] font-bold text-[#0A1D3B] mb-1">
              ESP32-Format CSV Export
            </h3>
            <p className="text-[14px] leading-[1.45] text-[#475569]">
              Downloads 10-second structured <code className="font-mono text-[13px] bg-[#F1F5F9] px-1.5 py-0.5 rounded text-[#0A1D3B]">.csv</code> logs matching our firmware schema for direct model-vs-bench overlay.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* SLIDE 8 — CALIBRATED HEAT-FLOW MODEL PREDICTIONS */
export function Slide8ModelPredictions() {
  // Chart A coordinate helpers (0-40 min, 14-39 °C)
  const xA = (m: number) => 54 + (m / 40) * 410;
  const yA = (t: number) => 228 - ((t - 14) / 25) * 192;

  const makeCurve = (holdTemp: number) => {
    const pts: string[] = [];
    for (let m = 0; m <= 40; m += 1) {
      let temp = 37;
      if (m <= 10) {
        temp = 37;
      } else {
        const dt = m - 10;
        temp = holdTemp + (37 - holdTemp) * Math.exp(-dt / 4.2);
      }
      pts.push(`${xA(m).toFixed(1)},${yA(temp).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  // Chart B (E4 contact layer dot/range plot)
  const e4Data = [
    { label: 'Bare (no layer)', val: 2, min: 0.5, max: 4.5, inTarget: false },
    { label: 'Wet cotton cloth', val: 1, min: 0, max: 3.5, inTarget: false },
    { label: 'Damp hair pad', val: 7, min: 4.5, max: 10, inTarget: false },
    { label: 'Dry hair pad', val: 19, min: 16, max: 22, inTarget: true },
    { label: 'Double dry pad', val: 25, min: 22, max: 28, inTarget: false },
  ];
  const xB = (t: number) => 148 + (t / 32) * 320;

  return (
    <div className="w-full h-full poster-sky-bg px-[64px] py-[44px] flex flex-col justify-between">
      <SlideHeader
        slideNum="08"
        kicker="Heat-Flow Model (Calibrated to Published 18°C Paxman Point)"
        title="Calibrated Heat-Flow Model Predictions"
        tag="Modeled (±2–3°C) — Pending Validation"
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        {/* Chart A — 40-min Run Curves */}
        <div className="col-span-6 bg-white rounded-[24px] border border-[#DCE6F4] p-6 cryo-card-shadow flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-display text-[18px] font-bold text-[#0A1D3B]">
                Chart A · 40-Min Bench Run (Dry Hair Pad)
              </h3>
              <p className="text-[12px] text-[#64748B]">
                0–10m warm-up · 10–30m pull-down · 30–40m hold average
              </p>
            </div>
            <span className="font-mono text-[10.5px] font-bold text-[#059669] bg-[#D1FAE5] px-2 py-0.5 rounded">
              ~3.4 W removed
            </span>
          </div>

          <svg viewBox="0 0 530 265" className="w-full h-auto my-auto" aria-label="Modeled 40 minute cooling curves comparing Layer B eutectic, Layer B ice, and Layer A eutectic">
            {/* Phase backgrounds */}
            <rect x={xA(0)} y={36} width={xA(10) - xA(0)} height={192} fill="#FEF3C7" fillOpacity="0.35" />
            <rect x={xA(30)} y={36} width={xA(40) - xA(30)} height={192} fill="#E0F2FE" fillOpacity="0.45" />

            {/* 18-22°C target shaded band */}
            <rect
              x={xA(0)}
              y={yA(22)}
              width={xA(40) - xA(0)}
              height={yA(18) - yA(22)}
              fill="#10B981"
              fillOpacity="0.2"
            />
            <line x1={xA(0)} y1={yA(18)} x2={xA(40)} y2={yA(18)} stroke="#059669" strokeDasharray="4 3" strokeWidth="1" />
            <line x1={xA(0)} y1={yA(22)} x2={xA(40)} y2={yA(22)} stroke="#059669" strokeDasharray="4 3" strokeWidth="1" />

            {/* Gridlines */}
            {[15, 20, 25, 30, 35].map((t) => (
              <g key={t}>
                <line x1={xA(0)} y1={yA(t)} x2={xA(40)} y2={yA(t)} stroke="#E2E8F0" strokeWidth="1" />
                <text x={xA(0) - 8} y={yA(t) + 4} textAnchor="end" fontSize="11" fill="#64748B" fontFamily="monospace">
                  {t}°
                </text>
              </g>
            ))}

            {/* Curves */}
            <polyline fill="none" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" points={makeCurve(22.0)} />
            <polyline fill="none" stroke="#64748B" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round" points={makeCurve(20.3)} />
            <polyline fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" points={makeCurve(19.0)} />

            {/* Phase titles */}
            <text x={xA(5)} y={28} textAnchor="middle" fontSize="10.5" fill="#92400E" fontFamily="monospace" fontWeight="600">Warm-up</text>
            <text x={xA(20)} y={28} textAnchor="middle" fontSize="10.5" fill="#475569" fontFamily="monospace" fontWeight="600">Pull-down</text>
            <text x={xA(35)} y={28} textAnchor="middle" fontSize="10.5" fill="#0369A1" fontFamily="monospace" fontWeight="600">Hold</text>
            <text x={xA(2)} y={yA(19.4)} fontSize="9.5" fill="#065F46" fontFamily="monospace" fontWeight="700">18–22°C target</text>

            {/* Right-end labels */}
            <text x={xA(40) + 6} y={yA(22.0) + 2} fontSize="10" fill="#C2410C" fontFamily="monospace" fontWeight="700">22° A</text>
            <text x={xA(40) + 6} y={yA(20.3) + 3} fontSize="10" fill="#475569" fontFamily="monospace" fontWeight="700">20° Ice</text>
            <text x={xA(40) + 6} y={yA(19.0) + 5} fontSize="10" fill="#0284C7" fontFamily="monospace" fontWeight="700">19° B</text>

            {/* X-axis ticks */}
            {[0, 10, 20, 30, 40].map((m) => (
              <text key={m} x={xA(m)} y={248} textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="monospace">
                {m}m
              </text>
            ))}
          </svg>

          <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-[#EDF2F9] text-center">
            <div className="rounded-xl bg-[#F0F7FF] py-2 px-2">
              <div className="font-mono text-[16px] font-bold text-[#0284C7] tabular-nums">≈ 1.3°C</div>
              <div className="text-[11px] text-[#475569]">Eutectic vs. ice</div>
            </div>
            <div className="rounded-xl bg-[#F0F7FF] py-2 px-2">
              <div className="font-mono text-[16px] font-bold text-[#0A1D3B] tabular-nums">≈ 2.3°C</div>
              <div className="text-[11px] text-[#475569]">Bladder vs. tubes</div>
            </div>
            <div className="rounded-xl bg-[#D1FAE5]/60 py-2 px-2">
              <div className="font-mono text-[16px] font-bold text-[#065F46] tabular-nums">≈ 3.4 W</div>
              <div className="text-[11px] text-[#065F46]">Heat removed (dry)</div>
            </div>
          </div>
        </div>

        {/* Chart B — E4 Contact & Hair Insulation Dot/Range Plot */}
        <div className="col-span-6 bg-white rounded-[24px] border border-[#DCE6F4] p-6 cryo-card-shadow flex flex-col justify-between">
          <div>
            <h3 className="font-display text-[18px] font-bold text-[#0A1D3B]">
              Chart B · Contact &amp; Hair Insulation (E4)
            </h3>
            <p className="text-[12px] text-[#64748B]">
              Modeled steady-state scalp skin °C (dot = prediction, bar = ±range)
            </p>
          </div>

          <svg viewBox="0 0 510 265" className="w-full h-auto my-auto" aria-label="Modeled E4 dot range plot of scalp skin temperature by hair contact layer">
            {/* Green 18–22°C target vertical band */}
            <rect
              x={xB(18)}
              y={26}
              width={xB(22) - xB(18)}
              height={202}
              fill="#10B981"
              fillOpacity="0.18"
            />
            <line x1={xB(18)} y1={26} x2={xB(18)} y2={228} stroke="#059669" strokeDasharray="4 3" strokeWidth="1" />
            <line x1={xB(22)} y1={26} x2={xB(22)} y2={228} stroke="#059669" strokeDasharray="4 3" strokeWidth="1" />
            <text x={xB(20)} y={18} textAnchor="middle" fontSize="10" fill="#065F46" fontFamily="monospace" fontWeight="700">18–22°C Target</text>

            {/* Vertical grid */}
            {[0, 10, 20, 30].map((t) => (
              <g key={t}>
                <line x1={xB(t)} y1={26} x2={xB(t)} y2={228} stroke="#E2E8F0" strokeWidth="1" />
                <text x={xB(t)} y={248} textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="monospace">
                  {t}°C
                </text>
              </g>
            ))}

            {/* Dot + range rows */}
            {e4Data.map((d, idx) => {
              const y = 52 + idx * 38;
              return (
                <g key={d.label}>
                  <text x={136} y={y + 5} textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0A1D3B">
                    {d.label}
                  </text>
                  <line x1={xB(d.min)} y1={y} x2={xB(d.max)} y2={y} stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
                  <circle
                    cx={xB(d.val)}
                    cy={y}
                    r="8"
                    fill={d.inTarget ? '#059669' : '#0284C7'}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                  <text
                    x={xB(d.max) + 10}
                    y={y + 4}
                    fontSize="12"
                    fontWeight="700"
                    fill={d.inTarget ? '#065F46' : '#0A1D3B'}
                    fontFamily="monospace"
                  >
                    ~{d.val}°C
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="pt-2 border-t border-[#EDF2F9] text-[12.5px] text-[#475569]">
            <strong className="text-[#0284C7]">&lt;18°C is spare margin, not failure:</strong> controller slows pump flow to prevent overcooling.
          </div>
        </div>
      </div>

      {/* Bottom honest caveat strip */}
      <div className="mt-4 rounded-2xl bg-[#FEF3C7]/70 border border-[#F59E0B]/40 px-6 py-3 flex items-center justify-between gap-4 text-[12.5px] text-[#78350F] shrink-0">
        <span>
          <strong>Clinical Caveat:</strong> Hair retention depends strongly on chemo regimen (Dutch registry, n = 7,424: <strong>78%</strong> taxanes · <strong>40%</strong> anthracyclines · <strong>45%</strong> combinations)—clinical efficacy requires trials.
        </span>
      </div>
    </div>
  );
}

/* SLIDE 9 — 10×10 cm BENCH TEST RIG & 3-LAYER SAFETY CHAIN */
export function Slide9BenchAndSafety() {
  const layers = [
    { y: 20, h: 26, w: 138, x: 141, fill: '#E2E8F0', stroke: '#475569', label: '1 kg Water Bottle', note: 'Constant pressure' },
    { y: 52, h: 24, w: 280, x: 70, fill: '#F8FAFC', stroke: '#64748B', label: 'Polystyrene Lid (2–3 cm)', note: 'Top heat barrier' },
    { y: 82, h: 28, w: 260, x: 80, fill: '#0EA5E9', stroke: '#0369A1', label: 'Cooling Layer A / B', note: '50 mL/min glycerol', lightText: true },
    { y: 116, h: 20, w: 260, x: 80, fill: '#FDE4A3', stroke: '#D97706', label: 'Hair Pad (~3 mm)', note: 'Swapped in E4' },
    { y: 142, h: 16, w: 260, x: 80, fill: '#CBD5E1', stroke: '#0A1D3B', label: 'Al Foil Skin + T5, T6', note: 'Skin surface avg' },
    { y: 164, h: 22, w: 260, x: 80, fill: '#FECACA', stroke: '#DC2626', label: '2 mm EVA Foam Tissue', note: 'Scalp resistance' },
    { y: 192, h: 26, w: 260, x: 80, fill: '#94A3B8', stroke: '#0A1D3B', label: '2 mm Al Core @ 37°C + T4', note: 'Simulated blood', lightText: true },
    { y: 224, h: 24, w: 260, x: 80, fill: '#FED7AA', stroke: '#C2410C', label: '4 × 3.3 Ω 5 W Resistors', note: '13.2 Ω · 10.9 W' },
    { y: 254, h: 36, w: 290, x: 65, fill: '#F1F5F9', stroke: '#64748B', label: '5 cm Polystyrene Base', note: 'Heat pushed up' },
  ];

  const pinout = [
    { ch: 'T1', pin: 'GPIO 36', role: 'Bath probe' },
    { ch: 'T2', pin: 'GPIO 39', role: 'Supply inlet' },
    { ch: 'T3', pin: 'GPIO 34', role: 'Return outlet' },
    { ch: 'T4', pin: 'GPIO 35', role: '37°C Al core' },
    { ch: 'T5', pin: 'GPIO 32', role: 'Skin center' },
    { ch: 'T6', pin: 'GPIO 33', role: 'Skin edge' },
  ];

  return (
    <div className="w-full h-full poster-sky-bg px-[64px] py-[44px] flex flex-col justify-between">
      <SlideHeader
        slideNum="09"
        kicker="Hardware Architecture & Fail-Safe Protection"
        title="10×10 cm Bench Test Rig & 3-Layer Safety Chain"
      />

      <div className="grid grid-cols-12 gap-7 items-stretch flex-1 min-h-0">
        {/* Left: Layered Cross-Section SVG */}
        <div className="col-span-6 bg-white rounded-[24px] border border-[#DCE6F4] p-6 cryo-card-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-display text-[18px] font-bold text-[#0A1D3B]">
              10×10 cm Test Plate (0.01 m² = 1/6 Scalp)
            </h3>
            <span className="font-mono text-[11px] font-bold text-[#0284C7] bg-[#E0F2FE] px-2.5 py-0.5 rounded-full">
              50 mL/min
            </span>
          </div>

          <svg viewBox="0 0 532 306" className="w-full h-auto my-auto" aria-label="Cross-section schematic of the 10 by 10 centimeter CryoCap heated bench test plate">
            <defs>
              <marker id="arrBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
              </marker>
            </defs>
            {/* Coolant arrows on left */}
            <path d="M22 92 L72 92" stroke="#0284C7" strokeWidth="3" markerEnd="url(#arrBlue)" />
            <path d="M72 102 L22 102" stroke="#EA580C" strokeWidth="3" />
            <text x="18" y="84" fontSize="9.5" fill="#0284C7" fontFamily="monospace" fontWeight="700">T2 IN</text>
            <text x="18" y="116" fontSize="9.5" fill="#EA580C" fontFamily="monospace" fontWeight="700">T3 OUT</text>

            {/* Layer stack */}
            {layers.map((l) => (
              <g key={l.label}>
                <rect
                  x={l.x}
                  y={l.y}
                  width={l.w}
                  height={l.h}
                  rx="6"
                  fill={l.fill}
                  stroke={l.stroke}
                  strokeWidth="1.6"
                />
                <text
                  x={l.x + l.w / 2}
                  y={l.y + l.h / 2 + 4}
                  textAnchor="middle"
                  fontSize={l.h <= 18 ? '10' : '11.5'}
                  fontWeight="700"
                  fill={l.lightText ? '#FFFFFF' : '#0A1D3B'}
                >
                  {l.label}
                </text>
                <line x1={362} y1={l.y + l.h / 2} x2={376} y2={l.y + l.h / 2} stroke="#94A3B8" strokeDasharray="2 2" />
                <text x={382} y={l.y + l.h / 2 + 4} fontSize="11" fill="#475569" fontFamily="monospace">
                  {l.note}
                </text>
              </g>
            ))}

            {/* Sensor markers positioned clear of centered text */}
            <circle cx={96} cy={150} r="4.2" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx={324} cy={150} r="4.2" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx={96} cy={205} r="4.2" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.2" />
          </svg>

          <div className="text-[12px] text-[#64748B] flex items-center justify-between pt-2 border-t border-[#EDF2F9]">
            <span>Flow scaled 1/6 of 300 mL/min full-cap target</span>
            <span className="font-mono font-semibold text-[#0A1D3B]">12 V × 4 series resistors</span>
          </div>
        </div>

        {/* Right: ESP32 Pinout + 3-Layer Safety Chain */}
        <div className="col-span-6 flex flex-col gap-5 justify-between">
          {/* ESP32 Pinout Card */}
          <div className="bg-white rounded-[24px] border border-[#DCE6F4] p-6 cryo-card-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <Cpu className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                <h3 className="font-display text-[19px] font-bold text-[#0A1D3B]">
                  ESP32 Pinout &amp; NTC Sensing
                </h3>
              </div>
              <span className="font-mono text-[11px] text-[#64748B]">10 kΩ dividers · 10 s log</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-3">
              {pinout.map((p) => (
                <div key={p.ch} className="rounded-xl bg-[#F6F9FD] border border-[#DCE6F4] px-3 py-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[14px] font-bold text-[#0284C7]">{p.ch}</span>
                    <span className="font-mono text-[11px] font-semibold text-[#0A1D3B]">{p.pin}</span>
                  </div>
                  <div className="text-[11.5px] text-[#64748B] mt-0.5">{p.role}</div>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-[#0A1D3B] text-white px-4 py-2.5 flex items-center justify-between font-mono text-[13px]">
              <span>Heater Gate · <strong className="text-[#38BDF8]">IRLZ44N MOSFET</strong></span>
              <span className="text-[#FDE4A3] font-bold">GPIO 25 (PWM)</span>
            </div>
          </div>

          {/* 3-Layer Safety Chain Card */}
          <div className="bg-white rounded-[24px] border border-[#DCE6F4] p-6 cryo-card-shadow flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#059669]" aria-hidden="true" />
                <h3 className="font-display text-[19px] font-bold text-[#0A1D3B]">
                  3-Layer Heater Safety Chain
                </h3>
              </div>
              <span className="font-mono text-[11px] font-bold text-[#065F46] bg-[#D1FAE5] px-2.5 py-0.5 rounded-full">
                Independent
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-auto">
              <div className="rounded-2xl bg-[#FEF2F2] border border-[#FECACA] p-4 flex flex-col justify-between">
                <div className="font-mono text-[10.5px] font-bold text-[#DC2626] uppercase whitespace-nowrap">Layer 1 · Fuse</div>
                <div className="font-display text-[18px] font-extrabold text-[#0A1D3B] mt-1">2 A Fuse</div>
                <div className="text-[12px] text-[#475569] mt-1.5 leading-snug">Stops short circuits &amp; moisture faults</div>
              </div>
              <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-4 flex flex-col justify-between">
                <div className="font-mono text-[10.5px] font-bold text-[#B45309] uppercase whitespace-nowrap">Layer 2 · Hardware</div>
                <div className="font-display text-[18px] font-extrabold text-[#0A1D3B] mt-1">KSD301 60°C</div>
                <div className="text-[12px] text-[#475569] mt-1.5 leading-snug">NC switch cuts power if MOSFET sticks</div>
              </div>
              <div className="rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] p-4 flex flex-col justify-between">
                <div className="font-mono text-[10.5px] font-bold text-[#059669] uppercase whitespace-nowrap">Layer 3 · Firmware</div>
                <div className="font-display text-[18px] font-extrabold text-[#0A1D3B] mt-1">45°C Cut-off</div>
                <div className="text-[12px] text-[#475569] mt-1.5 leading-snug">ESP32 disables PWM on overheat / fault</div>
              </div>
            </div>

            <div className="mt-3 text-[12px] font-semibold text-[#0A1D3B] bg-[#F1F5F9] rounded-xl px-4 py-2 text-center">
              Bench testing only — zero human-subject testing (ISEF IRB rules)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* SLIDE 10 — SIX-EXPERIMENT VALIDATION PROTOCOL (E1–E6) */
export function Slide10Protocol() {
  return (
    <div className="w-full h-full poster-sky-bg px-[64px] py-[44px] flex flex-col justify-between">
      <SlideHeader
        slideNum="10"
        kicker="Single-Variable Bench Plan"
        title="Six-Experiment Validation Protocol (E1–E6)"
      />

      {/* Matrix Table */}
      <div className="bg-white rounded-[24px] border border-[#DCE6F4] cryo-card-shadow overflow-hidden my-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0A1D3B] text-white font-mono text-[12px] uppercase tracking-[0.1em]">
              <th className="py-4 px-5 w-[90px]">Test</th>
              <th className="py-4 px-5">Experiment</th>
              <th className="py-4 px-5">Single Variable Changed</th>
              <th className="py-4 px-5">Measured Output</th>
              <th className="py-4 px-5 text-right w-[110px]">Runs</th>
            </tr>
          </thead>
          <tbody>
            {E1_E6_MATRIX.map((row, idx) => (
              <tr
                key={row.id}
                className={`border-t border-[#EDF2F9] text-[15px] ${
                  row.key ? 'bg-[#F0F9FF]' : idx % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'
                }`}
              >
                <td className="py-4 px-5 font-mono font-bold text-[#0284C7] whitespace-nowrap">
                  {row.id} {row.key ? '★' : ''}
                </td>
                <td className="py-4 px-5 font-display font-bold text-[#0A1D3B]">{row.name}</td>
                <td className="py-4 px-5 text-[#334155]">{row.variable}</td>
                <td className="py-4 px-5 font-mono text-[13.5px] font-semibold text-[#0E2852]">{row.metric}</td>
                <td className="py-4 px-5 font-mono text-[14px] text-[#475569] text-right tabular-nums">{row.runs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Equations line */}
      <div className="mt-4 rounded-2xl bg-white border border-[#DCE6F4] px-6 py-3.5 flex items-center justify-between font-mono text-[13.5px] text-[#0A1D3B] shrink-0">
        <span className="text-[11px] uppercase tracking-[0.12em] text-[#64748B] font-semibold">Core Equations:</span>
        <span>P = duty × V² / R</span>
        <span className="text-[#CBD5E1]">|</span>
        <span>P<sub>cool</sub> = P − P<sub>loss</sub></span>
        <span className="text-[#CBD5E1]">|</span>
        <span>R = (T<sub>skin</sub> − T2) · A / P<sub>cool</sub></span>
        <span className="text-[#CBD5E1]">|</span>
        <span className="text-[#64748B]">A = 0.01 m²</span>
      </div>

      {/* Pass Marks Strip */}
      <div className="mt-4 grid grid-cols-4 gap-4 shrink-0">
        {[
          { val: '−3.0 to −4.5°C', lbl: 'E1 Eutectic Plateau Pass' },
          { val: '≥ 1.0°C', lbl: 'E2 Eutectic Beats Plain Ice' },
          { val: '≤ 22.0°C', lbl: 'E3/E4 Dry-Pad Skin Target' },
          { val: '± 0.5°C', lbl: 'Repeat-Run Agreement' },
        ].map((p) => (
          <div key={p.lbl} className="rounded-2xl bg-[#0A1D3B] text-white px-5 py-4 text-center">
            <div className="font-mono text-[22px] font-bold text-[#38BDF8] tabular-nums">{p.val}</div>
            <div className="text-[12px] text-[#CBD5E1] mt-1">{p.lbl}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* SLIDE 11 — COMPETITIVE ADVANTAGE & UNIT ECONOMICS */
export function Slide11Economics() {
  return (
    <div className="w-full h-full poster-sky-bg px-[64px] py-[44px] flex flex-col justify-between">
      <SlideHeader
        slideNum="11"
        kicker="Benchmarking & Local Supply Chain"
        title="Competitive Advantage & Unit Economics"
      />

      {/* Comparison Table */}
      <div className="bg-white rounded-[24px] border border-[#DCE6F4] cryo-card-shadow overflow-hidden my-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0A1D3B] text-white text-[13px]">
              <th className="py-4 px-5 font-mono uppercase tracking-[0.08em] text-[#94A3B8] w-[19%]">Criterion</th>
              <th className="py-4 px-5 font-display text-[16px] font-extrabold bg-[#0284C7] w-[29%]">
                CryoCap (BMED-05)
              </th>
              <th className="py-4 px-5 font-display text-[14.5px] font-semibold w-[26%]">
                Automated Chillers (Paxman, DigniCap)
              </th>
              <th className="py-4 px-5 font-display text-[14.5px] font-semibold w-[26%]">
                Manual Gel / Amma Caps
              </th>
            </tr>
          </thead>
          <tbody>
            {DECK_COMPETITION.map((row, idx) => (
              <tr key={row.metric} className={`border-t border-[#EDF2F9] text-[14.5px] ${idx % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'}`}>
                <td className="py-4 px-5 font-display font-bold text-[#0A1D3B]">{row.metric}</td>
                <td className="py-4 px-5 font-semibold text-[#0369A1] bg-[#E0F2FE]/45 border-x border-[#BAE6FD]">
                  {row.cryocap}
                </td>
                <td className="py-4 px-5 text-[#475569]">{row.paxman}</td>
                <td className="py-4 px-5 text-[#475569]">{row.manual}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom local BOM + target customer strip */}
      <div className="grid grid-cols-12 gap-5 mt-5 shrink-0">
        <div className="col-span-5 rounded-[20px] bg-white border border-[#DCE6F4] px-6 py-4 cryo-card-shadow flex items-center justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#64748B]">Test-Plate BOM Addition</div>
            <div className="font-mono text-[28px] font-bold text-[#0A1D3B] tabular-nums">~330–380 EGP</div>
          </div>
          <div className="text-right text-[12px] text-[#64748B] max-w-[160px]">
            Verified local prices (Makers Electronics, Egypt)
          </div>
        </div>
        <div className="col-span-7 rounded-[20px] bg-[#0A1D3B] text-white px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]">Target Hospitals &amp; Adoption Path</div>
            <div className="font-display text-[17px] font-bold mt-0.5">
              Egyptian public &amp; university oncology units and NGO hospitals (e.g., Baheya)
            </div>
          </div>
          <span className="font-mono text-[11px] text-[#CBD5E1] shrink-0 text-right">
            *2–3k EGP/patient<br />kit hypothesis
          </span>
        </div>
      </div>
    </div>
  );
}

/* SLIDE 12 — ROADMAP & EXHIBITION CLOSE */
export function Slide12RoadmapClose({ onOpenSimulator }: { onOpenSimulator: () => void }) {
  const phases = [
    {
      badge: 'Phase 1 · Complete',
      title: 'Model & Digital Twin',
      statusBg: 'bg-[#D1FAE5] text-[#065F46] border-[#6EE7B7]',
      cardBg: 'bg-white/95 border-[#8BBCE1]',
      titleCls: 'text-[#062040]',
      textCls: 'text-[#334155]',
      iconCls: 'text-[#059669]',
      items: [
        'Calibrated thermodynamic heat-flow model',
        'Live Digital Twin (cryo-cap.vercel.app)',
        '3-layer ESP32 heater safety architecture',
        'Single-variable E1–E6 validation protocol',
      ],
    },
    {
      badge: 'Phase 2 · Next (BASEF)',
      title: 'Physical Bench Validation',
      statusBg: 'bg-[#E0F2FE] text-[#0369A1] border-[#7DD3FC]',
      cardBg: 'bg-[#0A2D57] border-[#0A2D57] shadow-xl',
      titleCls: 'text-white',
      textCls: 'text-[#DCEEFB]',
      iconCls: 'text-[#38BDF8]',
      items: [
        'Build ~350 EGP 10×10 cm heated test plate',
        'Execute E1–E6 & calibrate all 6 NTC probes',
        'Replace modeled graphs with empirical curves',
        'Validate 12 V battery-backup outage runtime',
      ],
    },
    {
      badge: 'Phase 3 · Clinical Path',
      title: 'Pilot & Regulatory',
      statusBg: 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]',
      cardBg: 'bg-white/95 border-[#8BBCE1]',
      titleCls: 'text-[#062040]',
      textCls: 'text-[#334155]',
      iconCls: 'text-[#0284C7]',
      items: [
        'Heated mannequin tests w/ curly & thick wigs',
        'IRB approval & university hospital pilot',
        'EDA · ISO 13485 · IEC 60601-1 clearance',
        'Freedom-to-operate patent check before filing',
      ],
    },
  ];

  return (
    <div className="relative w-full h-full poster-sky-bg text-[#062040] px-[64px] py-[44px] flex flex-col justify-between overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between border-b border-[#0A2D57]/20 pb-4 shrink-0">
        <div>
          <div className="font-mono text-[12px] font-bold uppercase tracking-[0.16em] text-[#03558C] mb-1">
            Execution Roadmap &amp; Summary
          </div>
          <h2 className="font-display text-[36px] font-extrabold tracking-[-0.025em] text-[#062040]">
            From Digital Twin to Clinical Readiness
          </h2>
        </div>
        <span className="font-mono text-[12px] font-bold text-[#0A2D57]/75 pt-2 tabular-nums">
          12 / 12
        </span>
      </div>

      {/* 3-Phase Horizontal Timeline */}
      <div className="grid grid-cols-3 gap-6 my-auto">
        {phases.map((p) => (
          <div key={p.badge} className={`rounded-[24px] p-6 border ${p.cardBg} cryo-card-shadow flex flex-col justify-between`}>
            <div>
              <span className={`inline-block font-mono text-[11px] font-bold uppercase tracking-[0.08em] px-3 py-1 rounded-full border mb-4 ${p.statusBg}`}>
                {p.badge}
              </span>
              <h3 className={`font-display text-[22px] font-bold mb-4 ${p.titleCls}`}>{p.title}</h3>
              <ul className={`space-y-2.5 text-[14.5px] ${p.textCls}`}>
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${p.iconCls}`} aria-hidden="true" />
                    <span className="leading-snug">{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Citations strip */}
      <div className="flex items-center justify-center gap-4 text-[11.5px] font-mono font-medium text-[#1D4068] py-2 border-y border-[#0A2D57]/15 shrink-0">
        {DECK_CITATIONS.map((c, idx) => (
          <React.Fragment key={c}>
            <span>{c}</span>
            {idx < DECK_CITATIONS.length - 1 && <span aria-hidden="true">·</span>}
          </React.Fragment>
        ))}
      </div>

      {/* Bold Closing Statement */}
      <div className="flex items-center justify-between gap-8 pt-2 shrink-0">
        <div>
          <p className="font-display text-[26px] font-extrabold tracking-[-0.02em] text-[#062040] leading-tight">
            CryoCap — Accessible Thermal Engineering, Validated Before Fabrication.
          </p>
          <p className="font-mono text-[14px] font-semibold text-[#03558C] mt-1.5 flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            Explore the merged website &amp; simulator at cryo-cap.vercel.app &nbsp;|&nbsp; Questions?
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSimulator}
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0A2D57] text-white font-bold text-[15px] hover:bg-[#13427A] transition-colors shadow-md shrink-0 cursor-pointer"
        >
          <Play className="w-4 h-4 fill-white" aria-hidden="true" />
          Open Website &amp; Simulator
        </button>
      </div>
    </div>
  );
}

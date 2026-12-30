import React, { useState } from 'react';
import { EXPERIMENTS, type ExperimentCard } from '../data/cryocapData';
import { FlaskConical, Info } from 'lucide-react';

/**
 * Interactive Science & Experiments (E1–E6) section with modeled prediction graphs
 * directly adapted from Page 6 & Page 7 of the CryoCap Test Plate Guide PDF.
 * Every graph is explicitly labeled as MODELED PREDICTION (±3°C uncertainty).
 */
export const ExperimentsSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ExperimentCard['id']>('E2');
  const active = EXPERIMENTS.find((e) => e.id === selectedId) ?? EXPERIMENTS[1];

  return (
    <section id="experiments" className="bg-white border-y border-[#DCE6F4] py-16 lg:py-22">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7] mb-2">
              Bench Validation Protocol · One Change at a Time
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#0A1D3B] [text-wrap:balance]">
              Six bench experiments (E1–E6)
            </h2>
            <p className="mt-2 text-[#475569] max-w-[65ch]">
              Standard setup unless noted: Cooling Layer B, dry hair pad, 50 mL/min scaled flow, MgSO₄ eutectic pouches.
              All graphs below are calibrated <strong className="text-[#0A1D3B]">modeled predictions (±3°C)</strong> to be
              replaced with Phase 2 measurements.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 text-[#92400E] text-xs font-bold whitespace-nowrap self-start md:self-auto">
            <Info className="w-4 h-4 shrink-0" />
            Modeled Data (±3°C Uncertainty)
          </div>
        </div>

        {/* E1–E6 Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {EXPERIMENTS.map((exp) => {
            const isSelected = exp.id === selectedId;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedId(exp.id)}
                className={`text-left rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0A1D3B] text-white border-[#0A1D3B] cryo-card-shadow'
                    : 'bg-[#F6F9FD] text-[#0A1D3B] border-[#DCE6F4] hover:border-[#0284C7] hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono font-bold text-xs px-2 py-0.5 rounded ${
                        isSelected
                          ? 'bg-[#0EA5E9] text-white'
                          : exp.isKey
                          ? 'bg-[#E0F2FE] text-[#0369A1]'
                          : 'bg-[#DCE6F4] text-[#334155]'
                      }`}
                    >
                      {exp.id} {exp.isKey ? '· Key Test' : ''}
                    </span>
                    <span className={`text-[11px] font-mono ${isSelected ? 'text-[#CBD5E1]' : 'text-[#64748B]'}`}>
                      {exp.runs}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base leading-snug">{exp.title}</h3>
                  <p className={`mt-2 text-xs leading-relaxed ${isSelected ? 'text-[#CBD5E1]' : 'text-[#475569]'}`}>
                    {exp.question}
                  </p>
                </div>
                <div
                  className={`mt-4 pt-3 border-t text-[11.5px] font-mono font-semibold ${
                    isSelected ? 'border-white/15 text-[#7DD3FC]' : 'border-[#DCE6F4] text-[#0284C7]'
                  }`}
                >
                  {exp.modeledPrediction.split('—')[0].trim()}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Experiment Detail + Modeled Graph Panel */}
        <div className="rounded-2xl bg-[#F4F8FD] border border-[#DCE6F4] p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Specs */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0284C7]">
              <FlaskConical className="w-4 h-4" />
              {active.id} Protocol Specification (Modeled)
            </div>
            <h3 className="font-display font-extrabold text-2xl text-[#0A1D3B]">{active.title}</h3>
            <p className="text-sm text-[#334155] leading-relaxed">{active.detailNote}</p>

            <dl className="space-y-2.5 pt-2 border-t border-[#DCE6F4] text-xs">
              <div className="grid grid-cols-3 gap-2">
                <dt className="font-bold text-[#64748B]">Variable Changed</dt>
                <dd className="col-span-2 text-[#0A1D3B] font-medium">{active.variableChanged}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="font-bold text-[#64748B]">Measured Metric</dt>
                <dd className="col-span-2 text-[#0A1D3B] font-medium">{active.metric}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="font-bold text-[#64748B]">Modeled Result</dt>
                <dd className="col-span-2 text-[#0284C7] font-mono font-bold">{active.modeledPrediction}</dd>
              </div>
            </dl>

            {/* Core Equations from PDF */}
            <div className="rounded-xl bg-white border border-[#DCE6F4] p-3.5 text-xs font-mono text-[#0A1D3B] space-y-1">
              <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#64748B] mb-1">
                Bench Analysis Equations (A = 0.01 m²)
              </div>
              <div>P = duty × V² / R &nbsp;|&nbsp; P_cool = P − P_loss</div>
              <div>R = (T_skin − T2) × A / P_cool</div>
              <div>Q = ṁ × c_p × (T3 − T2) &nbsp;(ρ = 1,075 kg/m³)</div>
            </div>
          </div>

          {/* Right Modeled Prediction SVG Graph tailored to Selected Experiment */}
          <div className="lg:col-span-7 rounded-xl bg-white border border-[#DCE6F4] p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-[#0A1D3B]">
                {active.id === 'E1' && 'Modeled Melting Curve — 100 g Eutectic vs. Plain Ice'}
                {(active.id === 'E2' || active.id === 'E3') && 'Modeled 40-Min Skin Temp (Dry Hair Pad)'}
                {active.id === 'E4' && 'Modeled Skin Temp by Contact Layer (18–22°C Band)'}
                {active.id === 'E5' && 'Modeled Flow Rate Sensitivity (Scaled Bench Flow)'}
                {active.id === 'E6' && 'Modeled PCM Energy Budget by Session Duration'}
              </span>
              <span className="text-[10.5px] font-mono text-[#92400E] bg-[#FEF3C7] px-2 py-0.5 rounded font-semibold">
                Modeled
              </span>
            </div>

            {active.id === 'E1' && (
              <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Modeled E1 melting curves">
                <line x1="56" y1="20" x2="56" y2="195" stroke="#94A3B8" strokeWidth="1.2" />
                <line x1="56" y1="195" x2="536" y2="195" stroke="#94A3B8" strokeWidth="1.2" />
                {[20, 10, 0, -10, -20].map((v, i) => (
                  <g key={v}>
                    <line x1="56" y1={32 + i * 38} x2="536" y2={32 + i * 38} stroke="#E2E8F0" strokeWidth="0.8" />
                    <text x="48" y={36 + i * 38} textAnchor="end" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">
                      {v}°
                    </text>
                  </g>
                ))}
                {[0, 30, 60, 90, 120, 150].map((m, i) => (
                  <text key={m} x={56 + i * 94} y="213" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">
                    {m}m
                  </text>
                ))}
                {/* Plain ice: 0°C plateau longer then rises */}
                <path
                  d="M56 176 Q74 108, 120 108 L268 108 C312 108, 344 54, 424 34"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="3"
                />
                {/* Eutectic: flat near -3.7°C then rises */}
                <path
                  d="M56 184 Q80 123, 145 123 L334 123 C378 123, 412 68, 514 34"
                  fill="none"
                  stroke="#EA580C"
                  strokeWidth="3"
                />
                <text x="148" y="96" fontSize="11" fontWeight="700" fill="#0284C7">
                  Plain ice: 0.0°C plateau
                </text>
                <text x="166" y="142" fontSize="11" fontWeight="700" fill="#EA580C">
                  MgSO₄ eutectic: −3.7°C plateau
                </text>
              </svg>
            )}

            {(active.id === 'E2' || active.id === 'E3') && (
              <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Modeled E2 and E3 cooling curves">
                <rect x="56" y="114" width="468" height="32" fill="#10B981" opacity="0.18" />
                <line x1="56" y1="20" x2="56" y2="195" stroke="#94A3B8" strokeWidth="1.2" />
                <line x1="56" y1="195" x2="536" y2="195" stroke="#94A3B8" strokeWidth="1.2" />
                {[40, 35, 30, 25, 20, 15].map((v, i) => (
                  <g key={v}>
                    <line x1="56" y1={32 + i * 32} x2="536" y2={32 + i * 32} stroke="#E2E8F0" strokeWidth="0.8" />
                    <text x="48" y={36 + i * 32} textAnchor="end" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">
                      {v}°
                    </text>
                  </g>
                ))}
                {[0, 10, 20, 30, 40].map((m, i) => (
                  <text key={m} x={56 + i * 117} y="213" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">
                    {m}m
                  </text>
                ))}
                <line x1="173" y1="24" x2="173" y2="195" stroke="#64748B" strokeDasharray="4 3" strokeWidth="1" />
                <text x="114" y="42" textAnchor="middle" fontSize="10" fill="#64748B" fontWeight="600">Warm-up</text>
                <text x="180" y="42" fontSize="10" fill="#0369A1" fontWeight="600">Pump on</text>
                <text x="64" y="133" fontSize="9.5" fill="#059669" fontWeight="700">Target 18–22°C</text>

                {/* Layer A + eutectic ≈ 22.0°C */}
                <path d="M56 56 L173 56 C205 112, 240 120, 524 120" fill="none" stroke="#16A34A" strokeWidth="2.6" />
                {/* Layer B + plain ice ≈ 20.3°C */}
                <path d="M56 56 L173 56 C205 118, 240 131, 524 131" fill="none" stroke="#EA580C" strokeWidth="2.6" />
                {/* Layer B + eutectic ≈ 19.0°C */}
                <path d="M56 56 L173 56 C205 124, 240 139, 524 139" fill="none" stroke="#0284C7" strokeWidth="3.2" />

                <text x="520" y="114" textAnchor="end" fontSize="10" fontWeight="700" fill="#16A34A">
                  Layer A + eutectic ≈ 22.0°C
                </text>
                <text x="520" y="128" textAnchor="end" fontSize="10" fontWeight="700" fill="#EA580C">
                  Layer B + plain ice ≈ 20.3°C
                </text>
                <text x="520" y="158" textAnchor="end" fontSize="10" fontWeight="700" fill="#0284C7">
                  Layer B + eutectic ≈ 19.0°C
                </text>
              </svg>
            )}

            {active.id === 'E4' && (
              <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Modeled E4 hair insulation dot plot">
                <rect x={165 + (18 / 32) * 340} y="24" width={(4 / 32) * 340} height="168" fill="#10B981" opacity="0.22" />
                <text x={165 + (20 / 32) * 340} y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">
                  18–22°C
                </text>
                {[0, 10, 20, 30].map((v) => (
                  <g key={v}>
                    <line x1={165 + (v / 32) * 340} y1="24" x2={165 + (v / 32) * 340} y2="192" stroke="#E2E8F0" strokeWidth="1" />
                    <text x={165 + (v / 32) * 340} y="210" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">
                      {v}°C
                    </text>
                  </g>
                ))}
                {[
                  { label: 'Bare (No layer)', val: 2, min: 0.2, max: 4.5 },
                  { label: 'Wet cotton cloth', val: 1, min: 0, max: 3.2 },
                  { label: 'Damp hair pad', val: 7, min: 4, max: 10 },
                  { label: 'Dry hair pad', val: 19, min: 16, max: 22 },
                  { label: 'Double dry pad', val: 25, min: 22, max: 28 },
                ].map((row, idx) => {
                  const y = 44 + idx * 32;
                  return (
                    <g key={row.label}>
                      <text x="152" y={y + 4} textAnchor="end" fontSize="11" fontWeight="600" fill="#0A1D3B">
                        {row.label}
                      </text>
                      <line
                        x1={165 + (row.min / 32) * 340}
                        y1={y}
                        x2={165 + (row.max / 32) * 340}
                        y2={y}
                        stroke="#94A3B8"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx={165 + (row.val / 32) * 340} cy={y} r="6.5" fill={row.val >= 18 && row.val <= 22 ? '#059669' : '#0284C7'} stroke="#FFFFFF" strokeWidth="1.5" />
                      <text
                        x={165 + (row.max / 32) * 340 + 8}
                        y={y + 4}
                        fontSize="10.5"
                        fontFamily="IBM Plex Mono"
                        fontWeight="700"
                        fill="#0A1D3B"
                      >
                        ~{row.val}°C
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}

            {active.id === 'E5' && (
              <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Modeled E5 flow rate sensitivity chart">
                <rect x="76" y="88" width="420" height="60" fill="#10B981" opacity="0.14" />
                <text x="488" y="102" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#059669">Target 18–22°C</text>
                {[
                  { flow: '25 mL/min', temp: 20.4, delta: '+1.4°C', barH: 132 },
                  { flow: '50 mL/min (base)', temp: 19.0, delta: '0.0°C', barH: 112 },
                  { flow: '100 mL/min', temp: 18.3, delta: '−0.7°C', barH: 100 },
                ].map((bar, idx) => {
                  const x = 114 + idx * 140;
                  return (
                    <g key={bar.flow}>
                      <rect x={x} y={190 - bar.barH} width="84" height={bar.barH} rx="10" fill={idx === 1 ? '#0284C7' : '#0E2852'} />
                      <text x={x + 42} y={190 - bar.barH - 8} textAnchor="middle" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0A1D3B">
                        {bar.temp.toFixed(1)}°C
                      </text>
                      <text x={x + 42} y={190 - bar.barH + 22} textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="600" fill="#E0F2FE">
                        {bar.delta}
                      </text>
                      <text x={x + 42} y="212" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
                        {bar.flow}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}

            {active.id === 'E6' && (
              <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Modeled E6 PCM cartridge endurance budget">
                {[
                  { label: 'Short (3 h / 1 h inf.)', minKg: 1.7, maxKg: 2.2, swaps: '2 pouches' },
                  { label: 'Typical (4 h / 2 h inf.)', minKg: 2.2, maxKg: 2.8, swaps: '3 pouches' },
                  { label: 'Long (6 h / 3 h inf.)', minKg: 4.0, maxKg: 5.0, swaps: '4–5 pouches' },
                ].map((row, idx) => {
                  const y = 52 + idx * 54;
                  const maxW = 300;
                  return (
                    <g key={row.label}>
                      <text x="16" y={y + 12} fontSize="11.5" fontWeight="700" fill="#0A1D3B">
                        {row.label}
                      </text>
                      <text x="16" y={y + 27} fontSize="10" fill="#64748B">
                        {row.swaps} (1 kg flat)
                      </text>
                      <rect x="190" y={y} width={maxW} height="24" rx="8" fill="#EDF2F9" />
                      <rect x="190" y={y} width={(row.maxKg / 5.5) * maxW} height="24" rx="8" fill="#0284C7" opacity="0.35" />
                      <rect x="190" y={y} width={(row.minKg / 5.5) * maxW} height="24" rx="8" fill="#0284C7" />
                      <text
                        x={198 + (row.maxKg / 5.5) * maxW}
                        y={y + 16}
                        fontSize="11"
                        fontFamily="IBM Plex Mono"
                        fontWeight="700"
                        fill="#0A1D3B"
                      >
                        {row.minKg}–{row.maxKg} kg
                      </text>
                    </g>
                  );
                })}
                <text x="16" y="218" fontSize="10" fill="#64748B">
                  Estimated assuming 200–250 kJ/kg latent heat, 70% usable. Exact hours/kg verified in E6.
                </text>
              </svg>
            )}
          </div>
        </div>

        {/* Local Fair Pass Marks Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { value: '−3.0° to −4.5°C', label: 'Eutectic plateau pass mark (E1)' },
            { value: '≥ 1.0°C', label: 'Eutectic colder than plain ice (E2)' },
            { value: '≤ 22.0°C', label: 'Skin temp with dry hair pad (E3/E4)' },
            { value: '± 0.5°C', label: 'Repeat-run agreement tolerance' },
          ].map((mark) => (
            <div key={mark.label} className="rounded-xl bg-[#EDF2F9] border border-[#DCE6F4] p-4">
              <div className="font-mono font-bold text-lg text-[#0A1D3B] tabular-nums">{mark.value}</div>
              <div className="text-xs text-[#475569] mt-1">{mark.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

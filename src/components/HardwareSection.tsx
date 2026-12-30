import React from 'react';
import { ESP32_PINOUT } from '../data/cryocapData';
import { Cpu, Droplets, FlaskConical, ShieldCheck } from 'lucide-react';

export const HardwareSection: React.FC = () => {
  return (
    <section id="hardware" className="bg-white border-y border-[#DCE6F4] py-16 lg:py-22">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7] mb-2">
            Electronics, Fluid Chemistry &amp; Fail-Safe Design
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#0A1D3B] [text-wrap:balance]">
            Hardware &amp; safety architecture
          </h2>
          <p className="mt-2 text-[#475569] max-w-[68ch]">
            A dedicated ESP32 monitors all six 10 kΩ NTC thermistors every 10 seconds while driving the 12 V
            bench-plate heater through an IRLZ44N MOSFET—backed by independent fuse and bimetallic thermal hardware cut-offs.
          </p>
        </div>

        {/* 2 NeoGuardian-Style Feature Highlight Cards (Amber Thermal + Navy Cooling) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Card 1: 30% Aqueous Glycerol Coolant */}
          <div className="rounded-2xl bg-[#EDF2F9] border border-[#DCE6F4] p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center">
                <Droplets className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-[#0A1D3B]">30% Aqueous Glycerol Coolant</h3>
                <p className="text-xs text-[#64748B]">Corrected poster thermophysical properties</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-white border border-[#DCE6F4] p-3.5">
                <div className="text-[11px] font-semibold text-[#64748B]">Density (ρ)</div>
                <div className="font-mono font-bold text-xl text-[#0A1D3B] tabular-nums mt-0.5">
                  1,075
                </div>
                <div className="text-[10.5px] font-mono text-[#64748B]">kg/m³</div>
              </div>
              <div className="rounded-xl bg-white border border-[#DCE6F4] p-3.5">
                <div className="text-[11px] font-semibold text-[#64748B]">Specific Heat</div>
                <div className="font-mono font-bold text-xl text-[#0A1D3B] tabular-nums mt-0.5">
                  3.7
                </div>
                <div className="text-[10.5px] font-mono text-[#64748B]">J/(g·K)</div>
              </div>
              <div className="rounded-xl bg-white border border-[#DCE6F4] p-3.5">
                <div className="text-[11px] font-semibold text-[#64748B]">Freezing Point</div>
                <div className="font-mono font-bold text-xl text-[#0284C7] tabular-nums mt-0.5">
                  −9.5°C
                </div>
                <div className="text-[10.5px] font-mono text-[#64748B]">40% = −15.5°C</div>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#475569] leading-relaxed">
              Pre-chilled to fridge temperature before every session so warm bath liquid does not waste a frozen pouch.
              If a submerged coil is frozen at −18°C, at least 50% glycerol is required.
            </p>
          </div>

          {/* Card 2: MgSO4·11H2O Eutectic Chemistry */}
          <div className="rounded-2xl bg-[#0A1D3B] text-white p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#0EA5E9] text-white flex items-center justify-center">
                <FlaskConical className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg">MgSO₄·11H₂O Eutectic PCM</h3>
                <p className="text-xs text-[#94A3B8]">Low-cost salt-water phase-change battery</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-white/10 p-3.5">
                <div className="text-[11px] font-medium text-[#CBD5E1]">Epsom Salt</div>
                <div className="font-mono font-bold text-xl text-white tabular-nums mt-0.5">
                  354 g
                </div>
                <div className="text-[10.5px] font-mono text-[#94A3B8]">+ 646 g H₂O / kg</div>
              </div>
              <div className="rounded-xl bg-white/10 p-3.5">
                <div className="text-[11px] font-medium text-[#CBD5E1]">Concentration</div>
                <div className="font-mono font-bold text-xl text-[#7DD3FC] tabular-nums mt-0.5">
                  17.3%
                </div>
                <div className="text-[10.5px] font-mono text-[#94A3B8]">wt% anhydrous</div>
              </div>
              <div className="rounded-xl bg-white/10 p-3.5">
                <div className="text-[11px] font-medium text-[#CBD5E1]">Plateau Temp</div>
                <div className="font-mono font-bold text-xl text-[#6EE7B7] tabular-nums mt-0.5">
                  −3.7°C
                </div>
                <div className="text-[10.5px] font-mono text-[#94A3B8]">to −3.9°C</div>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#CBD5E1] leading-relaxed">
              Hydrate form is <strong className="text-white">MgSO₄·11H₂O</strong> (meridianiite). Fill freezer pouches
              85% full for expansion, lay flat for 12+ hours at −18°C, and label clearly <em>&ldquo;not food&rdquo;</em>.
            </p>
          </div>
        </div>

        {/* ESP32 Pinout Diagram + Table */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left: Visual ESP32 Pinout Schematic */}
          <div className="xl:col-span-5 rounded-2xl bg-[#F4F8FD] border border-[#DCE6F4] p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-base text-[#0A1D3B] inline-flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#0284C7]" />
                ESP32 Wiring Schematic
              </h3>
              <span className="text-[11px] font-mono text-[#64748B]">ADC1 + PWM</span>
            </div>

            <svg viewBox="0 0 420 272" className="w-full h-auto" role="img" aria-label="ESP32 pinout schematic for T1 through T6 and IRLZ44N MOSFET">
              {/* ESP32 Board */}
              <rect x="148" y="20" width="124" height="226" rx="12" fill="#0A1D3B" stroke="#0284C7" strokeWidth="2.5" />
              <rect x="174" y="34" width="72" height="28" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1" />
              <text x="210" y="52" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono" fill="#93C5FD">
                ESP32
              </text>
              <text x="210" y="78" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono" fill="#64748B">
                3.3 V LOGIC
              </text>

              {/* Left ADC1 Pins */}
              {[
                { pin: '36 VP', label: 'T1 Bath', color: '#38BDF8', y: 98 },
                { pin: '39 VN', label: 'T2 Supply', color: '#0284C7', y: 122 },
                { pin: '34', label: 'T3 Return', color: '#F59E0B', y: 146 },
                { pin: '35', label: 'T4 Core', color: '#EF4444', y: 170 },
                { pin: '32', label: 'T5 Center', color: '#10B981', y: 194 },
                { pin: '33', label: 'T6 Edge', color: '#059669', y: 218 },
              ].map((p) => (
                <g key={p.pin}>
                  <line x1="92" y1={p.y} x2="148" y2={p.y} stroke={p.color} strokeWidth="2.5" />
                  <circle cx="148" cy={p.y} r="4" fill={p.color} stroke="#FFFFFF" strokeWidth="1" />
                  <text x="157" y={p.y + 3} fontSize="8.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#FFFFFF">
                    {p.pin}
                  </text>
                  <rect x="8" y={p.y - 9} width="84" height="18" rx="5" fill="#FFFFFF" stroke={p.color} strokeWidth="1.4" />
                  <text x="50" y={p.y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0A1D3B">
                    {p.label}
                  </text>
                </g>
              ))}

              {/* Right PWM MOSFET Output */}
              <line x1="272" y1="146" x2="318" y2="146" stroke="#F59E0B" strokeWidth="2.8" />
              <circle cx="272" cy="146" r="4" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1" />
              <text x="262" y="149" textAnchor="end" fontSize="8.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#FDE68A">
                GPIO 25
              </text>
              <rect x="318" y="114" width="94" height="64" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
              <text x="365" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">
                IRLZ44N
              </text>
              <text x="365" y="149" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono" fill="#78350F">
                MOSFET Switch
              </text>
              <text x="365" y="164" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#B45309">
                12V → 13.2Ω
              </text>

              {/* USB Logger */}
              <rect x="188" y="238" width="44" height="16" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
              <text x="210" y="268" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">
                USB → Laptop 10 s CSV Log
              </text>
            </svg>

            {/* NTC Divider Formula */}
            <div className="mt-4 rounded-xl bg-white border border-[#DCE6F4] p-3 text-xs flex items-center justify-between gap-2">
              <span className="font-semibold text-[#334155]">Divider (T1–T6):</span>
              <span className="font-mono text-[#0369A1] font-semibold">3.3 V → NTC 10k → ADC → 10 kΩ → GND</span>
            </div>
          </div>

          {/* Right: Complete Pinout Table + Heater Safety Chain Summary */}
          <div className="xl:col-span-7 space-y-5">
            <div className="rounded-2xl bg-white border border-[#DCE6F4] overflow-hidden">
              <div className="overflow-x-auto cryo-scroll">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="bg-[#0A1D3B] text-white text-xs uppercase tracking-wider">
                      <th className="py-3 px-4 font-bold">Channel</th>
                      <th className="py-3 px-4 font-bold">ESP32 Pin</th>
                      <th className="py-3 px-4 font-bold">Component &amp; Location</th>
                      <th className="py-3 px-4 font-bold">Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF2F9] text-xs">
                    {ESP32_PINOUT.map((row, idx) => (
                      <tr key={row.sensor} className={idx % 2 === 1 ? 'bg-[#F8FBFF]' : 'bg-white'}>
                        <td className="py-2.5 px-4 font-mono font-bold text-[#0A1D3B] whitespace-nowrap">
                          {row.sensor}
                        </td>
                        <td className="py-2.5 px-4 font-mono font-bold text-[#0284C7] whitespace-nowrap">
                          {row.gpio}
                        </td>
                        <td className="py-2.5 px-4 text-[#334155]">
                          <div className="font-semibold text-[#0A1D3B]">{row.component}</div>
                          <div className="text-[11px] text-[#64748B]">{row.location}</div>
                        </td>
                        <td className="py-2.5 px-4 text-[#475569]">{row.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3-Layer Heater Safety Summary (NeoGuardian amber card aesthetic) */}
            <div className="rounded-2xl bg-[#FEF3C7]/70 border border-[#F59E0B]/40 p-5">
              <h4 className="font-display font-bold text-sm text-[#78350F] inline-flex items-center gap-2 mb-3">
                <ShieldCheck className="w-4 h-4 text-[#B45309]" />
                3-Layer Independent Heater Protection (Bench Plate Only — Never Unattended)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-white/90 border border-[#F59E0B]/30 p-3">
                  <div className="font-bold text-[#0A1D3B]">1. 2 A Inline Fuse</div>
                  <p className="text-[#64748B] mt-1">Stops electrical short circuits or water reaching 12 V lines.</p>
                </div>
                <div className="rounded-xl bg-white/90 border border-[#F59E0B]/30 p-3">
                  <div className="font-bold text-[#0A1D3B]">2. KSD301 60°C NC</div>
                  <p className="text-[#64748B] mt-1">Bimetallic hardware switch opens physically if MOSFET sticks ON.</p>
                </div>
                <div className="rounded-xl bg-white/90 border border-[#F59E0B]/30 p-3">
                  <div className="font-bold text-[#0A1D3B]">3. 45°C Firmware Stop</div>
                  <p className="text-[#64748B] mt-1">ESP32 shuts down GPIO 25 PWM on overheating or sensor fault.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

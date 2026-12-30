import React from 'react';
import type { CapLayerType, CoolantType, FaultType, HairCondition, TelemetryPoint } from '../utils/physics';
import { getFlowDurationCss, getThermalColor } from '../utils/physics';

interface BenchPlateSvgViewProps {
  latest: TelemetryPoint;
  coolant: CoolantType;
  layer: CapLayerType;
  hair: HairCondition;
  faultState: FaultType;
  motionPaused: boolean;
}

/**
 * Animated cross-section of the 10×10 cm heated bench plate (1/6 of full scalp area),
 * directly modeled after Page 2 of the CryoCap Test Plate Build & Experiment Guide PDF.
 */
export const BenchPlateSvgView: React.FC<BenchPlateSvgViewProps> = ({
  latest,
  coolant,
  layer,
  hair,
  faultState,
  motionPaused,
}) => {
  const skinColor = getThermalColor(latest.skinAvg);
  const coreColor = latest.t4Core >= 45 ? '#DC2626' : '#F59E0B';
  const isFlowing = latest.flowActual > 0 && faultState !== 'pump_stall';
  const flowDuration = getFlowDurationCss(latest.flowActual);
  const hairThickness = hair === 'bare' ? 0 : hair === 'thickDry' ? 20 : 12;
  const hairLabel =
    hair === 'bare'
      ? 'Bare — No hair pad'
      : hair === 'wet'
      ? 'Wet cotton cloth (~1°C)'
      : hair === 'damp'
      ? 'Damp hair pad (~7°C)'
      : hair === 'thickDry'
      ? 'Double dry hair pad (~25°C)'
      : 'Dry hair pad (~3 mm barber hair)';

  return (
    <div
      className={`relative w-full h-full min-h-[380px] rounded-xl bg-[#F4F8FD] border border-[#DCE6F4] overflow-hidden select-none flex items-center justify-center ${
        motionPaused ? 'motion-paused' : ''
      }`}
    >
      <svg
        viewBox="0 0 760 400"
        className="w-full h-full"
        role="img"
        aria-label={`10 by 10 cm CryoCap bench plate cross-section showing core T4 at ${latest.t4Core.toFixed(1)}°C and skin foil at ${latest.skinAvg.toFixed(1)}°C`}
      >
        <defs>
          <pattern id="plate-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#DCE6F4" strokeWidth="0.65" />
          </pattern>
        </defs>
        <rect width="760" height="400" fill="url(#plate-grid)" opacity="0.65" />

        {/* Title tag */}
        <text x="28" y="34" fontSize="11" fontWeight="700" fill="#475569" letterSpacing="0.06em">
          10 × 10 CM HEATED BENCH PLATE CROSS-SECTION (1/6 OF FULL SCALP)
        </text>
        <text x="28" y="50" fontSize="10" fill="#64748B">
          Thicknesses exaggerated vertically so every thermal layer & sensor is visible.
        </text>

        {/* Upward Heat Arrows on Left */}
        <g transform="translate(54, 152)">
          <line x1="20" y1="184" x2="20" y2="10" stroke={coreColor} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 20 L20 6 L28 20" fill="none" stroke={coreColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="20"
            y="204"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={coreColor}
            fontFamily="IBM Plex Mono, monospace"
          >
            {latest.heaterPowerW.toFixed(1)} W
          </text>
          <text x="20" y="216" textAnchor="middle" fontSize="9" fill="#64748B">
            Heat flow
          </text>
        </g>

        {/* ===== LAYER STACK (centered X = 112..424, width 312) ===== */}
        {/* 1. 1 kg Water Bottle Weight */}
        <g transform="translate(216, 68)">
          <rect x="34" y="-8" width="36" height="10" rx="3" fill="#0284C7" />
          <rect x="0" y="0" width="104" height="44" rx="10" fill="#E0F2FE" stroke="#0A1D3B" strokeWidth="2.2" />
          <rect x="4" y="14" width="96" height="26" rx="7" fill="#BAE6FD" />
          <text x="52" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0A1D3B">
            1 kg Bottle
          </text>
        </g>

        {/* 2. Polystyrene Foam Lid */}
        <g transform="translate(106, 118)">
          <rect x="0" y="0" width="324" height="32" rx="6" fill="#FFFFFF" stroke="#0A1D3B" strokeWidth="2.2" />
          <text x="162" y="20" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
            Polystyrene Foam Lid (12 × 12 cm, 2–3 cm)
          </text>
        </g>

        {/* 3. Cooling Layer A or B */}
        <g transform="translate(116, 158)">
          {/* Inlet/outlet arrows on left */}
          <path d="M-28 8 L-6 8 M-13 3 L-6 8 L-13 13" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-6 21 L-28 21 M-21 16 L-28 21 L-21 26" fill="none" stroke={latest.t3Return > 2 ? '#D97706' : '#0EA5E9'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

          <rect
            x="0"
            y="0"
            width="304"
            height="30"
            rx="7"
            fill={layer === 'layerB' ? '#0EA5E9' : '#E0F2FE'}
            stroke="#0369A1"
            strokeWidth="2.2"
          />

          {layer === 'layerB' ? (
            <>
              {/* Wide heat-sealed bladder channels */}
              <rect x="14" y="6" width="54" height="18" rx="4" fill="#BAE6FD" opacity="0.7" />
              <rect x="78" y="6" width="54" height="18" rx="4" fill="#BAE6FD" opacity="0.7" />
              <rect x="142" y="6" width="54" height="18" rx="4" fill="#BAE6FD" opacity="0.7" />
              <rect x="206" y="6" width="84" height="18" rx="4" fill="#BAE6FD" opacity="0.7" />
              {isFlowing && (
                <line
                  x1="14"
                  y1="15"
                  x2="290"
                  y2="15"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeDasharray="10 12"
                  className="animate-coolant-forward"
                  style={{ '--flow-duration': flowDuration } as React.CSSProperties}
                />
              )}
            </>
          ) : (
            <>
              {/* Round IV tubing cross-sections at 15 mm pitch */}
              {[32, 82, 132, 182, 232, 276].map((cx) => (
                <g key={cx}>
                  <circle cx={cx} cy="15" r="9.5" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
                  <circle
                    cx={cx}
                    cy="15"
                    r="5.8"
                    fill={isFlowing ? (coolant === 'eutectic' ? '#0284C7' : '#38BDF8') : '#94A3B8'}
                  />
                </g>
              ))}
            </>
          )}
        </g>

        {/* 4. Contact Layer: Hair Pad */}
        <g transform={`translate(116, ${196 + (hair === 'bare' ? 4 : 0)})`}>
          {hair !== 'bare' ? (
            <>
              <rect
                x="0"
                y="0"
                width="304"
                height={hairThickness}
                rx="4"
                fill={hair === 'wet' ? '#93C5FD' : hair === 'damp' ? '#CBD5E1' : '#FDE4A3'}
                stroke="#B45309"
                strokeWidth="1.5"
                strokeDasharray={hair === 'wet' ? '0' : '4 2'}
              />
              {/* Subtle fiber hatching */}
              {hair !== 'wet' &&
                Array.from({ length: 12 }).map((_, i) => (
                  <line
                    key={i}
                    x1={22 + i * 24}
                    y1={3}
                    x2={30 + i * 24}
                    y2={hairThickness - 3}
                    stroke="#92400E"
                    strokeWidth="1"
                    opacity="0.35"
                  />
                ))}
            </>
          ) : (
            <line x1="0" y1="6" x2="304" y2="6" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="6 4" />
          )}
        </g>

        {/* 5. Skin Layer: Kitchen Foil + T5, T6 */}
        <g transform="translate(116, 224)">
          <rect x="0" y="0" width="304" height="14" rx="3" fill={skinColor} stroke="#0A1D3B" strokeWidth="1.8" opacity="0.88" />
          {/* T5 center sensor bead */}
          <circle cx="152" cy="7" r="4.8" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.6" />
          {/* T6 edge sensor bead (2 cm from edge) */}
          <circle cx="256" cy="7" r="4.8" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.6" />
          <text x="152" y="-3" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0A1D3B" fontFamily="IBM Plex Mono, monospace">
            T5
          </text>
          <text x="256" y="-3" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0A1D3B" fontFamily="IBM Plex Mono, monospace">
            T6
          </text>
        </g>

        {/* 6. Tissue Layer: 2 mm EVA Craft Foam */}
        <g transform="translate(116, 244)">
          <rect x="0" y="0" width="304" height="22" rx="4" fill="#FCE7F3" stroke="#BE185D" strokeWidth="1.6" />
          <text x="152" y="15" textAnchor="middle" fontSize="10" fontWeight="600" fill="#831843">
            2 mm EVA Craft Foam (simulated scalp tissue)
          </text>
        </g>

        {/* 7. Core Plate: 2 mm Aluminum + T4 */}
        <g transform="translate(116, 272)">
          <rect
            x="0"
            y="0"
            width="304"
            height="18"
            rx="3"
            fill={latest.t4Core >= 45 ? '#FCA5A5' : '#CBD5E1'}
            stroke="#0A1D3B"
            strokeWidth="2"
          />
          <circle cx="152" cy="18" r="5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.6" />
          <text x="152" y="13" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#0A1D3B">
            Aluminum Core 37°C · T4 = {latest.t4Core.toFixed(1)}°C
          </text>
        </g>

        {/* 8. Heater: 4 x 3.3 Ω 5 W resistors + KSD301 */}
        <g transform="translate(124, 296)">
          {[0, 68, 136, 204].map((x, idx) => (
            <g key={x} transform={`translate(${x}, 0)`}>
              <rect
                x="0"
                y="0"
                width="54"
                height="20"
                rx="4"
                fill={latest.heaterPowerW > 0.2 ? '#FDE4A3' : '#E2E8F0'}
                stroke={latest.heaterPowerW > 0.2 ? '#B45309' : '#64748B'}
                strokeWidth="1.8"
              />
              <text x="27" y="13.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#78350F">
                R{idx + 1} 3.3Ω
              </text>
            </g>
          ))}
          {/* KSD301 switch badge */}
          <rect x="266" y="0" width="24" height="20" rx="4" fill={latest.t4Core >= 60 ? '#DC2626' : '#059669'} />
          <text x="278" y="13" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FFFFFF">
            NC
          </text>
        </g>

        {/* 9. 5 cm Polystyrene Base */}
        <g transform="translate(106, 322)">
          <rect x="0" y="0" width="324" height="44" rx="8" fill="#FFFFFF" stroke="#0A1D3B" strokeWidth="2.2" />
          <text x="162" y="26" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
            5 cm Polystyrene Base (pushes heat upward)
          </text>
        </g>

        {/* ===== RIGHT-SIDE CALLOUT ANNOTATIONS ===== */}
        <g fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
          {[
            { y: 92, label: 'Weight: 1 L water bottle', sub: 'Constant 1 kg pressure every run' },
            { y: 134, label: 'Foam lid: polystyrene', sub: 'Prevents ambient top heat leak' },
            {
              y: 173,
              label: layer === 'layerB' ? 'Cooling Layer B (Bladder)' : 'Cooling Layer A (IV Tubes)',
              sub: layer === 'layerB' ? 'Wide heat-sealed freezer bag channels' : 'Taped on foil, 15 mm pitch',
            },
            { y: 204, label: 'Contact layer: hair pad', sub: hairLabel },
            {
              y: 231,
              label: `Skin foil · ${latest.skinAvg.toFixed(1)}°C`,
              sub: `T5 ${latest.t5SkinCenter.toFixed(1)}° · T6 ${latest.t6SkinEdge.toFixed(1)}° (2 cm edge)`,
              highlight: true,
            },
            { y: 256, label: 'Tissue: 2 mm EVA foam', sub: 'Conductance G ≈ 15–24 W/(m²·K)' },
            { y: 282, label: `Core T4 · ${latest.t4Core.toFixed(1)}°C`, sub: 'Held at 37°C by ESP32 PWM' },
            { y: 308, label: 'Heater + KSD301 60°C', sub: '4 × 3.3 Ω = 13.2 Ω (10.9 W max)' },
            { y: 344, label: 'Insulation base', sub: 'Blocks downward heat loss' },
          ].map((note, idx) => (
            <g key={idx}>
              <line x1="432" y1={note.y} x2="468" y2={note.y} stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx="432" cy={note.y} r="2.2" fill="#64748B" />
              <text
                x="478"
                y={note.y - 1}
                fontWeight="700"
                fill={note.highlight ? '#0284C7' : '#0A1D3B'}
              >
                {note.label}
              </text>
              <text x="478" y={note.y + 12} fontSize="9.5" fill="#64748B">
                {note.sub}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};

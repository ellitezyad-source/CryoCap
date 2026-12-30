import React from 'react';
import type { CapLayerType, CoolantType, FaultType, TelemetryPoint } from '../utils/physics';
import { getFlowDurationCss, getThermalColor } from '../utils/physics';

interface PatientSvgViewProps {
  latest: TelemetryPoint;
  coolant: CoolantType;
  layer: CapLayerType;
  faultState: FaultType;
  motionPaused: boolean;
}

/**
 * Stylized NeoGuardian-inspired medical SVG showing a patient wearing CryoCap
 * in an infusion chair, connected to the insulated MgSO4/Ice PCM cold box and ESP32 unit.
 * Coolant flow speed scales with actual flow rate; scalp thermal glow shifts dynamically
 * from warm 37°C to cool therapeutic cyan/emerald (18–22°C).
 */
export const PatientSvgView: React.FC<PatientSvgViewProps> = ({
  latest,
  coolant,
  layer,
  faultState,
  motionPaused,
}) => {
  const glowColor = getThermalColor(latest.skinAvg);
  const flowDuration = getFlowDurationCss(latest.flowActual);
  const isFlowing = latest.flowActual > 0 && faultState !== 'pump_stall';
  const supplyColor = coolant === 'eutectic' ? '#0EA5E9' : '#38BDF8';
  const returnColor = latest.t3Return > 2 ? '#F59E0B' : '#0284C7';
  const isAlarm = faultState !== 'none';

  return (
    <div
      className={`relative w-full h-full min-h-[380px] rounded-xl bg-[#F4F8FD] border border-[#DCE6F4] overflow-hidden select-none flex items-center justify-center ${
        motionPaused ? 'motion-paused' : ''
      }`}
    >
      {/* Subtle blueprint grid */}
      <svg
        viewBox="0 0 760 400"
        className="w-full h-full"
        role="img"
        aria-label={`Patient wearing CryoCap cooling unit with scalp skin at ${latest.skinAvg.toFixed(1)} degrees Celsius and flow at ${latest.flowActual} mL/min`}
      >
        <defs>
          <pattern id="cryo-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#DCE6F4" strokeWidth="0.7" />
          </pattern>

          <radialGradient id="scalp-glow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor={glowColor} stopOpacity="0.62" />
            <stop offset="65%" stopColor={glowColor} stopOpacity="0.18" />
            <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
          </radialGradient>

          <linearGradient id="box-coolant" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={coolant === 'eutectic' ? '#38BDF8' : '#7DD3FC'} stopOpacity="0.65" />
            <stop offset="100%" stopColor={coolant === 'eutectic' ? '#0284C7' : '#38BDF8'} stopOpacity="0.88" />
          </linearGradient>

          <linearGradient id="chair-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCE6F4" />
            <stop offset="100%" stopColor="#C1D3EB" />
          </linearGradient>
        </defs>

        <rect width="760" height="400" fill="url(#cryo-grid)" opacity="0.65" />

        {/* Floor hairline */}
        <line x1="36" y1="354" x2="724" y2="354" stroke="#0A1D3B" strokeWidth="2.5" strokeLinecap="round" opacity="0.2" />

        {/* ===== IV STAND (background left) ===== */}
        <g opacity="0.85">
          <line x1="68" y1="354" x2="68" y2="86" stroke="#8EA9CF" strokeWidth="4" strokeLinecap="round" />
          <line x1="48" y1="354" x2="88" y2="354" stroke="#8EA9CF" strokeWidth="4" strokeLinecap="round" />
          <path d="M56 88 L82 88" stroke="#8EA9CF" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="59" y="96" width="20" height="34" rx="6" fill="#FFFFFF" stroke="#8EA9CF" strokeWidth="2" />
          <rect x="61" y="108" width="16" height="19" rx="3" fill="#BAE6FD" />
          <path d="M69 130 C69 162, 130 198, 174 222" fill="none" stroke="#8EA9CF" strokeWidth="1.8" strokeDasharray="4 4" />
        </g>

        {/* ===== INFUSION CHAIR ===== */}
        <g>
          {/* Chair base & legs */}
          <rect x="130" y="324" width="162" height="12" rx="6" fill="#0A1D3B" />
          <path d="M168 324 L152 354 M254 324 L270 354" stroke="#0A1D3B" strokeWidth="5" strokeLinecap="round" />
          {/* Reclined backrest */}
          <path
            d="M126 122 C126 112, 140 108, 152 114 L182 260 L146 270 Z"
            fill="url(#chair-body)"
            stroke="#0A1D3B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Seat & footrest */}
          <rect x="148" y="260" width="150" height="28" rx="12" fill="url(#chair-body)" stroke="#0A1D3B" strokeWidth="3" />
          <path
            d="M286 270 L328 320 L306 332 L268 282 Z"
            fill="url(#chair-body)"
            stroke="#0A1D3B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Head pillow */}
          <rect x="146" y="130" width="38" height="22" rx="10" fill="#FFFFFF" stroke="#0A1D3B" strokeWidth="2.5" transform="rotate(-14 165 141)" />
        </g>

        {/* ===== PATIENT ILLUSTRATION (NeoGuardian calm vector style) ===== */}
        <g>
          {/* Legs under blanket */}
          <path
            d="M204 238 C240 236, 286 244, 320 296 L284 316 C258 278, 224 268, 188 268 Z"
            fill="#163B73"
            stroke="#0A1D3B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Blanket stripe accents */}
          <path d="M236 242 C230 256, 228 266, 232 276" fill="none" stroke="#38BDF8" strokeWidth="2.5" opacity="0.55" />
          <path d="M266 250 C258 266, 256 276, 260 288" fill="none" stroke="#38BDF8" strokeWidth="2.5" opacity="0.55" />

          {/* Torso / patient gown */}
          <path
            d="M170 182 C196 178, 226 198, 232 238 L178 262 C164 236, 158 206, 170 182 Z"
            fill="#FFFFFF"
            stroke="#0A1D3B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Arm resting on armrest */}
          <path
            d="M192 204 C216 218, 236 226, 256 226"
            fill="none"
            stroke="#0A1D3B"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M192 204 C216 218, 236 226, 256 226"
            fill="none"
            stroke="#E9B896"
            strokeWidth="9"
            strokeLinecap="round"
          />

          {/* Chair armrest */}
          <rect x="172" y="232" width="98" height="12" rx="6" fill="#0A1D3B" />

          {/* Dynamic Thermal Halo on Scalp */}
          <circle cx="196" cy="138" r="62" fill="url(#scalp-glow)" />

          {/* Head */}
          <circle cx="198" cy="146" r="28" fill="#E9B896" stroke="#0A1D3B" strokeWidth="3" />
          {/* Gentle peaceful closed eye & serene smile */}
          <path d="M206 146 Q211 150 216 146" fill="none" stroke="#0A1D3B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M204 160 Q210 163 215 159" fill="none" stroke="#0A1D3B" strokeWidth="2" strokeLinecap="round" />
          {/* Ear */}
          <circle cx="187" cy="151" r="5" fill="#DDA681" stroke="#0A1D3B" strokeWidth="2" />

          {/* ===== CRYOCAP SHELL ===== */}
          <path
            d="M167 148 C165 112, 212 98, 228 134 C216 130, 198 132, 188 140 C180 146, 176 154, 173 160 Z"
            fill="#0E2852"
            stroke="#0A1D3B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Thermal indicator band inside CryoCap */}
          <path
            d="M172 136 C178 114, 208 110, 221 128"
            fill="none"
            stroke={glowColor}
            strokeWidth={layer === 'layerB' ? '8' : '4'}
            strokeLinecap="round"
            opacity="0.92"
          />
          {layer === 'layerA' && (
            <path
              d="M175 130 C184 118, 204 116, 216 125"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          )}
          {/* Top manifold connector */}
          <rect x="191" y="106" width="22" height="10" rx="4" fill="#0284C7" stroke="#0A1D3B" strokeWidth="2.2" />
          {/* Skin sensor dot (T5/T6) */}
          <circle cx="206" cy="133" r="3.8" fill={glowColor} stroke="#FFFFFF" strokeWidth="1.5" />
        </g>

        {/* ===== COOLANT TUBING: SUPPLY (Cold box -> Cap) ===== */}
        <path
          d="M524 222 C466 222, 434 108, 356 108 L208 108 L208 110"
          fill="none"
          stroke="#0A1D3B"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M524 222 C466 222, 434 108, 356 108 L208 108 L208 110"
          fill="none"
          stroke={supplyColor}
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        {isFlowing && (
          <path
            d="M524 222 C466 222, 434 108, 356 108 L208 108 L208 110"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="7 11"
            className="animate-coolant-forward"
            style={{ '--flow-duration': flowDuration } as React.CSSProperties}
          />
        )}

        {/* ===== COOLANT TUBING: RETURN (Cap -> Cold box) ===== */}
        <path
          d="M196 110 L196 86 L360 86 C450 86, 480 198, 524 198"
          fill="none"
          stroke="#0A1D3B"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M196 110 L196 86 L360 86 C450 86, 480 198, 524 198"
          fill="none"
          stroke={returnColor}
          strokeWidth="4.8"
          strokeLinecap="round"
        />
        {isFlowing && (
          <path
            d="M196 110 L196 86 L360 86 C450 86, 480 198, 524 198"
            fill="none"
            stroke="#FEF3C7"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeDasharray="6 12"
            className="animate-coolant-return"
            style={{ '--flow-duration': flowDuration } as React.CSSProperties}
          />
        )}

        {/* Sensor cable to ESP32 */}
        <path
          d="M210 133 C285 152, 345 278, 412 278"
          fill="none"
          stroke="#64748B"
          strokeWidth="2.4"
          strokeDasharray="5 4"
        />

        {/* ===== INSULATED PCM COLD BOX ===== */}
        <g transform="translate(524, 152)">
          {/* Shadow */}
          <rect x="4" y="196" width="194" height="10" rx="5" fill="#0A1D3B" opacity="0.12" />
          {/* Lid */}
          <rect x="-4" y="0" width="206" height="24" rx="8" fill="#FFFFFF" stroke="#0A1D3B" strokeWidth="3" />
          {/* Body */}
          <rect x="2" y="22" width="194" height="174" rx="14" fill="#FFFFFF" stroke="#0A1D3B" strokeWidth="3" />
          {/* Inner insulated cavity */}
          <rect x="18" y="38" width="162" height="142" rx="10" fill="#EDF2F9" stroke="#C1D3EB" strokeWidth="1.5" />

          {/* 30% Aqueous Glycerol Bath */}
          <rect x="19" y="88" width="160" height="91" rx="8" fill="url(#box-coolant)" />

          {/* Swappable 1 kg PCM Pouches */}
          <g transform="translate(30, 56)">
            <rect
              x="0"
              y="0"
              width="138"
              height="26"
              rx="8"
              fill={coolant === 'eutectic' ? '#E0F2FE' : '#F0F9FF'}
              stroke="#0369A1"
              strokeWidth="2"
            />
            {/* PCM fill bar showing remaining % */}
            <rect
              x="3"
              y="3"
              width={Math.max(4, (132 * latest.pcmRemainingPct) / 100)}
              height="20"
              rx="5"
              fill={latest.pcmRemainingPct <= 15 ? '#F59E0B' : '#0EA5E9'}
              opacity="0.72"
            />
            <text
              x="69"
              y="17"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#0A1D3B"
              fontFamily="IBM Plex Mono, monospace"
            >
              {coolant === 'eutectic' ? 'MgSO₄ PCM' : 'PLAIN ICE'} · {latest.pcmRemainingPct.toFixed(0)}%
            </text>
          </g>

          <g transform="translate(30, 90)">
            <rect
              x="0"
              y="0"
              width="138"
              height="24"
              rx="8"
              fill="#FFFFFF"
              fillOpacity="0.75"
              stroke="#0369A1"
              strokeWidth="1.6"
            />
            <text
              x="69"
              y="16"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#0E2852"
              fontFamily="IBM Plex Mono, monospace"
            >
              1 kg FLAT CARTRIDGE
            </text>
          </g>

          {/* 12 V DC Pump inside bath */}
          <g transform="translate(34, 128)">
            <rect
              x="0"
              y="0"
              width="58"
              height="38"
              rx="7"
              fill={faultState === 'pump_stall' ? '#DC2626' : '#0A1D3B'}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <text x="29" y="17" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">
              12V PUMP
            </text>
            <text
              x="29"
              y="30"
              textAnchor="middle"
              fontSize="8.5"
              fontFamily="IBM Plex Mono, monospace"
              fill={faultState === 'pump_stall' ? '#FEE2E2' : '#7DD3FC'}
            >
              {faultState === 'pump_stall' ? 'STALL' : `${latest.flowActual} mL/m`}
            </text>
          </g>

          {/* T1 Bath Probe */}
          <g transform="translate(106, 128)">
            <rect x="0" y="0" width="60" height="38" rx="7" fill="#0E2852" stroke="#7DD3FC" strokeWidth="1.4" />
            <text x="30" y="15" textAnchor="middle" fontSize="8.5" fill="#BAE6FD" fontWeight="600">
              T1 BATH
            </text>
            <text
              x="30"
              y="30"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
              fill="#FFFFFF"
            >
              {latest.t1Bath.toFixed(1).replace('-', '−')}°C
            </text>
          </g>

          <text x="99" y="220" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0A1D3B">
            Insulated PCM Cold Box
          </text>
        </g>

        {/* ===== ESP32 CONTROLLER & READOUT DISPLAY (NeoGuardian dark badge style) ===== */}
        <g transform="translate(362, 232)">
          <rect
            x="0"
            y="0"
            width="136"
            height="104"
            rx="12"
            fill={isAlarm ? '#7F1D1D' : '#0A1D3B'}
            stroke={isAlarm ? '#EF4444' : '#0284C7'}
            strokeWidth="2.5"
          />
          <text x="14" y="22" fontSize="9.5" fontWeight="700" fill="#93C5FD" letterSpacing="0.06em">
            ESP32 · SCALP AVG
          </text>
          <text
            x="14"
            y="58"
            fontSize="30"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
            fill={isAlarm ? '#FCA5A5' : glowColor}
          >
            {latest.skinAvg.toFixed(1)}°
          </text>
          <text x="108" y="54" fontSize="12" fontWeight="600" fill="#CBD5E1">
            C
          </text>
          <line x1="14" y1="68" x2="122" y2="68" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" />
          <text x="14" y="84" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#CBD5E1">
            T4 {latest.t4Core.toFixed(1)}° · {latest.pCoolW.toFixed(1)} W
          </text>
          <text x="14" y="96" fontSize="8.5" fontWeight="600" fill={latest.inTargetZone ? '#6EE7B7' : '#FDE68A'}>
            {isAlarm
              ? 'ALARM ACTIVE'
              : latest.inTargetZone
              ? 'IN TARGET (18–22°C)'
              : latest.skinAvg < 18
              ? 'SPARE COOLING (<18°C)'
              : 'ABOVE TARGET (>22°C)'}
          </text>
        </g>

        {/* Tubing Callout Pills inside SVG */}
        <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700">
          {/* Supply label */}
          <rect x="278" y="118" width="114" height="22" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.2" />
          <text x="335" y="133" textAnchor="middle" fill="#0369A1">
            T2 Supply: {latest.t2Supply.toFixed(1).replace('-', '−')}°C
          </text>
          {/* Return label */}
          <rect x="278" y="54" width="116" height="22" rx="6" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.2" />
          <text x="336" y="69" textAnchor="middle" fill="#92400E">
            T3 Return: {latest.t3Return.toFixed(1).replace('-', '−')}°C
          </text>
        </g>

        {/* Scalp thermal readout callout (positioned clear of IV stand) */}
        <g>
          <line x1="176" y1="110" x2="152" y2="62" stroke="#0A1D3B" strokeWidth="1.6" />
          <circle cx="176" cy="110" r="3" fill="#0A1D3B" />
          <rect x="34" y="26" width="136" height="36" rx="8" fill="#FFFFFF" stroke="#C1D3EB" strokeWidth="1.4" />
          <text x="102" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">
            {layer === 'layerB' ? 'LAYER B · BLADDER' : 'LAYER A · IV TUBES'}
          </text>
          <text x="102" y="55" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#0A1D3B">
            T5/T6: {latest.t5SkinCenter.toFixed(1)}° / {latest.t6SkinEdge.toFixed(1)}°
          </text>
        </g>

        {/* Thermal Legend bar at top right */}
        <g transform="translate(556, 20)">
          <rect x="0" y="0" width="182" height="44" rx="8" fill="#FFFFFF" stroke="#DCE6F4" strokeWidth="1.2" />
          <text x="10" y="15" fontSize="9" fontWeight="700" fill="#475569">
            SCALP THERMAL SCALE
          </text>
          <linearGradient id="scale-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="35%" stopColor="#0EA5E9" />
            <stop offset="55%" stopColor="#10B981" />
            <stop offset="78%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EF4444" />
          </linearGradient>
          <rect x="10" y="21" width="162" height="7" rx="3.5" fill="url(#scale-grad)" />
          <text x="10" y="38" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#64748B">
            0°C
          </text>
          <text x="86" y="38" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#059669">
            18–22°
          </text>
          <text x="172" y="38" textAnchor="end" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#DC2626">
            37°C
          </text>
        </g>
      </svg>
    </div>
  );
};

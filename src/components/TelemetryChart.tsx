import React, { useMemo, useState } from 'react';
import type { TelemetryPoint } from '../utils/physics';

interface TelemetryChartProps {
  history: TelemetryPoint[];
  totalDurationMin: number;
  warmUpEndMin: number;
  pullDownEndMin: number;
  isBenchPreset: boolean;
}

const CHART_W = 760;
const CHART_H = 264;
const PAD = { top: 20, right: 20, bottom: 38, left: 48 };
const INNER_W = CHART_W - PAD.left - PAD.right;
const INNER_H = CHART_H - PAD.top - PAD.bottom;

const MIN_Y = -6;
const MAX_Y = 64; // Expanded headroom only when T4 spikes during MOSFET fault, otherwise 44

export const TelemetryChart: React.FC<TelemetryChartProps> = ({
  history,
  totalDurationMin,
  warmUpEndMin,
  pullDownEndMin,
  isBenchPreset,
}) => {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  // Dynamically expand Y axis top if a MOSFET fault pushes T4 above 42°C
  const peakCore = useMemo(() => history.reduce((m, p) => Math.max(m, p.t4Core), 37), [history]);
  const yMax = peakCore > 43 ? MAX_Y : 44;
  const yMin = MIN_Y;

  const xMax = Math.max(totalDurationMin, history.length ? history[history.length - 1].timeMin : totalDurationMin);

  const sx = (min: number) => PAD.left + (Math.min(xMax, Math.max(0, min)) / xMax) * INNER_W;
  const sy = (deg: number) => PAD.top + ((yMax - Math.min(yMax, Math.max(yMin, deg))) / (yMax - yMin)) * INNER_H;

  const buildPath = (accessor: (p: TelemetryPoint) => number) => {
    if (history.length === 0) return '';
    return history
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.timeMin).toFixed(1)} ${sy(accessor(p)).toFixed(1)}`)
      .join(' ');
  };

  const paths = useMemo(
    () => ({
      t1: buildPath((p) => p.t1Bath),
      t2: buildPath((p) => p.t2Supply),
      t3: buildPath((p) => p.t3Return),
      t4: buildPath((p) => p.t4Core),
      skin: buildPath((p) => p.skinAvg),
    }),
    [history, xMax, yMax]
  );

  const yTicks = yMax > 44 ? [-5, 0, 10, 20, 30, 37, 45, 60] : [-5, 0, 10, 18, 22, 30, 37, 42];
  const xTicks = useMemo(() => {
    const step = totalDurationMin <= 40 ? 10 : totalDurationMin <= 180 ? 30 : 60;
    const arr: number[] = [];
    for (let m = 0; m <= totalDurationMin; m += step) arr.push(m);
    return arr;
  }, [totalDurationMin]);

  const activePoint = hoverIdx !== null && history[hoverIdx] ? history[hoverIdx] : null;

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (history.length < 2) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * CHART_W;
    const targetMin = ((relX - PAD.left) / INNER_W) * xMax;
    if (targetMin < 0 || targetMin > xMax) {
      setHoverIdx(null);
      return;
    }
    let best = 0;
    let bestDiff = Infinity;
    for (let i = 0; i < history.length; i++) {
      const diff = Math.abs(history[i].timeMin - targetMin);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = i;
      }
    }
    setHoverIdx(best);
  };

  return (
    <div className="w-full">
      {/* Crisp multi-channel legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#334155]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-1 rounded-full bg-[#0A1D3B]" />
            Scalp Skin Avg (T5/T6)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-0.5 rounded-full bg-[#EF4444]" />
            T4 Core (37°C)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-0.5 rounded-full bg-[#0284C7]" />
            T2 Supply
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-0.5 rounded-full bg-[#F59E0B]" />
            T3 Return
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-0.5 rounded-full border-b-2 border-dashed border-[#38BDF8]" />
            T1 Bath
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#059669]">
            <span className="w-3 h-2.5 rounded-sm bg-[#10B981]/25 border border-[#10B981]/60" />
            Target 18–22°C
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#64748B] tabular-nums">
          {history.length} samples · 10 s log
        </span>
      </div>

      <div className="relative rounded-xl bg-white border border-[#DCE6F4] p-2">
        <svg
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          className="w-full h-auto cursor-crosshair"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverIdx(null)}
          role="img"
          aria-label="Real-time multi-line temperature telemetry chart plotting T1 Bath, T2 Supply, T3 Return, T4 Core, and Scalp Skin Avg"
        >
          {/* Phase shading for 40-min bench test */}
          {isBenchPreset && (
            <>
              <rect
                x={sx(0)}
                y={PAD.top}
                width={sx(warmUpEndMin) - sx(0)}
                height={INNER_H}
                fill="#FEF3C7"
                opacity="0.32"
              />
              <rect
                x={sx(pullDownEndMin)}
                y={PAD.top}
                width={sx(totalDurationMin) - sx(pullDownEndMin)}
                height={INNER_H}
                fill="#E0F2FE"
                opacity="0.24"
              />
              <text x={sx(warmUpEndMin / 2)} y={PAD.top + 12} textAnchor="middle" fontSize="9" fill="#92400E" fontWeight="600">
                Warm-up
              </text>
              <text x={sx((warmUpEndMin + pullDownEndMin) / 2)} y={PAD.top + 12} textAnchor="middle" fontSize="9" fill="#0369A1" fontWeight="600">
                Pull-down
              </text>
              <text x={sx((pullDownEndMin + totalDurationMin) / 2)} y={PAD.top + 12} textAnchor="middle" fontSize="9" fill="#059669" fontWeight="600">
                Hold (avg)
              </text>
            </>
          )}

          {/* Shaded 18–22°C Clinical Target Band */}
          <rect
            x={PAD.left}
            y={sy(22)}
            width={INNER_W}
            height={sy(18) - sy(22)}
            fill="#10B981"
            opacity="0.18"
          />
          <line x1={PAD.left} y1={sy(22)} x2={PAD.left + INNER_W} y2={sy(22)} stroke="#059669" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
          <line x1={PAD.left} y1={sy(18)} x2={PAD.left + INNER_W} y2={sy(18)} stroke="#059669" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />

          {/* ESP32 45°C safety line when zoomed out */}
          {yMax > 44 && (
            <>
              <line x1={PAD.left} y1={sy(45)} x2={PAD.left + INNER_W} y2={sy(45)} stroke="#D97706" strokeWidth="1.2" strokeDasharray="5 3" />
              <text x={PAD.left + 6} y={sy(45) - 4} fontSize="9" fontWeight="700" fill="#B45309">
                ESP32 45°C Cut-off
              </text>
              <line x1={PAD.left} y1={sy(60)} x2={PAD.left + INNER_W} y2={sy(60)} stroke="#DC2626" strokeWidth="1.2" strokeDasharray="5 3" />
              <text x={PAD.left + 6} y={sy(60) - 4} fontSize="9" fontWeight="700" fill="#B91C1C">
                KSD301 60°C Switch
              </text>
            </>
          )}

          {/* Y axis grid & ticks */}
          {yTicks.map((deg) => (
            <g key={deg}>
              <line
                x1={PAD.left}
                y1={sy(deg)}
                x2={PAD.left + INNER_W}
                y2={sy(deg)}
                stroke={deg === 0 ? '#94A3B8' : '#E2E8F0'}
                strokeWidth={deg === 0 ? '1' : '0.8'}
              />
              <text
                x={PAD.left - 8}
                y={sy(deg) + 3.5}
                textAnchor="end"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
                fill={deg === 18 || deg === 22 ? '#059669' : '#64748B'}
                fontWeight={deg === 18 || deg === 22 ? '700' : '400'}
              >
                {deg}°
              </text>
            </g>
          ))}

          {/* X axis ticks */}
          {xTicks.map((m) => (
            <g key={m}>
              <line x1={sx(m)} y1={PAD.top + INNER_H} x2={sx(m)} y2={PAD.top + INNER_H + 5} stroke="#94A3B8" strokeWidth="1" />
              <text x={sx(m)} y={PAD.top + INNER_H + 18} textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#64748B">
                {m}m
              </text>
            </g>
          ))}

          {/* Axis labels */}
          <text x={PAD.left + INNER_W / 2} y={CHART_H - 4} textAnchor="middle" fontSize="10.5" fill="#475569" fontWeight="600">
            Session Time (minutes)
          </text>
          <text
            x={13}
            y={PAD.top + INNER_H / 2}
            textAnchor="middle"
            fontSize="10.5"
            fill="#475569"
            fontWeight="600"
            transform={`rotate(-90 13 ${PAD.top + INNER_H / 2})`}
          >
            Temperature (°C)
          </text>

          {/* Axes frame */}
          <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={PAD.top + INNER_H} stroke="#94A3B8" strokeWidth="1.2" />
          <line x1={PAD.left} y1={PAD.top + INNER_H} x2={PAD.left + INNER_W} y2={PAD.top + INNER_H} stroke="#94A3B8" strokeWidth="1.2" />

          {/* Data curves */}
          {history.length > 0 && (
            <>
              <path d={paths.t1} fill="none" stroke="#38BDF8" strokeWidth="1.6" strokeDasharray="5 4" />
              <path d={paths.t2} fill="none" stroke="#0284C7" strokeWidth="1.9" />
              <path d={paths.t3} fill="none" stroke="#F59E0B" strokeWidth="1.9" />
              <path d={paths.t4} fill="none" stroke="#EF4444" strokeWidth="2.0" />
              <path d={paths.skin} fill="none" stroke="#0A1D3B" strokeWidth="3.0" strokeLinecap="round" strokeLinejoin="round" />

              {/* Latest markers */}
              {(() => {
                const last = history[history.length - 1];
                return (
                  <g>
                    <circle cx={sx(last.timeMin)} cy={sy(last.skinAvg)} r="4.5" fill="#0A1D3B" stroke="#FFFFFF" strokeWidth="1.8" />
                    <circle cx={sx(last.timeMin)} cy={sy(last.t4Core)} r="3.2" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.2" />
                    <circle cx={sx(last.timeMin)} cy={sy(last.t2Supply)} r="3.0" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.2" />
                  </g>
                );
              })()}
            </>
          )}

          {/* Hover crosshair */}
          {activePoint && (
            <g>
              <line
                x1={sx(activePoint.timeMin)}
                y1={PAD.top}
                x2={sx(activePoint.timeMin)}
                y2={PAD.top + INNER_H}
                stroke="#0A1D3B"
                strokeWidth="1"
                strokeDasharray="3 3"
                opacity="0.45"
              />
              <circle cx={sx(activePoint.timeMin)} cy={sy(activePoint.skinAvg)} r="4.5" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.8" />
            </g>
          )}
        </svg>

        {/* Crosshair floating tooltip */}
        {activePoint && (
          <div
            className="pointer-events-none absolute top-3 right-3 rounded-lg bg-[#0A1D3B]/95 text-white px-3 py-2 text-[11px] font-mono tabular-nums shadow-lg border border-white/10"
          >
            <div className="font-semibold text-[#7DD3FC] mb-1">
              t = {activePoint.timeMin.toFixed(1)} min · {activePoint.phase}
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
              <span>Skin Avg: {activePoint.skinAvg.toFixed(1)}°C</span>
              <span>T4 Core: {activePoint.t4Core.toFixed(1)}°C</span>
              <span>T2 Supply: {activePoint.t2Supply.toFixed(1)}°C</span>
              <span>T3 Return: {activePoint.t3Return.toFixed(1)}°C</span>
              <span>T1 Bath: {activePoint.t1Bath.toFixed(1)}°C</span>
              <span>P_cool: {activePoint.pCoolW.toFixed(2)} W</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

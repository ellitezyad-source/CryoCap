import React, { useState } from 'react';
import {
  AlertTriangle,
  Download,
  Droplets,
  Flame,
  Layers,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import type {
  CapLayerType,
  CoolantType,
  FaultType,
  FlowRate,
  HairCondition,
  SessionPreset,
  SimConfig,
  TelemetryPoint,
} from '../utils/physics';
import {
  HAIR_OPTIONS,
  PRESET_CONFIG,
  calculateSteadyHeatRemovedW,
  calculateTargetSkinTemp,
  deriveSafetyChain,
  formatTelemetryCsv,
} from '../utils/physics';
import { PatientSvgView } from './PatientSvgView';
import { BenchPlateSvgView } from './BenchPlateSvgView';
import { TelemetryChart } from './TelemetryChart';

interface SimulatorSectionProps {
  config: SimConfig;
  history: TelemetryPoint[];
  latest: TelemetryPoint;
  isPlaying: boolean;
  speed: 1 | 10 | 60;
  faultState: FaultType;
  doseMinutes: number;
  cartridgeSwaps: number;
  motionPaused: boolean;
  onToggleMotion: () => void;
  onUpdateConfig: (patch: Partial<SimConfig>) => void;
  onTogglePlay: () => void;
  onReset: () => void;
  onChangeSpeed: (speed: 1 | 10 | 60) => void;
  onTriggerFault: (fault: FaultType) => void;
  onSwapCartridge: () => void;
}

export const SimulatorSection: React.FC<SimulatorSectionProps> = ({
  config,
  history,
  latest,
  isPlaying,
  speed,
  faultState,
  doseMinutes,
  cartridgeSwaps,
  motionPaused,
  onToggleMotion,
  onUpdateConfig,
  onTogglePlay,
  onReset,
  onChangeSpeed,
  onTriggerFault,
  onSwapCartridge,
}) => {
  const [viewport, setViewport] = useState<'patient' | 'plate'>('patient');
  const [csvFeedback, setCsvFeedback] = useState<string | null>(null);

  const presetMeta = PRESET_CONFIG[config.preset];
  const calibratedTarget = calculateTargetSkinTemp(config);
  const calibratedHeatW = calculateSteadyHeatRemovedW(config, calibratedTarget);
  const safety = deriveSafetyChain(latest, faultState);
  const needsCartridgeSwap = latest.pcmRemainingPct <= 18;

  const handleExportCsv = () => {
    const csv = formatTelemetryCsv(history, config);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cryocap_sim_${config.preset}_${config.coolant}_${config.layer}_${config.flowRate}ml.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setCsvFeedback(`Exported ${history.length} rows`);
    window.setTimeout(() => setCsvFeedback(null), 2600);
  };

  return (
    <section id="simulator" className="py-16 lg:py-22 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#2E5FA8] mb-2">
            Simulator · calculated, not measured
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#0E2F5E] [text-wrap:balance]">
            Try CryoCap yourself
          </h2>
          <p className="mt-2 text-[#475569] max-w-[65ch]">
            Change the pouch, the cooling layer, the hair and the pump, and watch the skin get colder. Then cause a
            fault and see which guard stops the heater.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={onToggleMotion}
          className="px-4 py-2.5 rounded-xl bg-white border border-[#C1D3EB] text-[#0E2F5E] text-xs font-bold hover:bg-[#F4F8FD] transition-colors whitespace-nowrap cursor-pointer"
        >
          {motionPaused ? 'Resume motion' : 'Pause motion'}
        </button>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#C1D3EB] text-[#0E2F5E] text-xs font-bold hover:bg-[#F4F8FD] hover:border-[#2E5FA8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4 text-[#2E5FA8]" />
          {csvFeedback ?? 'Export CSV Log (10 s)'}
        </button>
        </div>
      </div>

      {/* Main Clinical Monitor Window */}
      <div className="rounded-3xl bg-white border border-[#DCE6F4] cryo-card-shadow overflow-hidden">
        {/* Top Monitor Window Chrome */}
        <div className="bg-[#0E2F5E] text-white px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/85" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F5C04A]/85" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/85" />
            </div>
            <span className="font-mono text-xs text-[#CBD5E1] truncate">
              cryocap-monitor · {presetMeta.label} · t = {latest.timeMin.toFixed(1)} / {presetMeta.durationMin} min
            </span>
          </div>

          {/* Viewport Switcher inside Monitor Header */}
          <div
            role="tablist"
            aria-label="Simulation viewport mode"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-white/10"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewport === 'patient'}
              onClick={() => setViewport('patient')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                viewport === 'patient' ? 'bg-white text-[#0E2F5E]' : 'text-white/80 hover:text-white'
              }`}
            >
              <UserRound className="w-3.5 h-3.5" />
              Patient Scalp-Cooling
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewport === 'plate'}
              onClick={() => setViewport('plate')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                viewport === 'plate' ? 'bg-white text-[#0E2F5E]' : 'text-white/80 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              10×10 cm Bench Plate
            </button>
          </div>
        </div>

        {/* Active Fault Alarm Banner */}
        {safety.activeAlarmTitle && (
          <div
            role="alert"
            className="bg-[#FEE2E2] border-b border-[#FCA5A5] px-5 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-alarm-ring"
          >
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-extrabold text-[#991B1B]">{safety.activeAlarmTitle}</div>
                <div className="text-xs text-[#7F1D1D] mt-0.5">{safety.activeAlarmDetail}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onTriggerFault('none')}
              className="px-4 py-2 rounded-lg bg-[#991B1B] text-white text-xs font-bold hover:bg-[#7F1D1D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reset Faults
            </button>
          </div>
        )}

        {/* Active PCM Cartridge Swap Banner */}
        {needsCartridgeSwap && !safety.activeAlarmTitle && (
          <div
            role="status"
            className="bg-[#FEF3C7] border-b border-[#F5C04A]/40 px-5 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 text-sm font-bold text-[#92400E]">
              <AlertTriangle className="w-4.5 h-4.5 text-[#D97706] shrink-0" />
              <span>
                PCM Cartridge Low ({latest.pcmRemainingPct.toFixed(0)}%) — Swap 1 kg Cartridge to maintain plateau near −3.7°C.
              </span>
            </div>
            <button
              type="button"
              onClick={onSwapCartridge}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#B45309] text-white text-xs font-bold hover:bg-[#92400E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Swap 1 kg Cartridge
            </button>
          </div>
        )}

        {/* Main Split Workspace: Visual Stage + Interactive Controls */}
        <div className="p-5 sm:p-6 grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: Visual Viewport + Playback Strip */}
          <div className="xl:col-span-8 flex flex-col gap-4">
            <div className="w-full flex-1 flex" data-testid="simulation-viewport">
              {viewport === 'patient' ? (
                <PatientSvgView
                  latest={latest}
                  coolant={config.coolant}
                  layer={config.layer}
                  faultState={faultState}
                  motionPaused={motionPaused}
                />
              ) : (
                <BenchPlateSvgView
                  latest={latest}
                  coolant={config.coolant}
                  layer={config.layer}
                  hair={config.hair}
                  faultState={faultState}
                  motionPaused={motionPaused}
                />
              )}
            </div>

            {/* Playback & Timeline Bar */}
            <div className="rounded-xl bg-[#F4F8FD] border border-[#DCE6F4] p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onTogglePlay}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E2F5E] text-white text-xs font-bold hover:bg-[#17407A] transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#C1D3EB] text-[#0E2F5E] text-xs font-bold hover:bg-[#E3ECF7] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>

              {/* Session Speed */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-[#64748B]">Speed:</span>
                <div className="inline-flex p-0.5 rounded-lg bg-[#DCE6F4]">
                  {([1, 10, 60] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => onChangeSpeed(s)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold transition-colors cursor-pointer ${
                        speed === s ? 'bg-white text-[#0E2F5E] shadow-xs' : 'text-[#475569] hover:text-[#0E2F5E]'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Progress indicator */}
              <div className="flex items-center gap-2.5 flex-1 min-w-[160px] max-w-[260px]">
                <div className="flex-1 h-2 rounded-full bg-[#DCE6F4] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-150 ${
                      faultState !== 'none' ? 'bg-[#EF4444]' : 'bg-[#2E5FA8]'
                    }`}
                    style={{
                      width: `${Math.min(100, (latest.timeMin / presetMeta.durationMin) * 100)}%`,
                    }}
                  />
                </div>
                <span className="text-xs font-mono font-semibold text-[#0E2F5E] tabular-nums whitespace-nowrap">
                  {latest.timeMin.toFixed(1)}m / {presetMeta.durationMin}m
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Parameter Controls & Cooling Dose Record */}
          <div className="xl:col-span-4 flex flex-col gap-4">
            {/* Parameter Control Deck */}
            <div className="rounded-xl bg-[#F6F9FD] border border-[#DCE6F4] p-4 space-y-4">
              {/* Coolant */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#0E2F5E] mb-1.5">
                  <span>Coolant PCM Pouches</span>
                  <span className="font-mono font-medium text-[#64748B]">
                    {config.coolant === 'eutectic' ? '−3.7°C' : '0.0°C'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'eutectic', label: 'MgSO₄ Eutectic' },
                      { id: 'ice', label: 'Plain Ice (0°C)' },
                    ] as { id: CoolantType; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onUpdateConfig({ coolant: opt.id })}
                      className={`px-3 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        config.coolant === opt.id
                          ? 'bg-[#0E2F5E] text-white border-[#0E2F5E]'
                          : 'bg-white text-[#334155] border-[#DCE6F4] hover:border-[#2E5FA8]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cap Layer */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#0E2F5E] mb-1.5">
                  <span>Cooling Cap Layer</span>
                  <span className="font-mono font-medium text-[#64748B]">
                    {config.layer === 'layerB' ? 'Wide Contact' : '15 mm Pitch'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'layerB', label: 'Layer B (Bladder)' },
                      { id: 'layerA', label: 'Layer A (IV Tubes)' },
                    ] as { id: CapLayerType; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onUpdateConfig({ layer: opt.id })}
                      className={`px-3 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        config.layer === opt.id
                          ? 'bg-[#0E2F5E] text-white border-[#0E2F5E]'
                          : 'bg-white text-[#334155] border-[#DCE6F4] hover:border-[#2E5FA8]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hair Condition */}
              <div>
                <label htmlFor="hair-select" className="flex items-center justify-between text-xs font-bold text-[#0E2F5E] mb-1.5">
                  <span>Hair / Contact Layer (E4)</span>
                  <span className="font-mono font-medium text-[#64748B]">
                    {HAIR_OPTIONS[config.hair].dryBaselineNote}
                  </span>
                </label>
                <select
                  id="hair-select"
                  value={config.hair}
                  onChange={(e) => onUpdateConfig({ hair: e.target.value as HairCondition })}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#C1D3EB] text-xs font-semibold text-[#0E2F5E] focus:outline-none focus:ring-2 focus:ring-[#2E5FA8]"
                >
                  {(Object.keys(HAIR_OPTIONS) as HairCondition[]).map((key) => (
                    <option key={key} value={key}>
                      {HAIR_OPTIONS[key].label} ({HAIR_OPTIONS[key].dryBaselineNote} modeled)
                    </option>
                  ))}
                </select>
              </div>

              {/* Flow Rate */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#0E2F5E] mb-1.5">
                  <span className="inline-flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-[#2E5FA8]" />
                    Flow Rate (Bench Scale)
                  </span>
                  <span className="font-mono font-medium text-[#64748B]">
                    {config.flowRate === 25 ? '+1.4°C' : config.flowRate === 50 ? '0.0°C base' : '−0.7°C'}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {([25, 50, 100] as FlowRate[]).map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => onUpdateConfig({ flowRate: rate })}
                      className={`px-2 py-2 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                        config.flowRate === rate
                          ? 'bg-[#2E5FA8] text-white border-[#2E5FA8]'
                          : 'bg-white text-[#334155] border-[#DCE6F4] hover:border-[#2E5FA8]'
                      }`}
                    >
                      {rate} mL/m
                    </button>
                  ))}
                </div>
              </div>

              {/* Session Preset */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#0E2F5E] mb-1.5">
                  <span>Session Preset</span>
                  <span className="font-mono font-medium text-[#2E5FA8]">
                    Target ≈ {calibratedTarget.toFixed(1)}°C
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['bench40', 'chemo3h', 'chemo4h', 'chemo6h'] as SessionPreset[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => onUpdateConfig({ preset: p })}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        config.preset === p
                          ? 'bg-[#DCE8F5] text-[#234C8C] border-[#2E5FA8]'
                          : 'bg-white text-[#475569] border-[#DCE6F4] hover:border-[#2E5FA8]'
                      }`}
                    >
                      {PRESET_CONFIG[p].shortLabel}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Cooling Dose Record Card (NeoGuardian cream-amber / crisp white contrast card) */}
            <div className="rounded-xl bg-[#17407A] text-white p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-bold text-sm">Cooling Dose Record</h3>
                <span className="text-[11px] font-mono text-[#A9C4E2]">
                  Hold: {calibratedHeatW.toFixed(1)} W
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-lg bg-white/10 p-2.5">
                  <div className="text-[10px] text-[#CBD5E1]">In 18–22°C</div>
                  <div className="font-mono font-bold text-lg tabular-nums text-[#6EE7B7]">
                    {doseMinutes.toFixed(1)}
                    <span className="text-[10px] ml-0.5 font-normal">m</span>
                  </div>
                </div>
                <div className="rounded-lg bg-white/10 p-2.5">
                  <div className="text-[10px] text-[#CBD5E1]">P_cool Live</div>
                  <div className="font-mono font-bold text-lg tabular-nums text-[#A9C4E2]">
                    {latest.pCoolW.toFixed(2)}
                    <span className="text-[10px] ml-0.5 font-normal">W</span>
                  </div>
                </div>
                <div className="rounded-lg bg-white/10 p-2.5">
                  <div className="text-[10px] text-[#CBD5E1]">Swaps</div>
                  <div className="font-mono font-bold text-lg tabular-nums text-[#FDE68A]">
                    {cartridgeSwaps}
                    <span className="text-[10px] ml-0.5 font-normal">×1kg</span>
                  </div>
                </div>
              </div>

              {/* PCM Cartridge Bar */}
              <div className="mt-3.5">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-[#CBD5E1]">1 kg PCM Cartridge Remaining</span>
                  <span className="font-mono font-bold tabular-nums text-white">
                    {latest.pcmRemainingPct.toFixed(0)}%
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      latest.pcmRemainingPct <= 18
                        ? 'bg-[#F5C04A]'
                        : latest.pcmRemainingPct <= 40
                        ? 'bg-[#A9C4E2]'
                        : 'bg-[#10B981]'
                    }`}
                    style={{ width: `${latest.pcmRemainingPct}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={onSwapCartridge}
                  className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-white/12 hover:bg-white/20 text-[11px] font-bold text-white transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  Swap 1 kg Cartridge (Refill to 100%)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Live Multi-Line Telemetry Chart + 3-Layer Safety Fault Tester */}
        <div className="border-t border-[#DCE6F4] p-5 sm:p-6 bg-[#F9FBFE] grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Telemetry Multi-line Chart */}
          <div className="xl:col-span-8">
            <TelemetryChart
              history={history}
              totalDurationMin={presetMeta.durationMin}
              warmUpEndMin={presetMeta.warmUpEndMin}
              pullDownEndMin={presetMeta.pullDownEndMin}
              isBenchPreset={config.preset === 'bench40'}
            />
          </div>

          {/* 3-Layer Safety Fault Tester */}
          <div className="xl:col-span-4 flex flex-col justify-between rounded-xl bg-white border border-[#DCE6F4] p-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="font-display font-bold text-sm text-[#0E2F5E] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#059669]" />
                  3-Layer Safety Fault Tester
                </h3>
                <span
                  className={`text-[10.5px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    faultState === 'none'
                      ? 'bg-[#D1FAE5] text-[#065F46]'
                      : 'bg-[#FEE2E2] text-[#991B1B]'
                  }`}
                >
                  {faultState === 'none' ? 'Armed' : 'Faulted'}
                </span>
              </div>

              {/* 3-Layer Safety Chain Lights */}
              <div className="space-y-2 mb-4">
                {[
                  {
                    layer: 'Layer 1 · 2 A Fuse & Holder',
                    desc: 'Stops short circuits & water on wires',
                    state: safety.fuse2A,
                  },
                  {
                    layer: 'Layer 2 · KSD301 60°C NC Switch',
                    desc: 'Hardware cut-off if MOSFET stuck ON',
                    state: safety.ksd301_60C,
                  },
                  {
                    layer: 'Layer 3 · 45°C ESP32 Cut-off',
                    desc: 'Software disables GPIO 25 gate PWM',
                    state: safety.esp32_45C,
                  },
                ].map((item) => {
                  const isTripped = item.state === 'tripped';
                  return (
                    <div
                      key={item.layer}
                      className={`rounded-lg p-2.5 border flex items-center justify-between gap-2 ${
                        isTripped
                          ? 'bg-[#FEE2E2] border-[#F87171]'
                          : 'bg-[#F4F8FD] border-[#DCE6F4]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className={`text-xs font-bold ${isTripped ? 'text-[#991B1B]' : 'text-[#0E2F5E]'}`}>
                          {item.layer}
                        </div>
                        <div className="text-[10.5px] text-[#64748B] truncate">{item.desc}</div>
                      </div>
                      <span
                        className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded whitespace-nowrap shrink-0 ${
                          isTripped
                            ? 'bg-[#DC2626] text-white'
                            : 'bg-[#D1FAE5] text-[#065F46]'
                        }`}
                      >
                        {isTripped ? 'OPEN / TRIP' : '● ARMED'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Fault Injection Buttons */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onTriggerFault('mosfet_stuck')}
                className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  faultState === 'mosfet_stuck'
                    ? 'bg-[#DC2626] text-white border-[#DC2626]'
                    : 'bg-[#FEF3C7] text-[#92400E] border-[#F5C04A]/40 hover:bg-[#FDE68A]'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                Simulate MOSFET Stuck ON (&gt;45°C)
              </button>
              <button
                type="button"
                onClick={() => onTriggerFault('pump_stall')}
                className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  faultState === 'pump_stall'
                    ? 'bg-[#DC2626] text-white border-[#DC2626]'
                    : 'bg-[#E3ECF7] text-[#0E2F5E] border-[#C1D3EB] hover:bg-[#DCE6F4]'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                Simulate Pump Stall
              </button>
              <button
                type="button"
                onClick={() => onTriggerFault('none')}
                disabled={faultState === 'none'}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border border-[#DCE6F4] bg-white text-[#475569] hover:text-[#0E2F5E] hover:border-[#0E2F5E] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Safety Faults
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

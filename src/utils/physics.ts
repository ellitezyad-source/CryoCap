export type CoolantType = 'eutectic' | 'ice';
export type CapLayerType = 'layerB' | 'layerA';
export type HairCondition = 'bare' | 'wet' | 'damp' | 'dry' | 'thickDry';
export type FlowRate = 25 | 50 | 100;
export type SessionPreset = 'bench40' | 'chemo3h' | 'chemo4h' | 'chemo6h';
export type FaultType = 'none' | 'mosfet_stuck' | 'pump_stall';

export interface SimConfig {
  coolant: CoolantType;
  layer: CapLayerType;
  hair: HairCondition;
  flowRate: FlowRate;
  preset: SessionPreset;
}

export interface TelemetryPoint {
  timeSec: number;
  timeMin: number;
  phase: 'Warm-up' | 'Pull-down' | 'Hold' | 'Pre-cool' | 'Infusion' | 'Post-infusion' | 'Fault';
  t1Bath: number;
  t2Supply: number;
  t3Return: number;
  t4Core: number;
  t5SkinCenter: number;
  t6SkinEdge: number;
  skinAvg: number;
  pCoolW: number;
  heaterPowerW: number;
  flowActual: number;
  pcmRemainingPct: number;
  inTargetZone: boolean;
  faultState: FaultType;
}

export interface SafetyChainState {
  fuse2A: 'armed' | 'tripped';
  ksd301_60C: 'armed' | 'tripped';
  esp32_45C: 'armed' | 'tripped';
  pumpStatus: 'running' | 'off' | 'stalled';
  heaterCutoffActive: boolean;
  activeAlarmTitle: string | null;
  activeAlarmDetail: string | null;
}

export interface SessionSummary {
  totalDurationMin: number;
  warmUpEndMin: number;
  pullDownEndMin: number;
  targetScalpTemp: number;
  estimatedHeatRemovedW: number;
  label: string;
}

// Physical constants strictly verified against CryoCap Context File & Guide PDFs
export const PHYSICS_CONSTANTS = {
  GLYCEROL_DENSITY_KG_M3: 1075, // 30% aqueous glycerol
  GLYCEROL_CP_J_G_K: 3.7, // J/(g·K)
  GLYCEROL_FREEZING_POINT_C: -9.5,
  EUTECTIC_PLATEAU_MIN_C: -3.9,
  EUTECTIC_PLATEAU_MAX_C: -3.7,
  ICE_PLATEAU_C: 0.0,
  CORE_TARGET_C: 37.0,
  HEATER_MAX_POWER_W: 10.9, // 4 x 3.3 Ω in series = 13.2 Ω at 12 V
  HEATER_RESISTANCE_OHM: 13.2,
  SUPPLY_VOLTAGE_V: 12.0,
  PLATE_AREA_M2: 0.01, // 10 x 10 cm = 1/6 of 0.06 m² full scalp
  SCALP_TARGET_MIN_C: 18.0,
  SCALP_TARGET_MAX_C: 22.0,
  ESP32_CUTOFF_C: 45.0,
  KSD301_CUTOFF_C: 60.0,
  PCM_CARTRIDGE_MASS_KG: 1.0,
  PCM_USABLE_CAPACITY_KJ_PER_KG: 155, // ~220 kJ/kg latent heat * 70% usable ≈ 154 kJ/kg
  ICE_USABLE_CAPACITY_KJ_PER_KG: 230, // ~334 kJ/kg latent heat * 69% usable (lasts longer per g)
  SAMPLE_INTERVAL_SEC: 10,
} as const;

export const HAIR_OPTIONS: Record<
  HairCondition,
  { label: string; shortLabel: string; offsetFromDryC: number; dryBaselineNote: string }
> = {
  bare: { label: 'Bare (No Layer)', shortLabel: 'Bare', offsetFromDryC: -17.0, dryBaselineNote: '~2°C' },
  wet: { label: 'Wet Cotton Cloth', shortLabel: 'Wet Cotton', offsetFromDryC: -18.0, dryBaselineNote: '~1°C' },
  damp: { label: 'Damp Hair Pad', shortLabel: 'Damp Hair', offsetFromDryC: -12.0, dryBaselineNote: '~7°C' },
  dry: { label: 'Dry Hair Pad', shortLabel: 'Dry Hair', offsetFromDryC: 0.0, dryBaselineNote: '~19°C' },
  thickDry: { label: 'Thick / Double Dry Hair', shortLabel: 'Thick Dry', offsetFromDryC: 6.0, dryBaselineNote: '~25°C' },
};

export const FLOW_MODIFIERS_C: Record<FlowRate, number> = {
  25: 1.4,
  50: 0.0,
  100: -0.7,
};

export const PRESET_CONFIG: Record<
  SessionPreset,
  { label: string; shortLabel: string; durationMin: number; warmUpEndMin: number; pullDownEndMin: number }
> = {
  bench40: {
    label: '40-min Bench Test',
    shortLabel: '40m Bench',
    durationMin: 40,
    warmUpEndMin: 10,
    pullDownEndMin: 30,
  },
  chemo3h: {
    label: 'Short Chemo (3h)',
    shortLabel: '3h Chemo',
    durationMin: 180,
    warmUpEndMin: 5,
    pullDownEndMin: 30,
  },
  chemo4h: {
    label: 'Typical Chemo (4h)',
    shortLabel: '4h Chemo',
    durationMin: 240,
    warmUpEndMin: 5,
    pullDownEndMin: 30,
  },
  chemo6h: {
    label: 'Long Chemo (6h)',
    shortLabel: '6h Chemo',
    durationMin: 360,
    warmUpEndMin: 5,
    pullDownEndMin: 30,
  },
};

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

function round2(val: number): number {
  return Math.round(val * 100) / 100;
}

/**
 * Calibrated equilibrium scalp-skin temperature (T5/T6 avg) strictly matching prompt constants:
 * - Layer B + MgSO4 Eutectic + Dry Hair = 19.0°C (baseline heat removed ~3.4 W)
 * - Layer B + Plain Ice + Dry Hair      = 20.3°C (+1.3°C)
 * - Layer A + MgSO4 Eutectic + Dry Hair = 22.0°C (+3.0°C)
 * - Layer A + Plain Ice + Dry Hair      = 23.3°C (+4.3°C)
 * - Flow modifiers: 25 mL/min (+1.4°C), 50 mL/min (0°C), 100 mL/min (-0.7°C)
 * - Hair offsets from Dry (19.0°C): Bare (-17), Wet (-18), Damp (-12), Dry (0), Thick (+6)
 */
export function calculateTargetSkinTemp(config: Pick<SimConfig, 'coolant' | 'layer' | 'hair' | 'flowRate'>): number {
  let temp = 19.0; // Layer B + Eutectic + Dry Hair @ 50 mL/min
  if (config.layer === 'layerA') temp += 3.0;
  if (config.coolant === 'ice') temp += 1.3;
  temp += HAIR_OPTIONS[config.hair].offsetFromDryC;
  temp += FLOW_MODIFIERS_C[config.flowRate];

  // Physical clamp: skin cannot fall below supply coolant floor or exceed core 37°C
  const supplyFloor = config.coolant === 'eutectic' ? -1.5 : 0.9;
  const clamped = Math.max(supplyFloor, Math.min(35.5, temp));
  return round1(clamped);
}

/**
 * Calibrated steady-state heat removed P_cool (W) on the 10×10 cm bench plate.
 * At Dry Hair + Layer B + Eutectic + 50 mL/min => Skin = 19.0°C => P_cool ≈ 3.4 W.
 */
export function calculateSteadyHeatRemovedW(
  config: Pick<SimConfig, 'coolant' | 'layer' | 'hair' | 'flowRate'>,
  skinTempC: number
): number {
  const coreDelta = Math.max(0.2, PHYSICS_CONSTANTS.CORE_TARGET_C - skinTempC);
  // Tissue conductance G calibrated so 3.4 W / (0.01 m² * (37 - 19)) = 18.89 W/(m²·K) (exact PDF range: 15–24 W/m²K!)
  const calibratedTissueG = 18.89; // W/(m²·K)
  const rawW = PHYSICS_CONSTANTS.PLATE_AREA_M2 * calibratedTissueG * coreDelta;
  // Slight cap for realistic pump/heater limits
  return round2(Math.max(0.3, Math.min(PHYSICS_CONSTANTS.HEATER_MAX_POWER_W - 0.8, rawW)));
}

/**
 * Computes return-supply temperature rise ΔT = Q / (ṁ * c_p) using 30% glycerol properties.
 */
export function calculateCoolantDeltaT(powerW: number, flowMlPerMin: number): number {
  if (flowMlPerMin <= 0) return 0;
  const massFlowKgPerS = (flowMlPerMin / 1_000_000 / 60) * PHYSICS_CONSTANTS.GLYCEROL_DENSITY_KG_M3;
  const cpJPerKgK = PHYSICS_CONSTANTS.GLYCEROL_CP_J_G_K * 1000;
  const dt = powerW / (massFlowKgPerS * cpJPerKgK);
  return round2(dt);
}

export function getSessionSummary(config: SimConfig): SessionSummary {
  const preset = PRESET_CONFIG[config.preset];
  const targetScalpTemp = calculateTargetSkinTemp(config);
  const estimatedHeatRemovedW = calculateSteadyHeatRemovedW(config, targetScalpTemp);
  return {
    totalDurationMin: preset.durationMin,
    warmUpEndMin: preset.warmUpEndMin,
    pullDownEndMin: preset.pullDownEndMin,
    targetScalpTemp,
    estimatedHeatRemovedW,
    label: preset.label,
  };
}

export function getPhaseForMinute(minute: number, preset: SessionPreset, faultState: FaultType): TelemetryPoint['phase'] {
  if (faultState !== 'none') return 'Fault';
  const p = PRESET_CONFIG[preset];
  if (preset === 'bench40') {
    if (minute < p.warmUpEndMin) return 'Warm-up';
    if (minute < p.pullDownEndMin) return 'Pull-down';
    return 'Hold';
  }
  if (minute < p.warmUpEndMin) return 'Pre-cool';
  if (minute < p.durationMin - 45) return 'Infusion';
  return 'Post-infusion';
}

/**
 * Computes deterministic 10-second step telemetry given previous state & active fault condition.
 */
export function stepSimulation(
  prev: TelemetryPoint | null,
  timeSec: number,
  config: SimConfig,
  faultState: FaultType,
  faultElapsedSec: number,
  cartridgeEnergyUsedKJ: number
): { point: TelemetryPoint; deltaEnergyKJ: number } {
  const timeMin = timeSec / 60;
  const preset = PRESET_CONFIG[config.preset];
  const phase = getPhaseForMinute(timeMin, config.preset, faultState);
  const targetSkin = calculateTargetSkinTemp(config);
  const baseHeatW = calculateSteadyHeatRemovedW(config, targetSkin);

  // Full-head scaling multiplier for chemo sessions (test plate is 1/6 of full head;
  // full head hold is ~10-14 W modeled; we show bench-scaled P_cool directly for consistency
  // while scaling cartridge draw to realistic 1 kg PCM pouch exhaustion over chemo hours)
  const sessionHeatMultiplier = config.preset === 'bench40' ? 1.0 : 3.8; // ~13 W full-head avg
  const usableCapacityKJ =
    config.coolant === 'eutectic'
      ? PHYSICS_CONSTANTS.PCM_USABLE_CAPACITY_KJ_PER_KG
      : PHYSICS_CONSTANTS.ICE_USABLE_CAPACITY_KJ_PER_KG;

  const pcmRemainingPct = Math.max(
    0,
    Math.min(100, round1((1 - cartridgeEnergyUsedKJ / usableCapacityKJ) * 100))
  );

  // Bath temperature: flat plateau while PCM > 15%, gentle drift as exhausted
  const baseBath = config.coolant === 'eutectic' ? -3.7 : 0.1;
  const depletionDrift = pcmRemainingPct < 20 ? ((20 - pcmRemainingPct) / 20) * 5.2 : 0;
  const dilutionDrift = config.coolant === 'ice' && pcmRemainingPct < 70 ? ((70 - pcmRemainingPct) / 70) * 1.1 : 0;
  const t1Bath = round1(baseBath + depletionDrift + dilutionDrift);

  // Deterministic micro-ripple (replaces random jitter for reproducible tests & graphs)
  const ripple = Math.sin(timeSec * 0.045) * 0.08 + Math.cos(timeSec * 0.017) * 0.05;

  let flowActual: number = config.flowRate;
  let t2Supply = round1(t1Bath + (config.flowRate === 25 ? 1.1 : config.flowRate === 50 ? 0.75 : 0.45));
  let t4Core: number = PHYSICS_CONSTANTS.CORE_TARGET_C;
  let skinAvg = 36.2;
  let pCoolW = 0;
  let heaterPowerW = 0.8; // P_loss ambient idle loss baseline
  let deltaEnergyKJ = 0;

  if (faultState === 'mosfet_stuck') {
    // MOSFET stuck ON: heater drives full 10.9 W until hardware KSD301 opens at 60°C
    const dtMin = faultElapsedSec / 60;
    const rawCore = 37.0 + dtMin * 16.5; // Climbs past 45°C in ~29 s, hits 60°C in ~84 s
    if (rawCore >= PHYSICS_CONSTANTS.KSD301_CUTOFF_C) {
      t4Core = round1(Math.max(58.8, PHYSICS_CONSTANTS.KSD301_CUTOFF_C - (dtMin - 1.4) * 1.2));
      heaterPowerW = 0.0; // KSD301 physically broke the circuit
    } else {
      t4Core = round1(rawCore);
      heaterPowerW = PHYSICS_CONSTANTS.HEATER_MAX_POWER_W;
    }
    const basePrevSkin = prev ? prev.skinAvg : targetSkin;
    skinAvg = round1(Math.min(44.5, basePrevSkin + (t4Core - 37.0) * 0.14));
    pCoolW = round2(baseHeatW * 0.85);
    deltaEnergyKJ = ((pCoolW * sessionHeatMultiplier) * PHYSICS_CONSTANTS.SAMPLE_INTERVAL_SEC) / 1000;
  } else if (faultState === 'pump_stall') {
    // Pump stalled: flow = 0 mL/min, coolant warms rapidly in tubing, skin rises toward core
    flowActual = 0;
    const stallMin = faultElapsedSec / 60;
    const startSkin = prev ? prev.skinAvg : targetSkin;
    t2Supply = round1(Math.min(24.0, (prev ? prev.t2Supply : t1Bath + 0.8) + Math.min(0.35, stallMin * 0.12)));
    skinAvg = round1(startSkin + (35.8 - startSkin) * 0.09);
    t4Core = round1(37.0 + ripple * 0.6);
    pCoolW = 0.15;
    heaterPowerW = 0.82;
    deltaEnergyKJ = 0.002;
  } else if (config.preset === 'bench40' && timeMin < preset.warmUpEndMin) {
    // 0–10 min warm-up: pump OFF, plate equilibrates at 37°C
    flowActual = 0;
    const warmFraction = Math.min(1, timeMin / 4);
    t4Core = round1(33.5 + 3.5 * warmFraction + ripple * 0.4);
    skinAvg = round1(32.5 + 3.7 * warmFraction + ripple * 0.3);
    t2Supply = round1(t1Bath + 0.6);
    pCoolW = 0;
    heaterPowerW = round2(0.85 + (timeMin < 4 ? 1.8 : 0));
    deltaEnergyKJ = 0.003;
  } else {
    // Active cooling: exponential pull-down toward calibrated equilibrium + PCM depletion drift
    const coolStartMin = config.preset === 'bench40' ? preset.warmUpEndMin : preset.warmUpEndMin;
    const activeMin = Math.max(0, timeMin - coolStartMin);
    const tauMin = config.flowRate === 100 ? 3.2 : config.flowRate === 50 ? 4.2 : 5.6;
    const decay = Math.exp(-activeMin / tauMin);
    const effectiveTarget = targetSkin + depletionDrift * 0.85 + dilutionDrift * 0.7;
    const startSkinTemp = 36.2;
    skinAvg = round1(effectiveTarget + (startSkinTemp - effectiveTarget) * decay + ripple);
    t4Core = round1(37.0 + ripple * 0.5);
    pCoolW = round2(Math.max(0.2, baseHeatW * (1 - decay * 0.35) * (1 - depletionDrift * 0.04)));
    heaterPowerW = round2(Math.min(PHYSICS_CONSTANTS.HEATER_MAX_POWER_W, pCoolW + 0.8)); // P = P_cool + P_loss
    // Track energy drawn during this 10-second step
    deltaEnergyKJ = ((Math.max(0.8, pCoolW) * sessionHeatMultiplier) * PHYSICS_CONSTANTS.SAMPLE_INTERVAL_SEC) / 1000;
  }

  const dtCoolant = faultState === 'pump_stall' || flowActual === 0 ? 0.3 : calculateCoolantDeltaT(pCoolW, flowActual);
  const t3Return = round1(t2Supply + dtCoolant);

  // T5 (center) is slightly cooler than T6 (2 cm from edge) by ~0.4°C in steady cooling
  const edgeSpread = flowActual === 0 ? 0.1 : config.layer === 'layerB' ? 0.3 : 0.7;
  const t5SkinCenter = round1(skinAvg - edgeSpread / 2);
  const t6SkinEdge = round1(skinAvg + edgeSpread / 2);

  const inTargetZone =
    skinAvg >= PHYSICS_CONSTANTS.SCALP_TARGET_MIN_C && skinAvg <= PHYSICS_CONSTANTS.SCALP_TARGET_MAX_C;

  return {
    point: {
      timeSec,
      timeMin: round2(timeMin),
      phase,
      t1Bath,
      t2Supply,
      t3Return,
      t4Core,
      t5SkinCenter,
      t6SkinEdge,
      skinAvg,
      pCoolW,
      heaterPowerW,
      flowActual,
      pcmRemainingPct,
      inTargetZone,
      faultState,
    },
    deltaEnergyKJ,
  };
}

export function deriveSafetyChain(latest: TelemetryPoint, faultState: FaultType): SafetyChainState {
  if (faultState === 'mosfet_stuck') {
    const esp32Tripped = latest.t4Core >= PHYSICS_CONSTANTS.ESP32_CUTOFF_C;
    const ksdTripped = latest.t4Core >= PHYSICS_CONSTANTS.KSD301_CUTOFF_C || latest.heaterPowerW === 0;
    return {
      fuse2A: 'armed',
      ksd301_60C: ksdTripped ? 'tripped' : 'armed',
      esp32_45C: esp32Tripped ? 'tripped' : 'armed',
      pumpStatus: 'running',
      heaterCutoffActive: esp32Tripped || ksdTripped,
      activeAlarmTitle: ksdTripped
        ? 'HARDWARE CUT-OFF ENGAGED — KSD301 OPEN (60°C)'
        : esp32Tripped
        ? 'SOFTWARE CUT-OFF TRIPPED — ESP32 >45°C'
        : 'THERMAL RUNAWAY WARNING — MOSFET STUCK ON',
      activeAlarmDetail: ksdTripped
        ? 'Simulated MOSFET bypass kept heater energized past 45°C software limit. The bimetallic KSD301 thermal switch opened at 60°C to kill 12 V heater power.'
        : 'Core plate T4 is climbing at 10.9 W due to stuck IRLZ44N MOSFET. Firmware GPIO 25 commanded LOW at 45°C; hardware KSD301 stands by at 60°C.',
    };
  }

  if (faultState === 'pump_stall') {
    return {
      fuse2A: 'armed',
      ksd301_60C: 'armed',
      esp32_45C: 'armed',
      pumpStatus: 'stalled',
      heaterCutoffActive: false,
      activeAlarmTitle: 'FLOW FAULT — PUMP STALL (0 mL/min)',
      activeAlarmDetail: 'Coolant circulation stopped. Supply tubing is warming toward room temperature and scalp skin is rising out of the 18–22°C target band.',
    };
  }

  return {
    fuse2A: 'armed',
    ksd301_60C: 'armed',
    esp32_45C: 'armed',
    pumpStatus: latest.flowActual > 0 ? 'running' : 'off',
    heaterCutoffActive: false,
    activeAlarmTitle: null,
    activeAlarmDetail: null,
  };
}

/**
 * Generates an initial complete preview history for the 40-min or chemo session when paused/loaded
 * or when generating comparison plots.
 */
export function generateFullSeries(config: SimConfig, stepSec = 10): TelemetryPoint[] {
  const durationSec = PRESET_CONFIG[config.preset].durationMin * 60;
  const points: TelemetryPoint[] = [];
  let energyUsed = 0;
  let prev: TelemetryPoint | null = null;
  for (let t = 0; t <= durationSec; t += stepSec) {
    const { point, deltaEnergyKJ } = stepSimulation(prev, t, config, 'none', 0, energyUsed);
    points.push(point);
    energyUsed += deltaEnergyKJ;
    prev = point;
  }
  return points;
}

/**
 * Formats telemetry history into a clean CSV string matching ESP32 10-second logging schema.
 */
export function formatTelemetryCsv(history: TelemetryPoint[], config: SimConfig): string {
  const header = [
    'time_s',
    'time_min',
    'phase',
    'coolant',
    'cap_layer',
    'hair_condition',
    'flow_set_mL_min',
    'flow_actual_mL_min',
    'T1_bath_C',
    'T2_supply_C',
    'T3_return_C',
    'T4_core_C',
    'T5_skin_center_C',
    'T6_skin_edge_C',
    'skin_avg_C',
    'P_cool_W',
    'heater_power_W',
    'pcm_remaining_pct',
    'in_target_18_22C',
    'fault_state',
  ].join(',');

  const rows = history.map((p) =>
    [
      p.timeSec,
      p.timeMin.toFixed(2),
      p.phase,
      config.coolant,
      config.layer,
      config.hair,
      config.flowRate,
      p.flowActual,
      p.t1Bath.toFixed(1),
      p.t2Supply.toFixed(1),
      p.t3Return.toFixed(1),
      p.t4Core.toFixed(1),
      p.t5SkinCenter.toFixed(1),
      p.t6SkinEdge.toFixed(1),
      p.skinAvg.toFixed(1),
      p.pCoolW.toFixed(2),
      p.heaterPowerW.toFixed(2),
      p.pcmRemainingPct.toFixed(1),
      p.inTargetZone ? 'YES' : 'NO',
      p.faultState,
    ].join(',')
  );

  return [header, ...rows].join('\n');
}

/**
 * Maps skin temperature (0°C to 38°C) to a crisp clinical thermal color
 * (warm amber/red at 37°C -> therapeutic cyan/emerald at 18–22°C -> deep glacier blue below 12°C).
 */
export function getThermalColor(tempC: number): string {
  if (tempC >= 33) return '#EF4444'; // Warm / physiological 37°C
  if (tempC >= 27) return '#F59E0B'; // Transitioning warm amber
  if (tempC >= 22.1) return '#FBBF24'; // Slightly above target
  if (tempC >= 18.0) return '#10B981'; // Therapeutic emerald target band (18–22°C)
  if (tempC >= 10.0) return '#0EA5E9'; // Cool cyan (spare cooling capacity)
  return '#0284C7'; // Very cold glacier blue
}

export function getFlowDurationCss(flowRate: number): string {
  if (flowRate <= 0) return '999s';
  if (flowRate <= 25) return '2.8s';
  if (flowRate <= 50) return '1.45s';
  return '0.72s';
}

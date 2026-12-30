import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTargetSkinTemp,
  calculateSteadyHeatRemovedW,
  calculateCoolantDeltaT,
  stepSimulation,
  deriveSafetyChain,
  formatTelemetryCsv,
  generateFullSeries,
  type SimConfig,
} from './physics';

test('calibrated dry-hair equilibrium temperatures match prompt constants exactly', () => {
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'eutectic', layer: 'layerB', hair: 'dry', flowRate: 50 }),
    19.0
  );
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'ice', layer: 'layerB', hair: 'dry', flowRate: 50 }),
    20.3
  );
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'eutectic', layer: 'layerA', hair: 'dry', flowRate: 50 }),
    22.0
  );
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'ice', layer: 'layerA', hair: 'dry', flowRate: 50 }),
    23.3
  );
});

test('flow modifiers apply +1.4°C (25 mL/min), 0°C (50 mL/min), and -0.7°C (100 mL/min)', () => {
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'eutectic', layer: 'layerB', hair: 'dry', flowRate: 25 }),
    20.4
  );
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'eutectic', layer: 'layerB', hair: 'dry', flowRate: 50 }),
    19.0
  );
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'eutectic', layer: 'layerB', hair: 'dry', flowRate: 100 }),
    18.3
  );
});

test('E4 hair condition predictions match calibrated bench guide values', () => {
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'eutectic', layer: 'layerB', hair: 'bare', flowRate: 50 }),
    2.0
  );
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'eutectic', layer: 'layerB', hair: 'wet', flowRate: 50 }),
    1.0
  );
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'eutectic', layer: 'layerB', hair: 'damp', flowRate: 50 }),
    7.0
  );
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'eutectic', layer: 'layerB', hair: 'dry', flowRate: 50 }),
    19.0
  );
  assert.equal(
    calculateTargetSkinTemp({ coolant: 'eutectic', layer: 'layerB', hair: 'thickDry', flowRate: 50 }),
    25.0
  );
});

test('steady heat removed P_cool matches ~3.4 W for Layer B + Eutectic + Dry Hair', () => {
  const heatW = calculateSteadyHeatRemovedW(
    { coolant: 'eutectic', layer: 'layerB', hair: 'dry', flowRate: 50 },
    19.0
  );
  assert.ok(heatW >= 3.3 && heatW <= 3.5, `Expected ~3.4 W, got ${heatW}`);
});

test('coolant delta-T obeys Q = m_dot * c_p * dT for 30% aqueous glycerol', () => {
  // 3.4 W at 50 mL/min => m_dot = 50e-6/60 * 1075 = 8.958e-4 kg/s => dT = 3.4 / (8.958e-4 * 3700) = 1.03°C
  const dt = calculateCoolantDeltaT(3.4, 50);
  assert.ok(dt >= 0.95 && dt <= 1.1, `Expected ~1.03°C, got ${dt}`);
  assert.equal(calculateCoolantDeltaT(3.4, 0), 0);
});

test('40-minute bench test transitions cleanly through Warm-up, Pull-down, and Hold', () => {
  const cfg: SimConfig = { coolant: 'eutectic', layer: 'layerB', hair: 'dry', flowRate: 50, preset: 'bench40' };
  const series = generateFullSeries(cfg, 10);
  assert.equal(series.length, 241); // 0..2400s step 10s
  const warmPoint = series[48]; // 8 min
  assert.equal(warmPoint.phase, 'Warm-up');
  assert.equal(warmPoint.flowActual, 0);
  assert.ok(warmPoint.skinAvg >= 35.5);

  const pullPoint = series[108]; // 18 min
  assert.equal(pullPoint.phase, 'Pull-down');
  assert.equal(pullPoint.flowActual, 50);

  const holdPoint = series[230]; // 38.3 min
  assert.equal(holdPoint.phase, 'Hold');
  assert.ok(Math.abs(holdPoint.skinAvg - 19.0) <= 0.6, `Expected near 19.0°C, got ${holdPoint.skinAvg}`);
  assert.equal(holdPoint.inTargetZone, true);
});

test('MOSFET stuck ON trips ESP32 45°C cut-off then KSD301 60°C hardware switch', () => {
  const cfg: SimConfig = { coolant: 'eutectic', layer: 'layerB', hair: 'dry', flowRate: 50, preset: 'bench40' };
  const { point: p45 } = stepSimulation(null, 600, cfg, 'mosfet_stuck', 35, 10);
  assert.ok(p45.t4Core >= 45);
  const chain45 = deriveSafetyChain(p45, 'mosfet_stuck');
  assert.equal(chain45.esp32_45C, 'tripped');
  assert.equal(chain45.ksd301_60C, 'armed');

  const { point: p60 } = stepSimulation(p45, 700, cfg, 'mosfet_stuck', 95, 12);
  assert.equal(p60.heaterPowerW, 0);
  const chain60 = deriveSafetyChain(p60, 'mosfet_stuck');
  assert.equal(chain60.ksd301_60C, 'tripped');
  assert.equal(chain60.heaterCutoffActive, true);
});

test('pump stall drops flow to zero and activates flow fault alarm', () => {
  const cfg: SimConfig = { coolant: 'eutectic', layer: 'layerB', hair: 'dry', flowRate: 50, preset: 'bench40' };
  const { point } = stepSimulation(null, 600, cfg, 'pump_stall', 20, 10);
  assert.equal(point.flowActual, 0);
  assert.equal(point.phase, 'Fault');
  const chain = deriveSafetyChain(point, 'pump_stall');
  assert.equal(chain.pumpStatus, 'stalled');
  assert.ok(chain.activeAlarmTitle?.includes('PUMP STALL'));
});

test('CSV formatter outputs expected 10-second header and row values', () => {
  const cfg: SimConfig = { coolant: 'eutectic', layer: 'layerB', hair: 'dry', flowRate: 50, preset: 'bench40' };
  const { point } = stepSimulation(null, 0, cfg, 'none', 0, 0);
  const csv = formatTelemetryCsv([point], cfg);
  const lines = csv.split('\n');
  assert.equal(lines.length, 2);
  assert.ok(lines[0].includes('T1_bath_C'));
  assert.ok(lines[0].includes('skin_avg_C'));
  assert.ok(lines[1].startsWith('0,0.00,Warm-up,eutectic,layerB,dry,50,'));
});

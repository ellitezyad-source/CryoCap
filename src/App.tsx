import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { DeckStage } from './components/deck/DeckStage';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SimulatorSection } from './components/SimulatorSection';
import { ExperimentsSection } from './components/ExperimentsSection';
import { MaterialsSection } from './components/MaterialsSection';
import { HardwareSection } from './components/HardwareSection';
import { RoadmapSection } from './components/RoadmapSection';
import { Footer } from './components/Footer';
import {
  PHYSICS_CONSTANTS,
  PRESET_CONFIG,
  stepSimulation,
  type FaultType,
  type SimConfig,
  type TelemetryPoint,
} from './utils/physics';

const INITIAL_CONFIG: SimConfig = {
  coolant: 'eutectic',
  layer: 'layerB',
  hair: 'dry',
  flowRate: 50,
  preset: 'bench40',
};

const WEBSITE_HASHES = new Set([
  '#overview',
  '#simulator',
  '#experiments',
  '#materials',
  '#hardware',
  '#roadmap',
]);

function getInitialViewMode(): 'deck' | 'simulator' {
  if (typeof window !== 'undefined' && WEBSITE_HASHES.has(window.location.hash)) {
    return 'simulator';
  }
  return 'deck';
}

function buildHistoryUpTo(config: SimConfig, endTimeSec: number): {
  history: TelemetryPoint[];
  energyUsedKJ: number;
} {
  const step = PHYSICS_CONSTANTS.SAMPLE_INTERVAL_SEC;
  const clampedEnd = Math.max(0, Math.min(endTimeSec, PRESET_CONFIG[config.preset].durationMin * 60));
  const points: TelemetryPoint[] = [];
  let energyUsedKJ = 0;
  let prev: TelemetryPoint | null = null;
  for (let t = 0; t <= clampedEnd; t += step) {
    const { point, deltaEnergyKJ } = stepSimulation(prev, t, config, 'none', 0, energyUsedKJ);
    points.push(point);
    energyUsedKJ += deltaEnergyKJ;
    prev = point;
  }
  return { history: points, energyUsedKJ };
}

export function App() {
  const [viewMode, setViewMode] = useState<'deck' | 'simulator'>(getInitialViewMode);
  const [config, setConfig] = useState<SimConfig>(INITIAL_CONFIG);
  const [speed, setSpeed] = useState<1 | 10 | 60>(10);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [faultState, setFaultState] = useState<FaultType>('none');
  const [cartridgeSwaps, setCartridgeSwaps] = useState<number>(0);
  const [motionPaused, setMotionPaused] = useState<boolean>(false);

  // Seed initial state to 36 minutes of the 40-min bench test so first paint immediately shows
  // Warm-up -> Pull-down -> 18–22°C Hold with glowing therapeutic cyan/emerald scalp.
  const initialSeed = useMemo(() => buildHistoryUpTo(INITIAL_CONFIG, 36 * 60), []);
  const [history, setHistory] = useState<TelemetryPoint[]>(initialSeed.history);
  const energyUsedRef = useRef<number>(initialSeed.energyUsedKJ);
  const faultElapsedRef = useRef<number>(0);

  const latest = history[history.length - 1];

  const doseMinutes = useMemo(() => {
    const samplesInBand = history.filter((p) => p.inTargetZone).length;
    return (samplesInBand * PHYSICS_CONSTANTS.SAMPLE_INTERVAL_SEC) / 60;
  }, [history]);

  // Advance simulation tick when playing (or during active fault injection so T4 / skin respond live)
  useEffect(() => {
    const shouldTick = isPlaying || faultState !== 'none';
    if (!shouldTick) return;

    const intervalMs = faultState !== 'none' ? 250 : speed === 60 ? 120 : speed === 10 ? 320 : 1000;
    const stepsPerTick = speed === 60 ? 3 : 1;

    const id = window.setInterval(() => {
      setHistory((prevHistory) => {
        const maxSec = PRESET_CONFIG[config.preset].durationMin * 60;
        let current = prevHistory;
        for (let s = 0; s < stepsPerTick; s++) {
          const last = current[current.length - 1];
          const nextTimeSec = last.timeSec + PHYSICS_CONSTANTS.SAMPLE_INTERVAL_SEC;
          if (faultState === 'none' && nextTimeSec > maxSec) {
            setIsPlaying(false);
            return current;
          }
          if (faultState !== 'none') {
            faultElapsedRef.current += PHYSICS_CONSTANTS.SAMPLE_INTERVAL_SEC;
          }
          const { point, deltaEnergyKJ } = stepSimulation(
            last,
            nextTimeSec,
            config,
            faultState,
            faultElapsedRef.current,
            energyUsedRef.current
          );
          energyUsedRef.current += deltaEnergyKJ;
          current = [...current, point];
          if (faultState === 'mosfet_stuck' && point.heaterPowerW === 0 && faultElapsedRef.current > 110) {
            // Stop advancing endlessly once KSD301 has opened and plateaued
            break;
          }
        }
        return current;
      });
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [isPlaying, speed, config, faultState]);

  const handleUpdateConfig = useCallback(
    (patch: Partial<SimConfig>) => {
      setConfig((prev) => {
        const next: SimConfig = { ...prev, ...patch };
        setFaultState('none');
        faultElapsedRef.current = 0;
        setCartridgeSwaps(0);
        // When changing session preset, seed cleanly to a meaningful representative point so chart is rich
        const targetEndSec =
          patch.preset && patch.preset !== prev.preset
            ? patch.preset === 'bench40'
              ? 36 * 60
              : Math.min(PRESET_CONFIG[patch.preset].durationMin * 60, 120 * 60)
            : Math.min(latest.timeSec, PRESET_CONFIG[next.preset].durationMin * 60);
        const rebuilt = buildHistoryUpTo(next, Math.max(20 * 60, targetEndSec));
        energyUsedRef.current = rebuilt.energyUsedKJ;
        setHistory(rebuilt.history);
        return next;
      });
    },
    [latest.timeSec]
  );

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setFaultState('none');
    faultElapsedRef.current = 0;
    energyUsedRef.current = 0;
    setCartridgeSwaps(0);
    const { point, deltaEnergyKJ } = stepSimulation(null, 0, config, 'none', 0, 0);
    energyUsedRef.current = deltaEnergyKJ;
    setHistory([point]);
  }, [config]);

  const handleTriggerFault = useCallback(
    (fault: FaultType) => {
      faultElapsedRef.current = 0;
      setFaultState(fault);
      if (fault === 'none') {
        // Recover cleanly from faulted state by rebuilding normal curve to current time
        const baseEnd = Math.min(latest.timeSec, PRESET_CONFIG[config.preset].durationMin * 60);
        const rebuilt = buildHistoryUpTo(config, Math.max(36 * 60, baseEnd));
        energyUsedRef.current = rebuilt.energyUsedKJ;
        setHistory(rebuilt.history);
        setIsPlaying(false);
      } else {
        setIsPlaying(true);
      }
    },
    [config, latest.timeSec]
  );

  const handleSwapCartridge = useCallback(() => {
    energyUsedRef.current = 0;
    setCartridgeSwaps((c) => c + 1);
    setHistory((prev) => {
      const last = prev[prev.length - 1];
      if (!last) return prev;
      const { point } = stepSimulation(
        last,
        last.timeSec + PHYSICS_CONSTANTS.SAMPLE_INTERVAL_SEC,
        config,
        faultState,
        faultElapsedRef.current,
        0
      );
      return [...prev, point];
    });
  }, [config, faultState]);

  const scrollToSimulator = useCallback(() => {
    document.getElementById('simulator')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleHeroFaultDemo = useCallback(() => {
    scrollToSimulator();
    if (faultState === 'none') {
      handleTriggerFault('mosfet_stuck');
    }
  }, [faultState, handleTriggerFault, scrollToSimulator]);

  const openWebsite = useCallback((sectionId = 'overview') => {
    setViewMode('simulator');
    const targetHash = `#${sectionId}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
    window.setTimeout(() => {
      if (sectionId === 'overview') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  }, []);

  const openDeck = useCallback(() => {
    setViewMode('deck');
    if (window.location.hash !== '#deck') {
      window.history.replaceState(null, '', '#deck');
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash;
      if (WEBSITE_HASHES.has(h)) {
        setViewMode('simulator');
      } else if (h === '#deck' || h === '#slides' || h === '') {
        setViewMode('deck');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (viewMode === 'deck') {
    return <DeckStage onOpenSimulator={openWebsite} />;
  }

  return (
    <div className={`min-h-screen flex flex-col bg-[#EDF2F9] text-[#0A1D3B] ${motionPaused ? 'motion-paused' : ''}`}>
      <Navbar onOpenDeck={openDeck} />
      <button
        type="button"
        onClick={openDeck}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0A1D3B] hover:bg-[#0E2852] text-white text-sm font-semibold shadow-xl border border-white/15 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
        Back to 12-Slide Deck
      </button>
      <main className="flex-1">
        <HeroSection
          latest={latest}
          faultState={faultState}
          doseMinutes={doseMinutes}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((p) => !p)}
          onJumpToSimulator={scrollToSimulator}
          onTriggerDemoAlert={handleHeroFaultDemo}
          onOpenDeck={openDeck}
        />

        <SimulatorSection
          config={config}
          history={history}
          latest={latest}
          isPlaying={isPlaying}
          speed={speed}
          faultState={faultState}
          doseMinutes={doseMinutes}
          cartridgeSwaps={cartridgeSwaps}
          motionPaused={motionPaused}
          onUpdateConfig={handleUpdateConfig}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onReset={handleReset}
          onChangeSpeed={setSpeed}
          onTriggerFault={handleTriggerFault}
          onSwapCartridge={handleSwapCartridge}
        />

        <ExperimentsSection />
        <MaterialsSection />
        <HardwareSection />
        <RoadmapSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
